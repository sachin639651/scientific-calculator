import React from 'react';
import { HistoryEntry } from '../types/calculator';
import { Trash2, RotateCcw } from 'lucide-react';

interface HistoryProps {
  history: HistoryEntry[];
  onClearHistory: () => void;
  onUseHistoryEntry: (entry: HistoryEntry) => void;
  isOpen: boolean;
}

const History: React.FC<HistoryProps> = ({ 
  history, 
  onClearHistory, 
  onUseHistoryEntry,
  isOpen 
}) => {
  if (!isOpen) return null;

  return (
    <div className="bg-gray-800 border border-gray-600 rounded-lg p-4 max-h-80 overflow-y-auto">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-white font-semibold">History</h3>
        <button
          onClick={onClearHistory}
          className="text-red-400 hover:text-red-300 transition-colors"
          title="Clear History"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {history.length === 0 ? (
        <p className="text-gray-400 text-sm text-center">No calculations yet</p>
      ) : (
        <div className="space-y-2">
          {history.slice().reverse().map((entry) => (
            <div
              key={entry.id}
              onClick={() => onUseHistoryEntry(entry)}
              className="bg-gray-700 hover:bg-gray-600 p-3 rounded cursor-pointer transition-colors group"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                  <div className="text-gray-300 text-sm truncate">
                    {entry.expression}
                  </div>
                  <div className="text-white font-mono text-lg">
                    = {entry.result}
                  </div>
                  <div className="text-gray-500 text-xs mt-1">
                    {entry.timestamp.toLocaleTimeString()}
                  </div>
                </div>
                <RotateCcw 
                  size={14} 
                  className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity ml-2 flex-shrink-0" 
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;