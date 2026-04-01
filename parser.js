/**
 * Parser - Builds Abstract Syntax Tree (AST) from tokens
 * Phase 2: Syntax Analysis
 */
class Parser {
  constructor(tokens) {
    this.tokens = tokens;
    this.position = 0;
    this.ast = null;
    this.errors = [];
  }

  parse() {
    try {
      this.ast = this.parseProgram();
      return {
        success: this.errors.length === 0,
        ast: this.ast,
        errors: this.errors,
        nodeCount: this.countNodes(this.ast)
      };
    } catch (error) {
      this.errors.push({
        type: 'PARSE_ERROR',
        message: error.message,
        token: this.currentToken()
      });
      return {
        success: false,
        ast: null,
        errors: this.errors,
        nodeCount: 0
      };
    }
  }

  parseProgram() {
    const statements = [];

    while (!this.isAtEnd()) {
      const stmt = this.parseStatement();
      if (stmt) statements.push(stmt);
    }

    return {
      type: 'PROGRAM',
      statements
    };
  }

  parseStatement() {
    if (this.isAtEnd()) return null;

    const token = this.currentToken();

    // Skip semicolons and EOF detection
    if (token.type === 'DELIMITER' && token.value === ';') {
      this.advance();
      return null;
    }

    // Check for variable declarations (int, float, void)
    if (token.type === 'KEYWORD' && ['int', 'float', 'void'].includes(token.value)) {
      return this.parseDeclaration();
    }

    if (token.type === 'KEYWORD') {
      switch (token.value) {
        case 'if':
          return this.parseIfStatement();
        case 'while':
          return this.parseWhileStatement();
        case 'for':
          return this.parseForStatement();
        case 'do':
          return this.parseDoWhileStatement();
        case 'switch':
          return this.parseSwitchStatement();
        case 'break':
          this.advance();
          this.expect('DELIMITER', ';');
          return { type: 'BREAK' };
        case 'continue':
          this.advance();
          this.expect('DELIMITER', ';');
          return { type: 'CONTINUE' };
        case 'return':
          return this.parseReturnStatement();
        default:
          return this.parseExpressionStatement();
      }
    } else if (token.type === 'DELIMITER' && token.value === '{') {
      return this.parseBlock();
    } else {
      return this.parseExpressionStatement();
    }
  }

  parseDeclaration() {
    const type = this.currentToken().value;
    this.advance();
    const name = this.currentToken().value;
    if (this.currentToken().type !== 'IDENTIFIER') {
      throw new Error('Expected identifier after type declaration');
    }
    this.advance();

    let value = null;
    if (this.currentToken().value === '=') {
      this.advance();
      value = this.parseExpression();
    }

    if (this.currentToken().value === ';') {
      this.advance();
    }

    return {
      type: 'DECLARATION',
      dataType: type,
      name,
      value
    };
  }

  parseIfStatement() {
    this.expect('KEYWORD', 'if');
    this.expect('DELIMITER', '(');
    const condition = this.parseExpression();
    this.expect('DELIMITER', ')');
    const thenBranch = this.parseStatement();
    let elseBranch = null;

    if (this.currentToken().type === 'KEYWORD' && this.currentToken().value === 'else') {
      this.advance();
      elseBranch = this.parseStatement();
    }

    return {
      type: 'IF_STATEMENT',
      condition,
      thenBranch,
      elseBranch
    };
  }

  parseWhileStatement() {
    this.expect('KEYWORD', 'while');
    this.expect('DELIMITER', '(');
    const condition = this.parseExpression();
    this.expect('DELIMITER', ')');
    const body = this.parseStatement();

    return {
      type: 'WHILE_STATEMENT',
      condition,
      body
    };
  }

  parseForStatement() {
    this.expect('KEYWORD', 'for');
    this.expect('DELIMITER', '(');
    
    // Check for variable declaration in init
    let init = null;
    if (this.currentToken().type === 'KEYWORD' && ['int', 'float', 'void'].includes(this.currentToken().value)) {
      init = this.parseDeclaration();
      // parseDeclaration might already consume the semicolon, but if not, consume it
      if (this.currentToken().value === ';') {
        this.expect('DELIMITER', ';');
      }
    } else {
      init = this.parseExpression();
      this.expect('DELIMITER', ';');
    }
    
    const condition = this.parseExpression();
    this.expect('DELIMITER', ';');
    const update = this.parseExpression();
    this.expect('DELIMITER', ')');
    const body = this.parseStatement();

    return {
      type: 'FOR_STATEMENT',
      init,
      condition,
      update,
      body
    };
  }

  parseDoWhileStatement() {
    this.expect('KEYWORD', 'do');
    const body = this.parseStatement();
    this.expect('KEYWORD', 'while');
    this.expect('DELIMITER', '(');
    const condition = this.parseExpression();
    this.expect('DELIMITER', ')');
    this.expect('DELIMITER', ';');

    return {
      type: 'DO_WHILE_STATEMENT',
      body,
      condition
    };
  }

  parseSwitchStatement() {
    this.expect('KEYWORD', 'switch');
    this.expect('DELIMITER', '(');
    const expr = this.parseExpression();
    this.expect('DELIMITER', ')');
    this.expect('DELIMITER', '{');

    const cases = [];
    while (this.currentToken().value !== '}' && !this.isAtEnd()) {
      if (this.currentToken().type === 'KEYWORD' && this.currentToken().value === 'case') {
        this.advance();
        const caseValue = this.parseExpression();
        this.expect('DELIMITER', ':');
        const statements = [];
        while (this.currentToken().value !== 'case' && this.currentToken().value !== 'default' && this.currentToken().value !== '}') {
          const stmt = this.parseStatement();
          if (stmt) statements.push(stmt);
        }
        cases.push({ type: 'CASE', value: caseValue, statements });
      }
    }

    this.expect('DELIMITER', '}');

    return {
      type: 'SWITCH_STATEMENT',
      expr,
      cases
    };
  }

