/**
 * Server - Express.js backend for the compiler
 */
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const Compiler = require('./src/compiler');
const testCases = require('./src/testCases');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static('public'));

// Routes

/**
 * Get all test cases
 */
app.get('/api/test-cases', (req, res) => {
  res.json({
    success: true,
    testCases: testCases.map(({ id, name, description, difficulty, expectedError }) => ({
      id,
      name,
      description,
      difficulty,
      expectedError: expectedError || false
    }))
  });
});

/**
 * Get specific test case
 */
app.get('/api/test-cases/:id', (req, res) => {
  const testCase = testCases.find(tc => tc.id === parseInt(req.params.id));
  if (!testCase) {
    return res.status(404).json({
      success: false,
      error: 'Test case not found'
    });
  }
  res.json({
    success: true,
    testCase
  });
});

/**
 * Compile source code
 */
app.post('/api/compile', (req, res) => {
  const { sourceCode } = req.body;

  if (!sourceCode || typeof sourceCode !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Invalid request: sourceCode is required'
    });
  }

  try {
    const compiler = new Compiler(sourceCode);
    const result = compiler.compile();
    
    res.json({
      success: true,
      compilation: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      stack: error.stack
    });
  }
});

/**
 * Compile a test case
 */
app.post('/api/compile/testcase/:id', (req, res) => {
  const testCase = testCases.find(tc => tc.id === parseInt(req.params.id));

  if (!testCase) {
    return res.status(404).json({
      success: false,
      error: 'Test case not found'
    });
  }

  try {
    const compiler = new Compiler(testCase.code);
    const result = compiler.compile();

    res.json({
      success: true,
      testCase: {
        id: testCase.id,
        name: testCase.name,
        description: testCase.description,
        difficulty: testCase.difficulty
      },
      compilation: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * Get compiler documentation
 */
app.get('/api/documentation', (req, res) => {
  res.json({
    success: true,
    documentation: {
      compiler: 'Control Flow Label Generator Compiler',
      phases: [
        {
          phase: 1,
          name: 'Lexical Analysis',
          description: 'Tokenizes source code into meaningful tokens',
          output: 'Token stream'
        },
        {
          phase: 2,
          name: 'Syntax Analysis',
          description: 'Builds Abstract Syntax Tree (AST) from tokens',
          output: 'Abstract Syntax Tree'
        },
        {
          phase: 3,
          name: 'Intermediate Code Generation',
          description: 'Generates Three-Address Code (TAC) with unique labels',
          output: 'TAC instructions with label statistics',
          innovation: 'Tracks label usage frequency for optimization analysis'
        }
      ],
      features: [
        'Automatic sequential label generation',
        'No label duplication guarantee',
        'Label usage frequency tracking',
        'Detailed error messages with line/column info',
        'Support for all C-like control flow structures',
        'Visual phase-by-phase compilation display'
      ]
    }
  });
});

/**
 * Health check
 */
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Serve main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`  Control Flow Label Generator Compiler`);
  console.log(`  Server running at http://localhost:${PORT}`);
  console.log(`${'='.repeat(60)}\n`);
});
