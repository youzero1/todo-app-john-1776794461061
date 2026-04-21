'use client';

import { useState } from 'react';

interface AddTodoProps {
  onAdd: (text: string) => void;
}

export default function AddTodo({ onAdd }: AddTodoProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="p-5 border-b border-gray-100">
      <div className="flex items-center gap-3 bg-gray-50 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-violet-400 focus-within:bg-white transition-all duration-200">
        <button
          type="submit"
          className="flex-shrink-0 w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-violet-400 transition-colors duration-200 focus:outline-none"
          aria-label="Add todo"
        >
          <svg className="w-3 h-3 text-violet-400 opacity-0 group-hover:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
          </svg>
        </button>
        <input
          type="text"
          value={value}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 bg-transparent text-gray-700 placeholder-gray-400 outline-none text-sm font-medium"
        />
        {value.trim() && (
          <button
            type="submit"
            className="flex-shrink-0 px-3 py-1 bg-violet-500 hover:bg-violet-600 text-white text-xs font-semibold rounded-lg transition-colors duration-200"
          >
            Add
          </button>
        )}
      </div>
    </form>
  );
}
