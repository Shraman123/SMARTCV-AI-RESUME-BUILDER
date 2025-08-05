
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                S
            </div>
            <h1 className="text-2xl font-bold text-slate-800">SmartCV</h1>
        </div>
        <p className="text-sm text-slate-500 hidden md:block">Your AI-Powered Career Assistant</p>
      </div>
    </header>
  );
};

export default Header;
