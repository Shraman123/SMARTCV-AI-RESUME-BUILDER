
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input: React.FC<InputProps> = ({ label, name, className, ...props }) => {
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-sm font-medium text-slate-600 mb-1">
        {label}
      </label>
      <input
        id={name}
        name={name}
        className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
        {...props}
      />
    </div>
  );
};

export default Input;
