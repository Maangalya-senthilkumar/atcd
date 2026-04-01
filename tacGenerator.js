/**
 * TAC Generator - Generates Three-Address Code with labels
 * Phase 3: Intermediate Code Generation
 */
class TACGenerator {
  constructor(ast, labelManager) {
    this.ast = ast;
    this.labelManager = labelManager;
    this.tacCode = [];
    this.temporaryCounter = 0;
    this.errors = [];
  }

  generate() {
    try {
      this.generateFromNode(this.ast);
      return {
        success: this.errors.length === 0,
        tacCode: this.tacCode,
        errors: this.errors,
        instructionCount: this.tacCode.length,
        labelsUsed: this.labelManager.getAllLabels(),
        labelStats: this.labelManager.getLabelUsageStats()
      };
    } catch (error) {
      this.errors.push({
        type: 'TAC_GENERATION_ERROR',
        message: error.message
      });
      return {
        success: false,
        tacCode: this.tacCode,
        errors: this.errors,
        instructionCount: this.tacCode.length,
        labelsUsed: this.labelManager.getAllLabels(),
        labelStats: this.labelManager.getLabelUsageStats()
      };
    }
  }

  generateFromNode(node, context = {}) {
    if (!node) return null;

    const handlers = {
      'PROGRAM': () => this.generateProgram(node),
      'BLOCK': () => this.generateBlock(node, context),
      'DECLARATION': () => this.generateDeclaration(node),
      'IF_STATEMENT': () => this.generateIfStatement(node, context),
      'WHILE_STATEMENT': () => this.generateWhileStatement(node),
      'FOR_STATEMENT': () => this.generateForStatement(node),
      'DO_WHILE_STATEMENT': () => this.generateDoWhileStatement(node),
      'SWITCH_STATEMENT': () => this.generateSwitchStatement(node),
      'BREAK': () => this.generateBreak(context),
      'CONTINUE': () => this.generateContinue(context),
      'RETURN': () => this.generateReturn(node),
      'EXPRESSION_STATEMENT': () => this.generateExpressionStatement(node),
      'ASSIGNMENT': () => this.generateAssignment(node),
      'BINARY_OP': () => this.generateBinaryOp(node),
      'UNARY_OP': () => this.generateUnaryOp(node),
      'IDENTIFIER': () => node.value,
      'NUMBER': () => node.value,
      'STRING': () => `"${node.value}"`
    };

    if (handlers[node.type]) {
      return handlers[node.type]();
    }

    throw new Error(`Unknown node type: ${node.type}`);
  }

  generateProgram(node) {
    for (const statement of node.statements) {
      this.generateFromNode(statement);
    }
  }

  generateBlock(node, context = {}) {
    for (const statement of node.statements) {
      this.generateFromNode(statement, context);
    }
  }

  generateDeclaration(node) {
    if (node.value) {
      const value = this.generateFromNode(node.value);
      this.addTAC(`${node.name} = ${value}`);
      return node.name;
    } else {
      this.addTAC(`${node.name} = 0`);
      return node.name;
    }
  }

  generateIfStatement(node, context = {}) {
    const condResult = this.generateFromNode(node.condition);
    const falseLabel = this.labelManager.generateLabel('L');
    const endLabel = this.labelManager.generateLabel('L');

    this.labelManager.useLabel(falseLabel);
    this.labelManager.useLabel(endLabel);

    this.addTAC(`if_not ${condResult} goto ${falseLabel}`);
    this.generateFromNode(node.thenBranch, context);
    this.addTAC(`goto ${endLabel}`);
    this.addTAC(`${falseLabel}:`);

    if (node.elseBranch) {
      this.generateFromNode(node.elseBranch, context);
    }

    this.addTAC(`${endLabel}:`);
  }

  generateWhileStatement(node) {
    const loopLabel = this.labelManager.generateLabel('L');
    const exitLabel = this.labelManager.generateLabel('L');

    this.labelManager.useLabel(loopLabel);
    this.labelManager.useLabel(exitLabel);

    this.addTAC(`${loopLabel}:`);
    const condResult = this.generateFromNode(node.condition);
    this.addTAC(`if_not ${condResult} goto ${exitLabel}`);
    this.generateFromNode(node.body, { breakLabel: exitLabel, continueLabel: loopLabel });
    this.addTAC(`goto ${loopLabel}`);
    this.addTAC(`${exitLabel}:`);
  }

