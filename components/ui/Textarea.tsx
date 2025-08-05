
import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  helpText?: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, name, helpText, className, ...props }) => {
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-sm font-medium text-slate-600 mb-1">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
        {...props}
      />
      {helpText && <p className="mt-1 text-xs text-slate-500">{helpText}</p>}
    </div>
  );
};

export default Textarea;
