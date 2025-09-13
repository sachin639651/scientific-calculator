export class Calculator {
  private static instance: Calculator;
  private memory = 0;
  private variables: { [key: string]: number } = {};
  private angleMode: 'DEG' | 'RAD' = 'DEG';

  static getInstance(): Calculator {
    if (!Calculator.instance) {
      Calculator.instance = new Calculator();
    }
    return Calculator.instance;
  }

  setAngleMode(mode: 'DEG' | 'RAD'): void {
    this.angleMode = mode;
  }

  getAngleMode(): 'DEG' | 'RAD' {
    return this.angleMode;
  }

  private toRadians(degrees: number): number {
    return (degrees * Math.PI) / 180;
  }

  private toDegrees(radians: number): number {
    return (radians * 180) / Math.PI;
  }

  private factorial(n: number): number {
    if (n < 0) throw new Error('Factorial of negative number');
    if (n <= 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  }

  evaluate(expression: string): number {
    try {
      // Clean the expression
      let expr = expression.trim();
      if (!expr) return 0;

      // Replace constants
      expr = expr.replace(/π/g, Math.PI.toString());
      expr = expr.replace(/e(?![a-z])/gi, Math.E.toString());

      // Handle factorials first
      expr = expr.replace(/(\d+(?:\.\d+)?)!/g, (match, num) => {
        return this.factorial(parseFloat(num)).toString();
      });

      // Handle power operations
      expr = expr.replace(/\^/g, '**');

      // Create a safe evaluation context
      const context = {
        sin: (x: number) => Math.sin(this.angleMode === 'DEG' ? this.toRadians(x) : x),
        cos: (x: number) => Math.cos(this.angleMode === 'DEG' ? this.toRadians(x) : x),
        tan: (x: number) => Math.tan(this.angleMode === 'DEG' ? this.toRadians(x) : x),
        log: (x: number) => Math.log10(x),
        ln: (x: number) => Math.log(x),
        sqrt: (x: number) => Math.sqrt(x),
        abs: (x: number) => Math.abs(x),
        PI: Math.PI,
        E: Math.E,
        ...this.variables
      };

      // Replace function calls with context calls
      expr = expr.replace(/sin\(/g, 'sin(');
      expr = expr.replace(/cos\(/g, 'cos(');
      expr = expr.replace(/tan\(/g, 'tan(');
      expr = expr.replace(/log\(/g, 'log(');
      expr = expr.replace(/ln\(/g, 'ln(');
      expr = expr.replace(/sqrt\(/g, 'sqrt(');
      expr = expr.replace(/abs\(/g, 'abs(');

      // Replace variables
      for (const [varName, value] of Object.entries(this.variables)) {
        const regex = new RegExp(`\\b${varName}\\b`, 'g');
        expr = expr.replace(regex, value.toString());
      }

      // Create a function that evaluates the expression safely
      const func = new Function(...Object.keys(context), `return ${expr}`);
      const result = func(...Object.values(context));

      if (typeof result !== 'number' || !isFinite(result)) {
        throw new Error('Invalid result');
      }

      return result;
    } catch (error) {
      console.error('Evaluation error:', error);
      throw new Error('Invalid expression');
    }
  }

  // Memory functions
  memoryStore(value: number): void {
    this.memory = value;
  }

  memoryRecall(): number {
    return this.memory;
  }

  memoryAdd(value: number): void {
    this.memory += value;
  }

  memorySubtract(value: number): void {
    this.memory -= value;
  }

  memoryClear(): void {
    this.memory = 0;
  }

  // Variable functions
  setVariable(name: string, value: number): void {
    this.variables[name] = value;
  }

  getVariable(name: string): number {
    return this.variables[name] || 0;
  }

  getVariables(): { [key: string]: number } {
    return { ...this.variables };
  }

  clearVariable(name: string): void {
    delete this.variables[name];
  }

  clearAllVariables(): void {
    this.variables = {};
  }
}