  generateForStatement(node) {
    const loopLabel = this.labelManager.generateLabel('L');
    const exitLabel = this.labelManager.generateLabel('L');
    const updateLabel = this.labelManager.generateLabel('L');

    this.labelManager.useLabel(loopLabel);
    this.labelManager.useLabel(exitLabel);
    this.labelManager.useLabel(updateLabel);

    this.generateFromNode(node.init);
    this.addTAC(`${loopLabel}:`);
    const condResult = this.generateFromNode(node.condition);
    this.addTAC(`if_not ${condResult} goto ${exitLabel}`);
    this.generateFromNode(node.body, { breakLabel: exitLabel, continueLabel: updateLabel });
    this.addTAC(`${updateLabel}:`);
    this.generateFromNode(node.update);
    this.addTAC(`goto ${loopLabel}`);
    this.addTAC(`${exitLabel}:`);
  }

  generateDoWhileStatement(node) {
    const loopLabel = this.labelManager.generateLabel('L');
    const exitLabel = this.labelManager.generateLabel('L');

    this.labelManager.useLabel(loopLabel);
    this.labelManager.useLabel(exitLabel);

    this.addTAC(`${loopLabel}:`);
    this.generateFromNode(node.body, { breakLabel: exitLabel, continueLabel: loopLabel });
    const condResult = this.generateFromNode(node.condition);
    this.addTAC(`if ${condResult} goto ${loopLabel}`);
    this.addTAC(`${exitLabel}:`);
  }

  generateSwitchStatement(node) {
    const expr = this.generateFromNode(node.expr);
    const exitLabel = this.labelManager.generateLabel('L');
    this.labelManager.useLabel(exitLabel);

    const caseLabels = [];
    for (const caseNode of node.cases) {
      const caseLabel = this.labelManager.generateLabel('L');
      caseLabels.push(caseLabel);
      this.labelManager.useLabel(caseLabel);
    }

    caseLabels.forEach((label, index) => {
      const caseValue = this.generateFromNode(node.cases[index].value);
      this.addTAC(`if ${expr} == ${caseValue} goto ${label}`);
    });

    this.addTAC(`goto ${exitLabel}`);

    node.cases.forEach((caseNode, index) => {
      this.addTAC(`${caseLabels[index]}:`);
      for (const stmt of caseNode.statements) {
        this.generateFromNode(stmt, { breakLabel: exitLabel });
      }
    });

    this.addTAC(`${exitLabel}:`);
  }

  generateBreak(context) {
    if (context.breakLabel) {
      this.addTAC(`goto ${context.breakLabel}`);
    } else {
      this.errors.push({
        type: 'INVALID_BREAK',
        message: 'break statement outside of loop or switch'
      });
    }
  }

  generateContinue(context) {
    if (context.continueLabel) {
      this.addTAC(`goto ${context.continueLabel}`);
    } else {
      this.errors.push({
        type: 'INVALID_CONTINUE',
        message: 'continue statement outside of loop'
      });
    }
  }

  generateReturn(node) {
    if (node.value) {
      const retVal = this.generateFromNode(node.value);
      this.addTAC(`return ${retVal}`);
    } else {
      this.addTAC(`return`);
    }
  }

  generateExpressionStatement(node) {
    return this.generateFromNode(node.expression);
  }

  generateAssignment(node) {
    const temp = this.getTemporary();
    const left = this.generateFromNode(node.left);
    const right = this.generateFromNode(node.right);
    this.addTAC(`${left} = ${right}`);
    return left;
  }

  generateBinaryOp(node) {
    const temp = this.getTemporary();
    const left = this.generateFromNode(node.left);
    const right = this.generateFromNode(node.right);
    this.addTAC(`${temp} = ${left} ${node.operator} ${right}`);
    return temp;
  }

  generateUnaryOp(node) {
    const temp = this.getTemporary();
    const operand = this.generateFromNode(node.operand);
    this.addTAC(`${temp} = ${node.operator} ${operand}`);
    return temp;
  }

  getTemporary() {
    return `t${++this.temporaryCounter}`;
  }

  addTAC(instruction) {
    const instructionNum = this.tacCode.length + 1;
    this.tacCode.push({
      line: instructionNum,
      code: instruction
    });
  }
}

module.exports = TACGenerator;
