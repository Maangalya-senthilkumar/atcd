# Compiler Architecture & Design

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Web Browser UI (HTML/CSS/JS)             │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Compilation Visualizer & Phase Display              │   │
│  │ - Test case selector                               │   │
│  │ - Code editor                                       │   │
│  │ - Phase results with animations                     │   │
│  │ - Error highlighting                               │   │
│  │ - Label frequency charts                            │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↑ HTTP/JSON
                            ↓
┌─────────────────────────────────────────────────────────────┐
│           Express.js Backend (Node.js)                       │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ API Routes                                           │   │
│  │ - /api/compile (POST)                               │   │
│  │ - /api/test-cases (GET)                             │   │
│  │ - /api/documentation (GET)                          │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↑
                            ↓
┌─────────────────────────────────────────────────────────────┐
│        Compiler Engine (Multi-Phase Architecture)            │
│                                                              │
│  Phase 1: Lexer                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Input: Source Code String                           │   │
│  │ Process: Tokenization                               │   │
│  │ Output: Token Stream                                │   │
│  │ Errors: Illegal chars, unclosed strings            │   │
│  └──────────────────────────────────────────────────────┘   │
│                            ↓                                 │
│  Phase 2: Parser                                            │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Input: Token Stream                                 │   │
│  │ Process: Build AST                                  │   │
│  │ Output: Abstract Syntax Tree                        │   │
│  │ Errors: Syntax violations                           │   │
│  └──────────────────────────────────────────────────────┘   │
│                            ↓                                 │
│  Phase 3: TAC Generator                                     │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Input: Abstract Syntax Tree                         │   │
│  │ Process: Generate TAC with labels                   │   │
│  │ Uses: LabelManager for unique label generation      │   │
│  │ Output: TAC instructions + Label statistics         │   │
│  │ Errors: Invalid break/continue statements          │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  Supporting Components:                                     │
│  - LabelManager: Generates unique labels & tracks usage    │   │
│  - Error handler: Collects errors from all phases         │   │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow Diagram

```
[Source Code]
     ↓
[Lexer.analyze()]
     ↓ Token Stream
[Parser.parse()]
     ↓ AST
[TACGenerator.generate()]
     ↓ TAC Code + Labels
[Compiler.compile()] ← Orchestrates all phases
     ↓
[Result Object]
     ↓
[Express API]
     ↓
[Browser Visualization]
```

## 📦 Module Breakdown

### 1. **LabelManager** (`labelManager.js`)
**Purpose:** Generate and track unique labels

**Key Methods:**
- `generateLabel(prefix)` - Returns new unique label (L1, L2, etc.)
- `useLabel(label)` - Increment label usage counter
- `getLabelUsageStats()` - Return frequency analysis
- `reset()` - Clear all labels and counters

**Innovation Feature:**
- Tracks how many times each label is referenced
- Calculates percentage of total usage
- Useful for optimization analysis

### 2. **Lexer** (`lexer.js`)
**Purpose:** Tokenize source code

**Processing:**
1. Skip whitespace & comments
2. Identify keywords, identifiers, numbers, strings
3. Detect operators & delimiters
4. Record position (line, column) for error reporting

**Output:** Token Stream
```json
{
  "type": "KEYWORD|IDENTIFIER|NUMBER|OPERATOR|DELIMITER|STRING",
  "value": "if|x|42|+|;|\"text\"",
  "line": 1,
  "column": 5
}
```

**Error Detection:**
- Illegal characters
- Unclosed strings
- Invalid number formats

### 3. **Parser** (`parser.js`)
**Purpose:** Build Abstract Syntax Tree (AST)

**Grammar Supports:**
- Variable declarations
- Control flow: if/else, while, for, do-while, switch/case
- Break, continue, return statements
- Expressions: binary ops, unary ops, assignments
- Operator precedence (correct)
- Left-to-right associativity

**Output:** AST Node Structure
```json
{
  "type": "IF_STATEMENT|WHILE_STATEMENT|...",
  "condition": {...},
  "thenBranch": {...},
  "elseBranch": {...}
}
```

