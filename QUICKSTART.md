# Quick Start Guide

## 📋 Before You Start
- Windows/Mac/Linux
- Node.js installed (download from nodejs.org)
- A web browser (Chrome, Firefox, Edge recommended)

## 🚀 Setup (First Time Only)

### Step 1: Open Terminal/PowerShell
1. Press `Win + R`
2. Type `cmd` or `powershell`
3. Press Enter

### Step 2: Navigate to Project
```powershell
cd c:\Users\maang\atcd2\compiler-project
```

### Step 3: Install Dependencies
```powershell
npm install
```
This will download and install all required packages (takes 1-2 minutes)

### Step 4: Start the Server
```powershell
npm start
```

You should see:
```
============================================================
  Control Flow Label Generator Compiler
  Server running at http://localhost:3000
============================================================
```

### Step 5: Open Browser
- Go to: `http://localhost:3000`
- The compiler interface will load!

## 💡 Using the Compiler

### Option A: Use Test Cases (Easiest)
1. On the left side, click any test case
2. Code auto-loads in the editor
3. Click "▶ Compile"
4. Watch all phases execute automatically
5. View results instantly

### Option B: Write Custom Code
1. Click in the code editor area
2. Write your C-like code (with if/while/for/switch statements)
3. Click "▶ Compile" (or press Ctrl+Enter)
4. See all compilation phases with results

### Option C: Clear and Start Over
1. Click "🗑 Clear" button
2. The editor and results clear
3. Ready for new code

## 📊 What You'll See

### Phase 1: Lexical Analysis (Tokenization)
- Total tokens count
- Keywords, identifiers, numbers, operators breakdown
- Complete token list with line/column info
- Token types highlighted in different colors

### Phase 2: Syntax Analysis (AST)
- Number of nodes in the tree
- Visual tree structure of your code
- Shows how statements are organized

### Phase 3: TAC Generation (Labels & Instructions)
- Number of instructions generated
- **Labels generated** (L1, L2, L3, etc.)
- **Label usage frequency** - shows which labels are used most
- Complete TAC code with line numbers

## 🧪 Test Cases Included

1. ✅ **Simple If-Else** - Easiest, demonstrates basic branching
2. ✅ **While Loop with Break** - Shows loop labels
3. ✅ **Nested If-Else with Switch** - Complex branching
4. ✅ **For Loop and Nested If** - For loop labels
5. ✅ **Do-While** - Different loop type
6. ❌ **Missing Semicolon** - Error handling demo
7. ❌ **Unclosed String** - Lexical error demo

Start with #1, then try others!

## 💻 Example Code to Try

### Simple If-Else:
```c
int x = 10;
if (x > 5) {
    x = 20;
} else {
    x = 5;
}
```

### Loop Example:
```c
int i = 0;
while (i < 5) {
    if (i == 2) {
        break;
    }
    i = i + 1;
}
```

### For Loop:
```c
for (int i = 0; i < 3; i = i + 1) {
    int result = i * 2;
}
```

## 🎯 Key Features to Notice

✨ **Automatic Phase Progression** - Each phase shows automatically after the previous one
✨ **Visual Highlighting** - Different colors for different token types
✨ **Real-time Stats** - Statistics update instantly
✨ **Label Tracking** - See exactly which labels are generated and used how many times
✨ **Error Messages** - Clear, detailed error messages with line numbers

## 🔧 Understanding Labels

When you have control flow (if, while, for), the compiler generates labels:

```
Code:                     TAC Output:
if (x > 5)               if_not (x > 5) goto L1
    x = 20;              x = 20
                         goto L2
                         L1:
                         L2:
```

L1 = False branch label
L2 = End label

The **frequency tracking** shows how many times each label is referenced!

## ⚠️ Common Issues

**Issue: "Port 3000 already in use"**
- Close other Node processes or change port in server.js

**Issue: "npm install fails"**
- Try: `npm install --legacy-peer-deps`

**Issue: Page won't load**
- Check: http://localhost:3000 is correct
- Ensure terminal shows "Server running..."
- Try different browser

**Issue: Compilation shows error "Invalid syntax"**
- Check for: unclosed braces {}, missing semicolons ;
- Look at error message for line number

## 📝 Code Requirements

Your code should have:
- **Keywords**: if, else, while, for, do, switch
- **Operators**: =, ==, !=, <, >, <=, >=, +, -, *, /
- **Delimiters**: { } ( ) ; ,
- **Valid identifiers**: Start with letter or _, contain alphanumeric

## 🎓 Learning Path

**Beginner:**
1. Load Test Case 1 (Simple If-Else)
2. Load Test Case 2 (While Loop)
3. Load Test Case 4 (For Loop)

**Intermediate:**
4. Load Test Case 3 (Nested If-Else with Switch)
5. Load Test Case 5 (Do-While)

**Advanced:**
6. Try Test Cases 6 & 7 (Error cases)
7. Write your own code combining multiple features
8. Analyze the TAC output and label frequencies

## 📞 Need Help?

1. Check README.md for detailed documentation
2. Look at test cases for examples
3. Read error messages carefully (they're detailed!)
4. Check browser console (F12 → Console tab)

## ⏹️ Stopping the Server

1. In terminal, press `Ctrl + C`
2. Press `Y` and Enter to confirm
3. Wait for "safely closed" message

## ▶️ Restarting

Just run again:
```powershell
npm start
```

---

**Happy Compiling! 🚀**

The compiler automatically handles all phases - just click compile and watch the magic happen!
