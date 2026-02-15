
import React from 'react';

interface QuickActionsProps {
  onAction: (text: string) => void;
}

const QuickActions: React.FC<QuickActionsProps> = ({ onAction }) => {
  const actions = [
    "What is the PTO policy?",
    "How does 401k matching work?",
    "What are the core hybrid work hours?",
    "IT support contact"
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((action, idx) => (
        <button
          key={idx}
          onClick={() => onAction(action)}
          className="px-4 py-2 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white text-xs font-medium rounded-full transition-all active:scale-95"
        >
          {action}
        </button>
      ))}
    </div>
  );
};

export default QuickActions;
