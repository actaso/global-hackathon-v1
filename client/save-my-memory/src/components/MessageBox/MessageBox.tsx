import React from 'react';
import aiDp from '../../assets/ai-dp.svg';

export function MessageBox({ message="", isUser = false }) {
    
  return (
    <div
      className={`flex items-start gap-2 p-2 ${
        isUser ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 bg-gray-200 flex items-center justify-center">
        <img src={aiDp} alt="Avatar" className="w-half h-half object-cover" />
      </div>

      <div
        className={`rounded-lg px-4 py-2 max-w-xs ${
          isUser ? 'bg-blue-500 text-white self-end' : 'bg-gray-300 text-black'
        }`}
      >
        <p className="text-sm font-medium">{message}</p>
      </div>
    </div>
  );
}
