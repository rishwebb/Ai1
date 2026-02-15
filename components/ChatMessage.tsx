
import React from 'react';
import { Message, Role } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.role === Role.MODEL;

  const formatText = (text: string) => {
    // Simple bold and list formatting
    return text.split('\n').map((line, i) => {
      let content = line;
      
      // Bold handling
      content = content.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
      
      // Bullet points
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        return (
          <li key={i} className="ml-4 list-disc mb-1" dangerouslySetInnerHTML={{ __html: content.substring(2) }} />
        );
      }
      
      return (
        <p key={i} className="mb-2 last:mb-0" dangerouslySetInnerHTML={{ __html: content }} />
      );
    });
  };

  return (
    <div className={`flex w-full ${isBot ? 'justify-start' : 'justify-end'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      <div className={`flex max-w-[85%] md:max-w-[70%] space-x-3 ${isBot ? '' : 'flex-row-reverse space-x-reverse'}`}>
        <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold ${isBot ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300'}`}>
          {isBot ? 'AI' : 'ME'}
        </div>
        
        <div className={`rounded-2xl px-5 py-3.5 shadow-sm ${
          isBot 
            ? 'bg-slate-800 text-slate-300 border border-slate-700/50' 
            : 'bg-indigo-600 text-white'
        }`}>
          <div className="text-sm leading-relaxed">
            {formatText(message.text)}
          </div>
          <div className={`mt-2 text-[10px] ${isBot ? 'text-slate-500' : 'text-indigo-200'} font-medium`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