  parseReturnStatement() {
    this.expect('KEYWORD', 'return');
    let value = null;
    if (this.currentToken().value !== ';') {
      value = this.parseExpression();
    }
    this.expect('DELIMITER', ';');
    return { type: 'RETURN', value };
  }

  parseBlock() {
    this.expect('DELIMITER', '{');
    const statements = [];

    while (this.currentToken().value !== '}' && !this.isAtEnd()) {
      const stmt = this.parseStatement();
      if (stmt) statements.push(stmt);
    }

    this.expect('DELIMITER', '}');
    return {
      type: 'BLOCK',
      statements
    };
  }

  parseExpressionStatement() {
    const expr = this.parseExpression();
    if (this.currentToken().type === 'DELIMITER' && this.currentToken().value === ';') {
      this.advance();
    }
    return {
      type: 'EXPRESSION_STATEMENT',
      expression: expr
    };
  }

  parseExpression() {
    return this.parseAssignment();
  }

  parseAssignment() {
    let expr = this.parseLogicalOr();

    if (this.currentToken().type === 'OPERATOR' && this.currentToken().value === '=') {
      this.advance();
      const right = this.parseAssignment();
      expr = {
        type: 'ASSIGNMENT',
        left: expr,
        right
      };
    }

    return expr;
  }

  parseLogicalOr() {
    let expr = this.parseLogicalAnd();

    while (this.currentToken().type === 'OPERATOR' && this.currentToken().value === '||') {
      this.advance();
      const right = this.parseLogicalAnd();
      expr = {
        type: 'BINARY_OP',
        operator: '||',
        left: expr,
        right
      };
    }

    return expr;
  }

  parseLogicalAnd() {
    let expr = this.parseEquality();

    while (this.currentToken().type === 'OPERATOR' && this.currentToken().value === '&&') {
      this.advance();
      const right = this.parseEquality();
      expr = {
        type: 'BINARY_OP',
        operator: '&&',
        left: expr,
        right
      };
    }

    return expr;
  }

  parseEquality() {
    let expr = this.parseComparison();

    while (this.currentToken().type === 'OPERATOR' && 
           (this.currentToken().value === '==' || this.currentToken().value === '!=')) {
      const operator = this.currentToken().value;
      this.advance();
      const right = this.parseComparison();
      expr = {
        type: 'BINARY_OP',
        operator,
        left: expr,
        right
      };
    }

    return expr;
  }

  parseComparison() {
    let expr = this.parseAdditive();

    while (this.currentToken().type === 'OPERATOR' && 
           (this.currentToken().value === '<' || this.currentToken().value === '>' ||
            this.currentToken().value === '<=' || this.currentToken().value === '>=')) {
      const operator = this.currentToken().value;
      this.advance();
      const right = this.parseAdditive();
      expr = {
        type: 'BINARY_OP',
        operator,
        left: expr,
        right
      };
    }

    return expr;
  }

  parseAdditive() {
    let expr = this.parseMultiplicative();

    while (this.currentToken().type === 'OPERATOR' && 
           (this.currentToken().value === '+' || this.currentToken().value === '-')) {
      const operator = this.currentToken().value;
      this.advance();
      const right = this.parseMultiplicative();
      expr = {
        type: 'BINARY_OP',
        operator,
        left: expr,
        right
      };
    }

    return expr;
  }

  parseMultiplicative() {
    let expr = this.parsePrimary();

    while (this.currentToken().type === 'OPERATOR' && 
           (this.currentToken().value === '*' || this.currentToken().value === '/' || this.currentToken().value === '%')) {
      const operator = this.currentToken().value;
      this.advance();
      const right = this.parsePrimary();
      expr = {
        type: 'BINARY_OP',
        operator,
        left: expr,
        right
      };
    }

    return expr;
  }

  parsePrimary() {
    const token = this.currentToken();

    if (token.type === 'NUMBER') {
      this.advance();
      return { type: 'NUMBER', value: token.value };
    } else if (token.type === 'IDENTIFIER') {
      this.advance();
      return { type: 'IDENTIFIER', value: token.value };
    } else if (token.type === 'STRING') {
      this.advance();
      return { type: 'STRING', value: token.value };
    } else if (token.type === 'DELIMITER' && token.value === '(') {
      this.advance();
      const expr = this.parseExpression();
      this.expect('DELIMITER', ')');
      return expr;
    } else if (token.type === 'OPERATOR' && (token.value === '!' || token.value === '-')) {
      const operator = token.value;
      this.advance();
      const expr = this.parsePrimary();
      return {
        type: 'UNARY_OP',
        operator,
        operand: expr
      };
    }

    throw new Error(`Unexpected token: ${token.value}`);
  }

  currentToken() {
    if (this.position >= this.tokens.length) {
      return { type: 'EOF', value: 'EOF' };
    }
    return this.tokens[this.position];
  }

  advance() {
    this.position++;
  }

  expect(type, value) {
    const token = this.currentToken();
    if (token.type !== type || token.value !== value) {
      throw new Error(`Expected ${value} (${type}), got ${token.value} (${token.type})`);
    }
    this.advance();
  }

  isAtEnd() {
    return this.currentToken().type === 'EOF';
  }

  countNodes(node) {
    if (!node) return 0;
    let count = 1;
    for (const key in node) {
      if (Array.isArray(node[key])) {
        count += node[key].reduce((sum, child) => sum + this.countNodes(child), 0);
      } else if (typeof node[key] === 'object') {
        count += this.countNodes(node[key]);
      }
    }
    return count;
  }
}

module.exports = Parser;