**Error Detection:**
- Missing delimiters ({ } ; )
- Unexpected tokens
- Grammar violations
- Unmatched parentheses

### 4. **TAC Generator** (`tacGenerator.js`)
**Purpose:** Generate Three-Address Code with labels

**TAC Instructions Generated:**
- `x = y op z` - Binary operations
- `x = op y` - Unary operations
- `x = y` - Assignments
- `if_not cond goto label` - Conditional jumps
- `goto label` - Unconditional jumps
- `label:` - Label definitions

**Label Generation Strategy:**

For **If Statement:**
```
if_not (condition) goto L1
[then body]
goto L2
L1: [else body]
L2: (end)
```

For **While Loop:**
```
L1: (loop start)
if_not (condition) goto L2
[body]
goto L1
L2: (exit)
```

For **For Loop:**
```
[init]
L1: (loop start)
if_not (condition) goto L2
[body]
L3: (update label)
[update]
goto L1
L2: (exit)
```

**Innovation Feature:** Label usage frequency tracking
- Each label reference increments its counter
- Statistics show most/least used labels
- Useful for code optimization decisions

### 5. **Compiler Orchestrator** (`compiler.js`)
**Purpose:** Coordinate all phases

**Workflow:**
1. Create Lexer → Run analyze() → Check success
2. Create Parser → Run parse() → Check success
3. Create TACGenerator → Run generate() → Check success
4. Collect results from all phases
5. Format output for visualization
6. Return comprehensive compilation result

**Output Structure:**
```json
{
  "success": true,
  "phases": [
    {
      "phase": 1,
      "name": "Lexical Analysis",
      "success": true,
      "output": [...],
      "errors": [],
      "time": 1.5,
      "visualData": {...}
    },
    ...
  ],
  "totalTime": 5.2,
  "errors": []
}
```

### 6. **Server** (`server.js`)
**Purpose:** Express API server

**Routes:**
```
GET  /api/test-cases           - List all test cases
GET  /api/test-cases/:id       - Get specific test case
POST /api/compile              - Compile arbitrary code
POST /api/compile/testcase/:id - Compile test case
GET  /api/documentation        - Get compiler docs
GET  /api/health              - Server health check
GET  /                         - Serve HTML UI
```

**Error Handling:**
- Validates request body
- Catches compiler exceptions
- Returns detailed error messages
- HTTP status codes (400, 404, 500)

### 7. **Frontend** (`public/index.html`)
**Purpose:** Visual compilation interface

**Components:**
- Test case selector (left panel)
- Code editor (right panel)
- Compilation results area
- Phase visualizers with animations
- Error display

**Key Features:**
- Real-time compilation
- Animated phase progression (800ms between phases)
- Color-coded token types
- AST tree visualization
- Label frequency charts
- Responsive design

## 🧪 Test Case Coverage

| # | Name | Difficulty | Features | Expected Output |
|---|------|-----------|----------|-----------------|
| 1 | Simple If-Else | Easy | if/else, basic branching | 2-3 labels (L1, L2) |
| 2 | While Loop with Break | Medium | while, break, loop control | 2-3 labels (L1 loop, L2 exit) |
| 3 | Nested If-Else with Switch | Hard | switch, nested conditions | 5+ labels |
| 4 | For Loop and Nested If | Medium | for, nested if, continue | 3-4 labels |
| 5 | Do-While Loop | Medium | do-while structure | 2-3 labels |
| 6 | Invalid: Missing Semicolon | Error | Syntax error detection | Parse error, line info |
| 7 | Invalid: Unclosed String | Error | Lexical error detection | Lex error, line info |

## 📊 Phase-by-Phase Execution Flow

