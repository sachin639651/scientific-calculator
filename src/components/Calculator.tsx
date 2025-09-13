import React, { useState, useEffect, useCallback } from 'react';
import { History as HistoryIcon, X, Settings } from 'lucide-react';
import Display from './Display';
import Button from './Button';
import History from './History';
import { CalculatorState, HistoryEntry } from '../types/calculator';
import { Calculator as CalcEngine } from '../utils/calculator';

const Calculator: React.FC = () => {
  const [state, setState] = useState<CalculatorState>({
    display: '0',
    expression: '',
    memory: 0,
    variables: {},
    history: [],
    isResultDisplayed: false,
    angleMode: 'DEG'
  });

  const [showHistory, setShowHistory] = useState(false);
  const calcEngine = CalcEngine.getInstance();

  // Handle number input
  const handleNumber = useCallback((num: string) => {
    setState(prev => ({
      ...prev,
      display: prev.isResultDisplayed ? num : (prev.display === '0' ? num : prev.display + num),
      expression: prev.isResultDisplayed ? num : prev.expression + num,
      isResultDisplayed: false
    }));
  }, []);

  // Handle operator input
  const handleOperator = useCallback((op: string) => {
    setState(prev => {
      if (prev.isResultDisplayed && prev.display !== 'Error') {
        // If showing a result, start new expression with the result
        return {
          ...prev,
          expression: prev.display + op,
          display: '0',
          isResultDisplayed: false
        };
      }
      
      const newExpression = prev.isResultDisplayed 
        ? prev.display + op 
        : prev.expression + op;
      return {
        ...prev,
        expression: newExpression,
        display: '0',
        isResultDisplayed: false
      };
    });
  }, []);

  // Handle function input
  const handleFunction = useCallback((func: string) => {
    setState(prev => {
      let newExpression = prev.isResultDisplayed ? '' : prev.expression;

      if (func === 'sin(' || func === 'cos(' || func === 'tan(' || func === 'log(' || func === 'ln(' || func === 'sqrt(' || func === 'abs(') {
        newExpression += func;
      } else if (func === 'π' || func === 'e') {
        newExpression = prev.isResultDisplayed ? func : prev.expression + func;
      } else if (func === '!') {
        if (prev.isResultDisplayed) {
          newExpression = prev.display + '!';
        } else {
          newExpression = prev.expression + '!';
        }
      } else if (func === '^') {
        if (prev.isResultDisplayed) {
          newExpression = prev.display + '^';
        } else {
          newExpression = prev.expression + '^';
        }
      }

      return {
        ...prev,
        expression: newExpression,
        display: prev.isResultDisplayed ? '0' : prev.display,
        isResultDisplayed: false
      };
    });
  }, []);

  // Calculate result
  const calculate = useCallback(() => {
    try {
      if (!state.expression.trim()) return;
      
      const result = calcEngine.evaluate(state.expression);
      
      if (!isFinite(result)) {
        throw new Error('Invalid result');
      }
      
      // Format the result nicely
      let resultString: string;
      if (Math.abs(result) < 1e-10) {
        resultString = '0';
      } else if (Number.isInteger(result)) {
        resultString = result.toString();
      } else {
        // Round to 10 decimal places and remove trailing zeros
        resultString = parseFloat(result.toFixed(10)).toString();
      }
      
      const historyEntry: HistoryEntry = {
        id: Date.now().toString(),
        expression: state.expression,
        result: resultString,
        timestamp: new Date()
      };

      setState(prev => ({
        ...prev,
        display: resultString,
        history: [...prev.history, historyEntry],
        isResultDisplayed: true
      }));
    } catch (error) {
      console.error('Calculation error:', error);
      setState(prev => ({
        ...prev,
        display: 'Error',
        isResultDisplayed: true
      }));
    }
  }, [state.expression, calcEngine]);

  // Clear all
  const clearAll = useCallback(() => {
    setState(prev => ({
      ...prev,
      display: '0',
      expression: '',
      isResultDisplayed: false
    }));
  }, []);

  // Clear entry
  const clearEntry = useCallback(() => {
    setState(prev => ({
      ...prev,
      display: '0'
    }));
  }, []);

  // Backspace
  const backspace = useCallback(() => {
    setState(prev => {
      if (prev.isResultDisplayed) {
        return {
          ...prev,
          display: '0',
          expression: '',
          isResultDisplayed: false
        };
      }
      
      const newExpression = prev.expression.slice(0, -1);
      const newDisplay = prev.display.length > 1 ? prev.display.slice(0, -1) : '0';
      
      return {
        ...prev,
        expression: newExpression,
        display: newDisplay
      };
    });
  }, []);

  // Memory functions
  const memoryStore = useCallback(() => {
    const value = parseFloat(state.display);
    calcEngine.memoryStore(value);
    setState(prev => ({ ...prev, memory: value }));
  }, [state.display, calcEngine]);

  const memoryRecall = useCallback(() => {
    const value = calcEngine.memoryRecall();
    setState(prev => ({
      ...prev,
      display: value.toString(),
      expression: prev.isResultDisplayed ? value.toString() : prev.expression,
      isResultDisplayed: false
    }));
  }, [calcEngine]);

  const memoryAdd = useCallback(() => {
    const value = parseFloat(state.display);
    calcEngine.memoryAdd(value);
    setState(prev => ({ ...prev, memory: calcEngine.memoryRecall() }));
  }, [state.display, calcEngine]);

  const memoryClear = useCallback(() => {
    calcEngine.memoryClear();
    setState(prev => ({ ...prev, memory: 0 }));
  }, [calcEngine]);

  // Toggle angle mode
  const toggleAngleMode = useCallback(() => {
    const newMode = state.angleMode === 'DEG' ? 'RAD' : 'DEG';
    calcEngine.setAngleMode(newMode);
    setState(prev => ({ ...prev, angleMode: newMode }));
  }, [state.angleMode, calcEngine]);

  // Variable functions
  const storeVariable = useCallback((varName: string) => {
    const value = parseFloat(state.display);
    calcEngine.setVariable(varName, value);
    setState(prev => ({
      ...prev,
      variables: { ...prev.variables, [varName]: value }
    }));
  }, [state.display, calcEngine]);

  // History functions
  const clearHistory = useCallback(() => {
    setState(prev => ({ ...prev, history: [] }));
  }, []);

  const useHistoryEntry = useCallback((entry: HistoryEntry) => {
    setState(prev => ({
      ...prev,
      expression: entry.expression,
      display: entry.result,
      isResultDisplayed: true
    }));
    setShowHistory(false);
  }, []);

  // Keyboard support
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      const key = event.key;
      
      if (key >= '0' && key <= '9') {
        handleNumber(key);
      } else if (['+', '-', '*', '/'].includes(key)) {
        handleOperator(key);
      } else if (key === 'Enter' || key === '=') {
        calculate();
      } else if (key === 'Escape') {
        clearAll();
      } else if (key === 'Backspace') {
        backspace();
      } else if (key === '.') {
        handleNumber('.');
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleNumber, handleOperator, calculate, clearAll, backspace]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Calculator */}
          <div className="flex-1 max-w-md mx-auto lg:mx-0">
            <div className="bg-gray-800 p-6 rounded-2xl shadow-2xl border border-gray-700">
              {/* Header */}
              <div className="flex justify-between items-center mb-4">
                <h1 className="text-white text-xl font-bold">Scientific Calculator</h1>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="text-gray-400 hover:text-white transition-colors p-2"
                    title="Toggle History"
                  >
                    <HistoryIcon size={20} />
                  </button>
                </div>
              </div>

              {/* Display */}
              <Display
                expression={state.expression}
                result={state.display}
                angleMode={state.angleMode}
                memory={state.memory}
                variables={state.variables}
              />

              {/* Button Grid */}
              <div className="grid grid-cols-5 gap-2">
                {/* Row 1 - Memory and Special Functions */}
                <Button label="MC" onClick={memoryClear} type="memory" />
                <Button label="MR" onClick={memoryRecall} type="memory" />
                <Button label="M+" onClick={memoryAdd} type="memory" />
                <Button label="MS" onClick={memoryStore} type="memory" />
                <Button label={state.angleMode} onClick={toggleAngleMode} type="special" />

                {/* Row 2 - Functions */}
                <Button label="sin" onClick={() => handleFunction('sin(')} type="function" />
                <Button label="cos" onClick={() => handleFunction('cos(')} type="function" />
                <Button label="tan" onClick={() => handleFunction('tan(')} type="function" />
                <Button label="log" onClick={() => handleFunction('log(')} type="function" />
                <Button label="ln" onClick={() => handleFunction('ln(')} type="function" />

                {/* Row 3 - More Functions */}
                <Button label="√" onClick={() => handleFunction('sqrt(')} type="function" />
                <Button label="x²" onClick={() => handleOperator('^2')} type="function" />
                <Button label="xʸ" onClick={() => handleFunction('^')} type="function" />
                <Button label="!" onClick={() => handleFunction('!')} type="function" />
                <Button label="π" onClick={() => handleFunction('π')} type="function" />

                {/* Row 4 - Numbers and Operations */}
                <Button label="C" onClick={clearAll} type="special" />
                <Button label="CE" onClick={clearEntry} type="special" />
                <Button label="⌫" onClick={backspace} type="special" />
                <Button label="(" onClick={() => handleOperator('(')} type="operator" />
                <Button label=")" onClick={() => handleOperator(')')} type="operator" />

                {/* Row 5 */}
                <Button label="7" onClick={() => handleNumber('7')} type="number" />
                <Button label="8" onClick={() => handleNumber('8')} type="number" />
                <Button label="9" onClick={() => handleNumber('9')} type="number" />
                <Button label="÷" onClick={() => handleOperator('/')} type="operator" />
                <Button label="abs" onClick={() => handleFunction('abs(')} type="function" />

                {/* Row 6 */}
                <Button label="4" onClick={() => handleNumber('4')} type="number" />
                <Button label="5" onClick={() => handleNumber('5')} type="number" />
                <Button label="6" onClick={() => handleNumber('6')} type="number" />
                <Button label="×" onClick={() => handleOperator('*')} type="operator" />
                <Button label="e" onClick={() => handleFunction('e')} type="function" />

                {/* Row 7 */}
                <Button label="1" onClick={() => handleNumber('1')} type="number" />
                <Button label="2" onClick={() => handleNumber('2')} type="number" />
                <Button label="3" onClick={() => handleNumber('3')} type="number" />
                <Button label="-" onClick={() => handleOperator('-')} type="operator" />
                <Button label="A" onClick={() => storeVariable('A')} type="memory" />

                {/* Row 8 */}
                <Button label="0" onClick={() => handleNumber('0')} type="number" size="wide" />
                <Button label="." onClick={() => handleNumber('.')} type="number" />
                <Button label="+" onClick={() => handleOperator('+')} type="operator" />
                <Button label="B" onClick={() => storeVariable('B')} type="memory" />

                {/* Row 9 */}
                <Button label="=" onClick={calculate} type="operator" size="wide" className="!col-span-3" />
                <Button label="C" onClick={() => storeVariable('C')} type="memory" />
              </div>
            </div>
          </div>

          {/* History Panel */}
          {showHistory && (
            <div className="flex-1 max-w-md mx-auto lg:mx-0">
              <History
                history={state.history}
                onClearHistory={clearHistory}
                onUseHistoryEntry={useHistoryEntry}
                isOpen={showHistory}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Calculator;