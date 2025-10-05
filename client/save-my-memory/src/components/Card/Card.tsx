import React from 'react'
import { AiFillDelete } from "react-icons/ai";

interface Memory {
  id: string;
  title: string;
  description: string;
  userId: string;
  tags: string[];
  emotion: 'happy' | 'sad' | 'excited' | 'peaceful' | 'nostalgic';
}

const message: Memory = {
  id: "hjhj",
  title: "First Memory",
  description: "This is a wonderful memory from my childhood when I visited the beach for the first time and saw the ocean waves crashing against the shore.",
  userId: "user1",
  tags: ["childhood", "beach"],
  emotion: "happy"
}

export function Card() {
  const truncateText = (text: string, maxLength: number): string => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  }

  const emotionGradients: Record<Memory['emotion'], string> = {
    happy: 'bg-gradient-to-br from-yellow-200 via-orange-200 to-pink-200',
    sad: 'bg-gradient-to-br from-blue-200 via-indigo-200 to-purple-200',
    excited: 'bg-gradient-to-br from-red-200 via-pink-200 to-purple-200',
    peaceful: 'bg-gradient-to-br from-green-200 via-teal-200 to-blue-200',
    nostalgic: 'bg-gradient-to-br from-amber-200 via-orange-200 to-rose-200'
  }

  const emotionGradient = emotionGradients[message.emotion] || emotionGradients.peaceful

  const handleDelete = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    console.log('Delete memory:', message.id);
  }

  return (
      <div className="w-64 h-64 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer relative group">
        <button
          onClick={handleDelete}
          className="absolute top-2 right-2 z-10 p-1.5 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
          aria-label="Delete memory"
        >
            <AiFillDelete className="w-4 h-4 text-red-500"/>

        </button>
        
        <div className={`w-full h-20 ${emotionGradient}`}></div>
        
        <div className="p-4 flex flex-col justify-between h-44">
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-2 line-clamp-2">
              {message.title}
            </h3>
            
            <p className="text-xs text-gray-600 line-clamp-3 mb-3">
              {truncateText(message.description, 80)}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-1.5">
            {message.tags.map((tag, index) => (
              <span 
                key={index}
                className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
  
  )
}