```
User Input (Code)
    ↓
[Validate Input]
    ↓
[Create Compiler Instance with LabelManager]
    ↓
╔════════════════════════════════════════════╗
║ PHASE 1: LEXICAL ANALYSIS (Lexer)          ║
║ - Tokenize each character                  ║
║ - Build token stream                       ║
║ - Report lexical errors                    ║
╚════════════════════════════════════════════╝
    ↓
[Success Check: If errors, stop here]
    ↓
╔════════════════════════════════════════════╗
║ PHASE 2: SYNTAX ANALYSIS (Parser)          ║
║ - Build AST from tokens                    ║
║ - Validate grammar                         ║
║ - Report syntax errors                     ║
╚════════════════════════════════════════════╝
    ↓
[Success Check: If errors, stop here]
    ↓
╔════════════════════════════════════════════╗
║ PHASE 3: CODE GENERATION (TAC Generator)   ║
║ - Traverse AST                             ║
║ - Generate TAC instructions                ║
║ - Use LabelManager to assign labels        ║
║ - Track label frequencies                  ║
║ - Report code gen errors                  ║
╚════════════════════════════════════════════╝
    ↓
[Collect all results]
    ↓
[Format for visualization]
    ↓
[Send to browser via JSON]
    ↓
[Display all phases with animations]
```

## 🎯 Key Design Decisions

### 1. **Separate Concerns**
- Each phase is independent
- Easy to test individually
- Error isolation at each phase

### 2. **Error Recovery**
- Stop at first error phase
- Show detailed error info
- Allow re-input for retry

### 3. **Label Generation Strategy**
- Sequential numbering (L1, L2, L3...)
- Global counter prevents duplication
- Multiple labels can be generated at once

### 4. **Visual Feedback**
- Staggered phase display (800ms intervals)
- Smooth animations and transitions
- Color coding for different elements
- Statistics displayed prominently

### 5. **Scalability**
- Easy to add new phases (optimizer, code gen)
- Label manager is independent
- Test cases can be extended
- API can serve multiple clients

## 🚀 Performance Characteristics

| Component | Time | Notes |
|-----------|------|-------|
| Lexer (typical code) | 0.5-2ms | O(n) where n = code length |
| Parser (typical code) | 1-3ms | O(n) for recursive descent |
| TAC Generator | 1-2ms | O(n) for AST traversal |
| Total Compilation | 5-10ms | Sub-10ms for small programs |
| UI Phase Animation | 2.4s | 3 phases × 800ms delay |

## 🔍 Error Handling Strategy

```
Lexer Errors:
├─ ILLEGAL_CHARACTER
├─ UNCLOSED_STRING
└─ INVALID_NUMBER

Parser Errors:
├─ UNEXPECTED_TOKEN
├─ MISSING_DELIMITER
├─ GRAMMAR_VIOLATION
└─ UNEXPECTED_EOF

TAC Generator Errors:
├─ INVALID_BREAK
├─ INVALID_CONTINUE
├─ TAC_GENERATION_ERROR
└─ TYPE_MISMATCH
```

Each error includes:
- Error type
- Error message
- Line number
- Column number
- Context information

## 🎓 Educational Value

This compiler demonstrates:
1. **Compiler Theory** - Real-world phase architecture
2. **Data Structures** - Trees (AST), queues (token stream)
3. **Algorithm Design** - Label generation, traversal
4. **Error Handling** - Comprehensive error detection
5. **Optimization** - Label frequency analysis
6. **Web Integration** - Modern UI with real-time compilation
7. **Software Design** - Module separation, clean APIs

## 🔧 Extending the Compiler

### Adding a New Phase

1. Create new file: `src/newPhase.js`
2. Implement analyzer with `analyze()` method
3. Add to `compiler.js` orchestrator
4. Create visualization in `index.html`
5. Update documentation

### Adding Language Features

1. Update Lexer keywords/operators
2. Extend Parser grammar
3. Add TAC generation rules
4. Test with new test case

### Optimization Phase

Potential future phase:
```
Phase 4: Optimization
- Dead code elimination
- Label optimization (remove unused labels)
- Constant folding
- Common subexpression elimination
```

---

**This architecture enables clear visualization of how code is transformed through compilation phases!**
