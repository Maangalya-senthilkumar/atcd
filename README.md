# Control Flow Label Generator Compiler

A visually appealing compiler that automatically generates unique labels for control flow with detailed phase-by-phase visualization.

## Features

✅ **Automatic Sequential Label Generation** - L1, L2, L3, etc. generated dynamically
✅ **No Duplication Guarantee** - Each label is unique
✅ **Label Usage Frequency Tracking** - Innovation feature: tracks how many times each label is used
✅ **Multi-Phase Compilation** - Visual demonstration of each phase
✅ **Comprehensive Error Handling** - Detailed error messages with line/column info
✅ **Support for Control Flow** - if/else, while, for, do-while, switch statements
✅ **Five Test Cases** - Varied inputs from simple to complex

## Compiler Phases

### Phase 1: Lexical Analysis
- Tokenizes source code into meaningful tokens
- Identifies keywords, identifiers, numbers, operators, delimiters
- Reports lexical errors with precise location

**Output:** Token stream with type and location information

### Phase 2: Syntax Analysis
- Builds Abstract Syntax Tree (AST) from tokens
- Validates syntax according to grammar rules
- Reports syntax errors with context

**Output:** Complete AST structure showing all statements

### Phase 3: Intermediate Code Generation
- Generates Three-Address Code (TAC) with labels
- Performs label generation and assignment to control flow structures
- **INNOVATION:** Tracks label usage frequency for optimization analysis

**Output:** TAC instructions with label statistics

## Project Structure

```
compiler-project/
├── public/
│   └── index.html              # Web UI
├── src/
│   ├── labelManager.js         # Label generation & tracking
│   ├── lexer.js               # Lexical analyzer (Phase 1)
│   ├── parser.js              # Syntax analyzer (Phase 2)
│   ├── tacGenerator.js        # TAC generator (Phase 3)
│   ├── compiler.js            # Main orchestrator
│   └── testCases.js           # 5+ test cases
├── server.js                   # Express backend
├── package.json               # Dependencies
└── README.md                   # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or later)
- npm

### Steps

1. **Navigate to project directory:**
   ```bash
   cd c:\Users\maang\atcd2\compiler-project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open browser:**
   - Go to `http://localhost:3000`
   - The compiler interface will load

## Usage

### Quick Start

1. **Select a Test Case:**
   - Click on any test case in the left panel
   - The code will auto-load and compile
   - All phases will display with results

2. **Write Custom Code:**
   - Type or paste code in the editor
   - Click "Compile" button (or press Ctrl+Enter)
   - Watch the phases execute automatically

3. **View Results:**
   - **Phase 1:** See all tokens with types
   - **Phase 2:** View AST structure
   - **Phase 3:** See TAC with label statistics

### Supported Language Constructs

```c
// Variable declarations
int x;
float y;

// Control Flow
if (condition) { ... }
if (condition) { ... } else { ... }

while (condition) { ... }
for (init; condition; update) { ... }
do { ... } while (condition);

switch (expr) {
  case value:
    break;
}

// Loop control
break;
continue;
return value;

// Expressions
x = expr;
x + y * z;
x == y && z > 0;
```

## Test Cases

1. **Simple If-Else** - Basic conditional branching
2. **While Loop with Break** - Loop with break statement
3. **Nested If-Else with Switch** - Complex nested control flow
4. **For Loop and Nested If** - For loop with nested conditions
5. **Do-While with Complex Logic** - Do-while execution testing
6. **Invalid: Missing Semicolon** - Error handling test
7. **Invalid: Unclosed String** - Lexical error test

## Label Generation Innovation

The compiler tracks **label usage frequency** to identify:
- Most frequently used labels (for optimization)
- Unused labels (for cleanup)
- Branching patterns in code

Example output:
```
Label Statistics:
L1: 5 uses (45.5%)    [████████░]
L2: 3 uses (27.3%)    [████░░░░░]
L3: 2 uses (18.2%)    [███░░░░░░]
L4: 1 use  (9.1%)     [█░░░░░░░░]
```

## API Endpoints

### GET `/api/test-cases`
Returns list of all test cases

### GET `/api/test-cases/:id`
Returns specific test case

### POST `/api/compile`
Compiles provided source code
```json
{
  "sourceCode": "int x = 10; if (x > 5) { x = 20; }"
}
```

### POST `/api/compile/testcase/:id`
Compiles a specific test case

### GET `/api/documentation`
Returns compiler documentation

## Error Handling

The compiler provides detailed error messages:

```
Error Type: ILLEGAL_CHARACTER
Message: Illegal character '@' at line 2, column 5

Error Type: UNCLOSED_STRING
Message: Unclosed string at line 3

Error Type: PARSE_ERROR
Message: Expected ; (DELIMITER), got EOF (EOF)
```

## Visual Features

- 🎨 Modern gradient UI with smooth animations
- 📊 Real-time phase visualization
- 📈 Label usage frequency charts
- ⚡ Staggered phase display (0.8s between phases)
- 🎯 Detailed statistics for each phase
- 🔴 Clear error highlighting
- 📱 Responsive design

## Performance

- Lexical Analysis: ~1-2ms for typical code
- Syntax Analysis: ~1-2ms for typical code
- TAC Generation: ~1-2ms for typical code
- Total compilation: Typically <10ms

## Author Notes

This compiler is designed for educational purposes to demonstrate:
- How compilers work in phases
- Label generation and tracking
- Intermediate code representation
- Error detection and reporting
- Modern web-based UI for compiler visualization

## Troubleshooting

**Q: Port 3000 already in use**
- Change the PORT in server.js
- Use: `netstat -ano | findstr :3000` to find process
- Use: `taskkill /PID <PID> /F` to kill process

**Q: Compilation not working**
- Check browser console for errors (F12)
- Ensure server is running
- Try clearing browser cache

**Q: Labels not appearing**
- Ensure your code has control flow structures (if, while, for, etc.)
- Labels are only generated for branching statements

## License

Free to use for educational purposes.
