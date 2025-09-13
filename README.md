# Advanced Scientific Calculator - Complete User Guide

## Table of Contents
1. [Getting Started](#getting-started)
2. [Display Interface](#display-interface)
3. [Button Layout & Functions](#button-layout--functions)
4. [Basic Calculations](#basic-calculations)
5. [Scientific Functions](#scientific-functions)
6. [Memory Operations](#memory-operations)
7. [Variable Storage](#variable-storage)
8. [History Features](#history-features)
9. [Keyboard Shortcuts](#keyboard-shortcuts)
10. [Tips & Tricks](#tips--tricks)

---

## Getting Started

The calculator opens with a dark, modern interface featuring:
- **Expression display** (shows what you're typing)
- **Result display** (shows the calculated result)
- **Status indicators** (angle mode, memory, variables)
- **Color-coded buttons** for easy navigation

---

## Display Interface

### Status Bar (Top)
- **DEG/RAD**: Shows current angle mode
  - Blue highlight = active mode
  - Click to toggle between degrees and radians
- **M**: Appears when memory contains a value
- **Variable indicators**: Shows stored variables (A=5, B=10, etc.)

### Expression Line
Shows the mathematical expression you're building:
```
sin(30) + cos(60)
```

### Result Line
Shows the calculated result in large, clear text:
```
1
```

---

## Button Layout & Functions

### Row 1: Memory Functions
| Button | Function | Description |
|--------|----------|-------------|
| **MC** | Memory Clear | Clears the memory (removes M indicator) |
| **MR** | Memory Recall | Displays the stored memory value |
| **M+** | Memory Add | Adds current display to memory |
| **MS** | Memory Store | Stores current display in memory |
| **DEG/RAD** | Angle Mode | Toggles between degrees and radians |

### Row 2: Trigonometric Functions
| Button | Function | Example | Result |
|--------|----------|---------|--------|
| **sin** | Sine | sin(30) | 0.5 |
| **cos** | Cosine | cos(60) | 0.5 |
| **tan** | Tangent | tan(45) | 1 |
| **log** | Log base 10 | log(100) | 2 |
| **ln** | Natural log | ln(e) | 1 |

### Row 3: Advanced Functions
| Button | Function | Example | Result |
|--------|----------|---------|--------|
| **√** | Square root | sqrt(16) | 4 |
| **x²** | Square | 5^2 | 25 |
| **xʸ** | Power | 2^3 | 8 |
| **!** | Factorial | 5! | 120 |
| **π** | Pi constant | π | 3.14159... |

### Row 4: Control Functions
| Button | Function | Description |
|--------|----------|-------------|
| **C** | Clear All | Clears display and expression |
| **CE** | Clear Entry | Clears current display only |
| **⌫** | Backspace | Removes last character |
| **(** | Open parenthesis | Groups operations |
| **)** | Close parenthesis | Closes grouping |

### Rows 5-8: Numbers & Basic Operations
| Button | Function | Description |
|--------|----------|-------------|
| **0-9** | Numbers | Enter digits |
| **.** | Decimal point | For decimal numbers |
| **+** | Addition | Basic arithmetic |
| **-** | Subtraction | Basic arithmetic |
| **×** | Multiplication | Basic arithmetic |
| **÷** | Division | Basic arithmetic |
| **=** | Calculate | Execute the expression |

### Additional Functions
| Button | Function | Example | Description |
|--------|----------|---------|-------------|
| **abs** | Absolute value | abs(-5) | Returns 5 |
| **e** | Euler's number | e | 2.71828... |
| **A, B, C** | Variable storage | Store current display |

---

## Basic Calculations

### Simple Arithmetic
```
5 + 3 = 8
10 - 4 = 6
7 × 8 = 56
15 ÷ 3 = 5
```

### Order of Operations
The calculator follows PEMDAS/BODMAS:
```
2 + 3 × 4 = 14  (not 20)
(2 + 3) × 4 = 20
```

### Decimal Numbers
```
3.14 + 2.86 = 6
0.5 × 0.25 = 0.125
```

---

## Scientific Functions

### Trigonometric Functions

**In Degree Mode (DEG):**
```
sin(30) = 0.5
sin(45) = 0.707...
sin(90) = 1
cos(0) = 1
cos(60) = 0.5
cos(90) = 0
tan(45) = 1
tan(60) = 1.732...
```

**In Radian Mode (RAD):**
```
sin(π/6) = 0.5  (equivalent to sin(30°))
cos(π/3) = 0.5  (equivalent to cos(60°))
tan(π/4) = 1    (equivalent to tan(45°))
```

### Logarithmic Functions
```
log(10) = 1     (log base 10)
log(100) = 2
log(1000) = 3
ln(e) = 1       (natural logarithm)
ln(e²) = 2
```

### Power Functions
```
2^3 = 8         (2 to the power of 3)
5^2 = 25        (5 squared)
sqrt(16) = 4    (square root)
sqrt(25) = 5
```

### Special Functions
```
5! = 120        (5 factorial = 5×4×3×2×1)
abs(-7) = 7     (absolute value)
π ≈ 3.14159     (pi constant)
e ≈ 2.71828     (Euler's number)
```

---

## Memory Operations

### Basic Memory Usage
1. **Store a value**: Enter number → Press **MS**
2. **Recall value**: Press **MR**
3. **Add to memory**: Enter number → Press **M+**
4. **Clear memory**: Press **MC**

### Example Memory Workflow
```
Step 1: 25 → MS     (Store 25 in memory, M appears)
Step 2: 10 → M+     (Memory now contains 35)
Step 3: MR          (Display shows 35)
Step 4: MC          (Memory cleared, M disappears)
```

---

## Variable Storage

### Using Variables A, B, C
1. **Store in variable**: Enter value → Press **A** (or B, C)
2. **Use in calculations**: Type variable name in expressions

### Example Variable Usage
```
Step 1: 10 → A      (Store 10 in variable A)
Step 2: 5 → B       (Store 5 in variable B)
Step 3: A + B = 15  (Use variables in calculation)
Step 4: A × B = 50  (Variables retain their values)
```

### Variable Indicators
Variables appear in the status bar:
```
A=10  B=5  C=3.14
```

---

## History Features

### Accessing History
- Click the **History icon** (clock symbol) to open/close history panel
- History appears on the right side of the calculator

### Using History
1. **View past calculations**: Scroll through the history list
2. **Reuse calculation**: Click any history entry to load it
3. **Clear history**: Click the trash icon in history panel

### History Display Format
```
sin(30) + cos(60)
= 1
12:34 PM
```

Each entry shows:
- Original expression
- Result
- Timestamp
- Click to reuse

---

## Keyboard Shortcuts

### Number Input
- **0-9**: Enter numbers
- **.**: Decimal point

### Operations
- **+, -, *, /**: Basic arithmetic
- **Enter** or **=**: Calculate result
- **Escape**: Clear all (C button)
- **Backspace**: Delete last character

### Quick Functions
- **s**: sin function
- **c**: cos function  
- **t**: tan function
- **l**: log function
- **r**: square root

---

## Tips & Tricks

### 1. Angle Mode Awareness
- Always check DEG/RAD mode for trigonometric functions
- Most common calculations use degrees (DEG)
- Scientific calculations often use radians (RAD)

### 2. Expression Building
```
Good: sin(30) + cos(60)
Good: (5 + 3) × 2
Good: sqrt(16) + 2^3
```

### 3. Memory vs Variables
- **Memory (M)**: Single storage location, good for temporary values
- **Variables (A,B,C)**: Multiple storage, good for complex calculations

### 4. Error Prevention
- Use parentheses for complex expressions
- Check angle mode before trigonometric functions
- Verify decimal point placement

### 5. Efficient Workflows
```
For repeated calculations:
1. Store constants in variables
2. Use history to modify previous calculations
3. Use memory for intermediate results
```

### 6. Common Calculations

**Area of circle**: π × r²
```
3.14159 → A    (store π in A)
5 → B          (store radius in B)  
A × B^2 = 78.54
```

**Pythagorean theorem**: √(a² + b²)
```
sqrt(3^2 + 4^2) = 5
```

**Compound interest**: P(1 + r)^t
```
1000 × (1 + 0.05)^10 = 1628.89
```

---

## Troubleshooting

### Common Issues

**"Error" Display**:
- Check parentheses are balanced
- Verify function syntax (e.g., sin(30) not sin30)
- Ensure valid mathematical operations

**Unexpected Results**:
- Check angle mode (DEG vs RAD)
- Verify order of operations
- Use parentheses to clarify expressions

**Memory Issues**:
- Use MC to clear memory if needed
- Check M indicator in status bar
- Variables persist until manually cleared

---

## Advanced Examples

### Complex Scientific Calculations
```
1. Projectile motion: sin(45) × cos(45) = 0.5
2. Wave frequency: 2 × π × 60 = 377.0
3. Exponential decay: e^(-0.5) = 0.606
4. Logarithmic scale: log(1000) - log(10) = 2
```

### Multi-step Problems
```
Problem: Find the area of a sector
Given: radius = 5, angle = 60°

Step 1: 60 → A          (store angle)
Step 2: 5 → B           (store radius)  
Step 3: π → C           (store π)
Step 4: A ÷ 360 = 0.167 (fraction of circle)
Step 5: C × B^2 = 78.54 (full circle area)
Step 6: × 0.167 = 13.09 (sector area)
```

---

This calculator provides professional-grade mathematical computation capabilities with an intuitive, modern interface. Whether you're doing basic arithmetic or complex scientific calculations, these features will help you work efficiently and accurately.