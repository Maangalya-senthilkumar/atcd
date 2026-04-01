/**
 * Compiler - Main orchestrator that runs all phases
 */
const Lexer = require('./lexer');
const Parser = require('./parser');
const TACGenerator = require('./tacGenerator');
const LabelManager = require('./labelManager');

class Compiler {
  constructor(sourceCode) {
    this.sourceCode = sourceCode;
    this.phases = [];
    this.labelManager = new LabelManager();
  }

  compile() {
    const compilationResult = {
      phases: [],
      success: true,
      totalTime: 0,
      errors: []
    };

    const startTime = Date.now();

    // Phase 1: Lexical Analysis
    const lexerStartTime = Date.now();
    const lexer = new Lexer(this.sourceCode);
    const lexerResult = lexer.analyze();
    const lexerTime = Date.now() - lexerStartTime;

    compilationResult.phases.push({
      phase: 1,
      name: 'Lexical Analysis',
      description: 'Tokenizing source code',
      success: lexerResult.success,
      input: this.sourceCode,
      output: lexerResult.tokens,
      tokenCount: lexerResult.tokenCount,
      errors: lexerResult.errors,
      time: lexerTime,
      visualData: this.formatLexerOutput(lexerResult)
    });

    if (!lexerResult.success) {
      compilationResult.success = false;
      compilationResult.errors = lexerResult.errors;
      compilationResult.totalTime = Date.now() - startTime;
      return compilationResult;
    }

    // Phase 2: Syntax Analysis
    const parserStartTime = Date.now();
    const parser = new Parser(lexerResult.tokens);
    const parserResult = parser.parse();
    const parserTime = Date.now() - parserStartTime;

    compilationResult.phases.push({
      phase: 2,
      name: 'Syntax Analysis',
      description: 'Building Abstract Syntax Tree',
      success: parserResult.success,
      output: parserResult.ast,
      nodeCount: parserResult.nodeCount,
      errors: parserResult.errors,
      time: parserTime,
      visualData: this.formatASTOutput(parserResult.ast)
    });

    if (!parserResult.success) {
      compilationResult.success = false;
      compilationResult.errors = parserResult.errors;
      compilationResult.totalTime = Date.now() - startTime;
      return compilationResult;
    }

    // Phase 3: Intermediate Code Generation (TAC with Labels)
    const tacStartTime = Date.now();
    const tacGenerator = new TACGenerator(parserResult.ast, this.labelManager);
    const tacResult = tacGenerator.generate();
    const tacTime = Date.now() - tacStartTime;

    compilationResult.phases.push({
      phase: 3,
      name: 'Intermediate Code Generation',
      description: 'Generating Three-Address Code with Labels',
      success: tacResult.success,
      output: tacResult.tacCode,
      instructionCount: tacResult.instructionCount,
      labelsUsed: tacResult.labelsUsed,
      labelStats: tacResult.labelStats,
      errors: tacResult.errors,
      time: tacTime,
      visualData: this.formatTACOutput(tacResult)
    });

    if (!tacResult.success) {
      compilationResult.success = false;
      compilationResult.errors = tacResult.errors;
      compilationResult.totalTime = Date.now() - startTime;
      return compilationResult;
    }

    compilationResult.totalTime = Date.now() - startTime;
    return compilationResult;
  }

  formatLexerOutput(result) {
    return {
      type: 'tokens',
      tokens: result.tokens.map((token, index) => ({
        id: index + 1,
        type: token.type,
        value: token.value,
        line: token.line,
        column: token.column
      })),
      summary: {
        total: result.tokenCount,
        keywords: result.tokens.filter(t => t.type === 'KEYWORD').length,
        identifiers: result.tokens.filter(t => t.type === 'IDENTIFIER').length,
        numbers: result.tokens.filter(t => t.type === 'NUMBER').length,
        operators: result.tokens.filter(t => t.type === 'OPERATOR').length,
        delimiters: result.tokens.filter(t => t.type === 'DELIMITER').length,
        strings: result.tokens.filter(t => t.type === 'STRING').length
      }
    };
  }

  formatASTOutput(ast, depth = 0) {
    if (!ast) return null;

    const node = {
      type: ast.type,
      children: []
    };

    if (ast.value) node.value = ast.value;
    if (ast.operator) node.operator = ast.operator;

    if (ast.statements) {
      node.children = ast.statements.map(stmt => this.formatASTOutput(stmt, depth + 1)).filter(n => n);
    } else {
      for (const key in ast) {
        if (key !== 'type' && key !== 'value' && key !== 'operator' && key !== 'statements') {
          if (ast[key] && typeof ast[key] === 'object') {
            if (Array.isArray(ast[key])) {
              node.children.push(...ast[key].map(item => this.formatASTOutput(item, depth + 1)).filter(n => n));
            } else {
              node.children.push(this.formatASTOutput(ast[key], depth + 1));
            }
          }
        }
      }
    }

    return node;
  }

  formatTACOutput(result) {
    return {
      type: 'tac-code',
      instructions: result.tacCode,
      summary: {
        total: result.instructionCount,
        labelsGenerated: result.labelsUsed.length,
        labels: result.labelsUsed
      },
      labelStats: result.labelStats
    };
  }
}

module.exports = Compiler;
