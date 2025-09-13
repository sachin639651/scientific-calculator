import React from 'react';

interface DisplayProps {
  expression: string;
  result: string;
  angleMode: 'DEG' | 'RAD';
  memory: number;
  variables: { [key: string]: number };
}

const Display: React.FC<DisplayProps> = ({ 
  expression, 
  result, 
  angleMode, 
  memory, 
  variables 
}) => {
  return (
    <div className="bg-gray-900 p-4 rounded-lg mb-4 border border-gray-600">
      {/* Status indicators */}
      <div className="flex justify-between items-center mb-2 text-xs text-gray-400">
        <div className="flex space-x-3">
          <span className={`px-2 py-1 rounded ${angleMode === 'DEG' ? 'bg-blue-600 text-white' : 'bg-gray-700'}`}>
            DEG
          </span>
          <span className={`px-2 py-1 rounded ${angleMode === 'RAD' ? 'bg-blue-600 text-white' : 'bg-gray-700'}`}>
            RAD
          </span>
          {memory !== 0 && (
            <span className="px-2 py-1 bg-green-600 text-white rounded">M</span>
          )}
        </div>
        <div className="flex space-x-2">
          {Object.entries(variables).map(([name, value]) => (
            <span key={name} className="px-2 py-1 bg-purple-600 text-white rounded text-xs">
              {name}={value}
            </span>
          ))}
        </div>
      </div>

      {/* Expression display */}
      <div className="text-gray-300 text-sm mb-1 min-h-[20px] overflow-x-auto">
        {expression || ' '}
      </div>

      {/* Result display */}
      <div className="text-white text-2xl font-mono text-right overflow-x-auto">
        {result || '0'}
      </div>
    </div>
  );
};

export default Display;