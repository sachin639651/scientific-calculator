import React from 'react';
import { ButtonType } from '../types/calculator';

interface ButtonProps {
  label: string;
  onClick: () => void;
  type: ButtonType;
  className?: string;
  disabled?: boolean;
  size?: 'normal' | 'wide' | 'tall';
}

const Button: React.FC<ButtonProps> = ({ 
  label, 
  onClick, 
  type, 
  className = '', 
  disabled = false,
  size = 'normal'
}) => {
  const baseClasses = 'h-12 rounded-lg font-semibold text-sm transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const typeClasses = {
    number: 'bg-gray-700 hover:bg-gray-600 text-white',
    operator: 'bg-orange-500 hover:bg-orange-400 text-white',
    function: 'bg-blue-600 hover:bg-blue-500 text-white',
    memory: 'bg-green-600 hover:bg-green-500 text-white',
    special: 'bg-purple-600 hover:bg-purple-500 text-white'
  };

  const sizeClasses = {
    normal: 'px-4',
    wide: 'px-6 col-span-2',
    tall: 'px-4 row-span-2'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${typeClasses[type]} ${sizeClasses[size]} ${className}`}
    >
      {label}
    </button>
  );
};

export default Button;