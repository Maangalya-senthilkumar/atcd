/**
 * Test Cases - 30 comprehensive test cases focusing on label generation
 * Coverage: Basic conditionals, loops, nested structures, break/continue, switch cases, and edge cases
 */

const testCases = [
  // ===== Basic Label Generation (Cases 1-3) =====
  {
    id: 1,
    name: 'Simple If-Else Label Generation',
    description: 'Tests basic conditional branching with label generation',
    difficulty: 'Easy',
    code: `
int x = 10;
if (x > 5) {
  x = x + 1;
} else {
  x = x - 1;
}
`,
    expectedLabels: 2 // L1 (true branch), L2 (false branch)
  },
  {
    id: 2,
    name: 'Single If without Else',
    description: 'Tests label generation for if statement without else',
    difficulty: 'Easy',
    code: `
int y = 20;
if (y < 30) {
  y = y + 10;
}
int z = y;
`,
    expectedLabels: 1
  },
  {
    id: 3,
    name: 'Nested If-Else Statements',
    description: 'Tests multiple label generation in nested conditionals',
    difficulty: 'Medium',
    code: `
int a = 5;
int b = 10;
if (a > 0) {
  if (b > 15) {
    a = a + b;
  } else {
    a = a - b;
  }
}
`,
    expectedLabels: 3
  },

  // ===== While Loop Label Generation (Cases 4-7) =====
  {
    id: 4,
    name: 'While Loop with Break',
    description: 'Tests loop label generation with break statement',
    difficulty: 'Medium',
    code: `
int i = 0;
while (i < 10) {
  if (i == 5) {
    break;
  }
  i = i + 1;
}
`,
    expectedLabels: 3 // loop start, break label, loop end
  },
  {
    id: 5,
    name: 'While Loop with Continue',
    description: 'Tests label generation for continue in while loop',
    difficulty: 'Medium',
    code: `
int sum = 0;
int index = 0;
while (index < 20) {
  if (index % 2 == 0) {
    index = index + 1;
    continue;
  }
  sum = sum + index;
  index = index + 1;
}
`,
    expectedLabels: 4
  },
  {
    id: 6,
    name: 'Nested While Loops',
    description: 'Tests label generation for nested while loops',
    difficulty: 'Hard',
    code: `
int outer = 0;
while (outer < 3) {
  int inner = 0;
  while (inner < 5) {
    inner = inner + 1;
  }
  outer = outer + 1;
}
`,
    expectedLabels: 4 // outer start, outer end, inner start, inner end
  },
  {
    id: 7,
    name: 'While with Nested If-Break',
    description: 'Tests complex label generation with break in nested if',
    difficulty: 'Hard',
    code: `
int counter = 0;
while (counter < 100) {
  if (counter > 50) {
    if (counter > 75) {
      break;
    }
  }
  counter = counter + 5;
}
`,
    expectedLabels: 5
  },

  // ===== For Loop Label Generation (Cases 8-11) =====
  {
    id: 8,
    name: 'Simple For Loop',
    description: 'Tests basic for loop label generation',
    difficulty: 'Easy',
    code: `
for (int i = 0; i < 5; i = i + 1) {
  int result = i * 2;
}
`,
    expectedLabels: 2 // loop label, loop end label
  },
  {
    id: 9,
    name: 'For Loop with Break',
    description: 'Tests for loop label generation with break',
    difficulty: 'Medium',
    code: `
for (int i = 0; i < 100; i = i + 1) {
  if (i == 50) {
    break;
  }
}
`,
    expectedLabels: 3
  },
  {
    id: 10,
    name: 'For Loop with Continue',
    description: 'Tests for loop label generation with continue',
    difficulty: 'Medium',
    code: `
for (int i = 0; i < 10; i = i + 1) {
  if (i % 2 == 0) {
    continue;
  }
  int odd = i;
}
`,
    expectedLabels: 3
  },
  {
    id: 11,
    name: 'Nested For Loops with Labels',
    description: 'Tests label generation for nested for loops',
    difficulty: 'Hard',
    code: `
for (int i = 0; i < 3; i = i + 1) {
  for (int j = 0; j < 4; j = j + 1) {
    for (int k = 0; k < 2; k = k + 1) {
      int product = i * j * k;
    }
  }
}
`,
    expectedLabels: 6 // each loop has start and end label
  },

  // ===== Do-While Loop Label Generation (Cases 12-14) =====
  {
    id: 12,
    name: 'Simple Do-While Loop',
    description: 'Tests do-while loop label generation',
    difficulty: 'Medium',
    code: `
int count = 0;
do {
  count = count + 1;
} while (count < 10);
`,
    expectedLabels: 2
  },
  {
    id: 13,
    name: 'Do-While with Break',
    description: 'Tests do-while loop label generation with break',
    difficulty: 'Medium',
    code: `
int x = 0;
do {
  if (x > 5) {
    break;
  }
  x = x + 1;
} while (x < 20);
`,
    expectedLabels: 3
  },
  {
    id: 14,
    name: 'Do-While Complex Logic',
    description: 'Tests do-while with multiple conditions',
    difficulty: 'Hard',
    code: `
int num = 0;
do {
  if (num == 3) {
    continue;
  }
  if (num > 7) {
    break;
  }
  num = num + 1;
} while (num < 15);
`,
    expectedLabels: 4
  },

  // ===== Switch Statement Label Generation (Cases 15-18) =====
  {
    id: 15,
    name: 'Switch with Multiple Cases',
    description: 'Tests label generation for switch statement',
    difficulty: 'Medium',
    code: `
int choice = 2;
switch (choice) {
  case 1:
    int result1 = 10;
    break;
  case 2:
    int result2 = 20;
    break;
}
`,
    expectedLabels: 3 // case 1 label, case 2 label, switch end
  },
  {
    id: 16,
    name: 'Switch with Default Case',
    description: 'Tests switch label generation with default',
    difficulty: 'Medium',
    code: `
int value = 5;
switch (value) {
  case 1:
    value = 100;
    break;
  case 2:
    value = 200;
    break;
  default:
    value = 300;
    break;
}
`,
    expectedLabels: 4 // case 1, case 2, default, switch end
  },
  {
    id: 17,
    name: 'Switch with Fall-Through Cases',
    description: 'Tests switch label generation with fall-through behavior',
    difficulty: 'Hard',
    code: `
int mode = 1;
switch (mode) {
  case 1:
  case 2:
    mode = 100;
    break;
  case 3:
    mode = 200;
    break;
}
`,
    expectedLabels: 4
  },
  {
    id: 18,
    name: 'Switch Nested in If Statement',
    description: 'Tests combined label generation for switch in if',
    difficulty: 'Hard',
    code: `
int x = 5;
if (x > 0) {
  switch (x) {
    case 1:
      x = 10;
      break;
    case 5:
      x = 50;
      break;
  }
}
`,
    expectedLabels: 4
  },

  // ===== Complex Nested Structures (Cases 19-24) =====
  {
    id: 19,
    name: 'Triple Nested If-Else',
    description: 'Tests label generation with triple nesting',
    difficulty: 'Hard',
    code: `
int a = 1;
int b = 2;
int c = 3;
if (a > 0) {
  if (b > 1) {
    if (c > 2) {
      c = c + a + b;
    } else {
      c = c - 1;
    }
  } else {
    b = b + 1;
  }
}
`,
    expectedLabels: 5
  },
  {
    id: 20,
    name: 'Loop with Nested If-Switch',
    description: 'Tests label generation combining loops, if, and switch',
    difficulty: 'Hard',
    code: `
for (int i = 0; i < 5; i = i + 1) {
  if (i > 0) {
    switch (i) {
      case 1:
        i = 10;
        break;
      case 3:
        i = 30;
        break;
    }
  }
}
`,
    expectedLabels: 6
  },
  {
    id: 21,
    name: 'While with If-For Nested',
    description: 'Tests label generation for while containing for loop',
    difficulty: 'Hard',
    code: `
int n = 0;
while (n < 10) {
  int sum = 0;
  for (int i = 0; i < n; i = i + 1) {
    sum = sum + i;
  }
  n = n + 1;
}
`,
    expectedLabels: 5
  },
  {
    id: 22,
    name: 'Multiple Sequential If-Else Chains',
    description: 'Tests label generation for multiple independent conditionals',
    difficulty: 'Medium',
    code: `
int x = 5;
if (x < 0) {
  x = 0;
} else {
  x = x + 1;
}
if (x > 10) {
  x = 10;
}
int y = x;
if (y == 6) {
  y = 60;
}
`,
    expectedLabels: 4
  },
  {
    id: 23,
    name: 'If-Else with Multiple Loops Inside',
    description: 'Tests label generation for loops inside conditional',
    difficulty: 'Hard',
    code: `
int num = 5;
if (num > 0) {
  for (int i = 0; i < num; i = i + 1) {
    int squared = i * i;
  }
} else {
  int j = 0;
  while (j < 5) {
    j = j + 1;
  }
}
`,
    expectedLabels: 6
  },
  {
    id: 24,
    name: 'Complex Break Labels in Nested Loops',
    description: 'Tests label generation for break in multiple nested loops',
    difficulty: 'Hard',
    code: `
for (int i = 0; i < 10; i = i + 1) {
  for (int j = 0; j < 10; j = j + 1) {
    if (i + j > 10) {
      break;
    }
    if (i * j == 20) {
      break;
    }
  }
}
`,
    expectedLabels: 6
  },

  // ===== Label Edge Cases (Cases 25-27) =====
  {
    id: 25,
    name: 'Empty Conditional Blocks',
    description: 'Tests label generation for conditionals with minimal content',
    difficulty: 'Easy',
    code: `
int x = 10;
if (x > 5) {
  int y = 1;
} else {
  int y = 0;
}
`,
    expectedLabels: 2
  },
  {
    id: 26,
    name: 'Loop with Return Statement',
    description: 'Tests label generation with early return',
    difficulty: 'Medium',
    code: `
for (int i = 0; i < 100; i = i + 1) {
  if (i == 50) {
    return i;
  }
}
return 0;
`,
    expectedLabels: 3
  },
  {
    id: 27,
    name: 'Multiple Continue Statements',
    description: 'Tests label generation with multiple continues',
    difficulty: 'Hard',
    code: `
for (int i = 0; i < 10; i = i + 1) {
  if (i < 2) {
    continue;
  }
  if (i > 8) {
    continue;
  }
  int proc = i * 2;
}
`,
    expectedLabels: 4
  },

  // ===== Error Cases (Cases 28-30) =====
  {
    id: 28,
    name: 'Invalid Input - Missing Semicolon',
    description: 'Tests error handling for syntax errors',
    difficulty: 'Error',
    code: `
int x = 10
if (x > 5) {
  x = 20;
}
`,
    expectedError: true
  },
  {
    id: 29,
    name: 'Invalid Input - Unclosed String',
    description: 'Tests lexical error detection',
    difficulty: 'Error',
    code: `
string msg = "Hello world;
int x = 10;
`,
    expectedError: true
  },
  {
    id: 30,
    name: 'Invalid Input - Unclosed Brace',
    description: 'Tests parsing error detection for unclosed block',
    difficulty: 'Error',
    code: `
int x = 5;
if (x > 0) {
  x = x + 1;
`,
    expectedError: true
  }
];

module.exports = testCases;
