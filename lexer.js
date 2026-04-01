/**
 * Lexer - Tokenizes the input source code
 * Phase 1: Lexical Analysis
 */
class Lexer {
  constructor(source) {
    this.source = source;
    this.tokens = [];
    this.errors = [];
    this.position = 0;
    this.line = 1;
    this.column = 1;

    // Token patterns
    this.keywords = ['if', 'else', 'while', 'for', 'do', 'switch', 'case', 'break', 'continue', 'return', 'int', 'float', 'void'];
    this.operators = ['=', '==', '!=', '<', '>', '<=', '>=', '+', '-', '*', '/', '%', '++', '--', '&&', '||', '!'];
    this.delimiters = ['{', '}', '(', ')', ';', ',', ':'];
  }

  /**
   * Main lexical analysis method
   */
  analyze() {
    while (this.position < this.source.length) {
      this.skipWhitespace();

      if (this.position >= this.source.length) break;

      const char = this.source[this.position];

      // Skip comments
      if (char === '/' && this.peekChar() === '/') {
        this.skipLineComment();
        continue;
      }

      // Numbers
      if (this.isDigit(char)) {
        this.readNumber();
      }
      // Identifiers and keywords
      else if (this.isAlpha(char) || char === '_') {
        this.readIdentifier();
      }
      // Strings
      else if (char === '"' || char === "'") {
        this.readString();
      }
      // Operators and delimiters
      else if (this.isOperatorChar(char)) {
        this.readOperator();
      }
      else if (this.delimiters.includes(char)) {
        this.tokens.push({
          type: 'DELIMITER',
          value: char,
          line: this.line,
          column: this.column
        });
        this.advance();
      }
      // Unknown character
      else {
        this.errors.push({
          type: 'ILLEGAL_CHARACTER',
          char: char,
          line: this.line,
          column: this.column,
          message: `Illegal character '${char}' at line ${this.line}, column ${this.column}`
        });
        this.advance();
      }
    }

    return {
      success: this.errors.length === 0,
      tokens: this.tokens,
      errors: this.errors,
      tokenCount: this.tokens.length
    };
  }

  readIdentifier() {
    const startPos = this.position;
    const startCol = this.column;
    let value = '';

    while (this.position < this.source.length && 
           (this.isAlphaNumeric(this.source[this.position]) || this.source[this.position] === '_')) {
      value += this.source[this.position];
      this.advance();
    }

    const type = this.keywords.includes(value) ? 'KEYWORD' : 'IDENTIFIER';
    this.tokens.push({
      type,
      value,
      line: this.line,
      column: startCol
    });
  }

  readNumber() {
    const startCol = this.column;
    let value = '';

    while (this.position < this.source.length && this.isDigit(this.source[this.position])) {
      value += this.source[this.position];
      this.advance();
    }

    // Check for decimal points
    if (this.source[this.position] === '.' && this.isDigit(this.source[this.position + 1])) {
      value += '.';
      this.advance();
      while (this.position < this.source.length && this.isDigit(this.source[this.position])) {
        value += this.source[this.position];
        this.advance();
      }
    }

    this.tokens.push({
      type: 'NUMBER',
      value,
      line: this.line,
      column: startCol
    });
  }

  readString() {
    const quote = this.source[this.position];
    const startCol = this.column;
    this.advance(); // Skip opening quote
    let value = '';

    while (this.position < this.source.length && this.source[this.position] !== quote) {
      if (this.source[this.position] === '\\') {
        this.advance();
        if (this.position < this.source.length) {
          value += this.source[this.position];
          this.advance();
        }
      } else {
        value += this.source[this.position];
        this.advance();
      }
    }

    if (this.position >= this.source.length) {
      this.errors.push({
        type: 'UNCLOSED_STRING',
        line: this.line,
        column: startCol,
        message: `Unclosed string at line ${this.line}`
      });
    } else {
      this.advance(); // Skip closing quote
    }

    this.tokens.push({
      type: 'STRING',
      value,
      line: this.line,
      column: startCol
    });
  }

  readOperator() {
    const startCol = this.column;
    let value = this.source[this.position];
    this.advance();

    // Check for two-character operators
    if (this.operators.includes(value + this.source[this.position])) {
      value += this.source[this.position];
      this.advance();
    }

    this.tokens.push({
      type: 'OPERATOR',
      value,
      line: this.line,
      column: startCol
    });
  }

  skipWhitespace() {
    while (this.position < this.source.length && /\s/.test(this.source[this.position])) {
      if (this.source[this.position] === '\n') {
        this.line++;
        this.column = 1;
      } else {
        this.column++;
      }
      this.position++;
    }
  }

  skipLineComment() {
    while (this.position < this.source.length && this.source[this.position] !== '\n') {
      this.advance();
    }
  }

  advance() {
    if (this.source[this.position] === '\n') {
      this.line++;
      this.column = 1;
    } else {
      this.column++;
    }
    this.position++;
  }

  peekChar(offset = 1) {
    return this.source[this.position + offset] || '';
  }

  isDigit(char) {
    return /[0-9]/.test(char);
  }

  isAlpha(char) {
    return /[a-zA-Z]/.test(char);
  }

  isAlphaNumeric(char) {
    return /[a-zA-Z0-9]/.test(char);
  }

  isOperatorChar(char) {
    return this.operators.some(op => op.startsWith(char));
  }
}

module.exports = Lexer;
