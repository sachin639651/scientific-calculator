export interface HistoryEntry {
  id: string;
  expression: string;
  result: string;
  timestamp: Date;
}

export interface CalculatorState {
  display: string;
  expression: string;
  memory: number;
  variables: { [key: string]: number };
  history: HistoryEntry[];
  isResultDisplayed: boolean;
  angleMode: 'DEG' | 'RAD';
}

export type ButtonType = 'number' | 'operator' | 'function' | 'memory' | 'special';