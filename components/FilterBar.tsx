'use client';

import { FilterType } from '@/app/page';

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export default function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: FilterBarProps) {
  const filters: { label: string; value: FilterType; count: number }[] = [
    { label: 'All', value: 'all', count: activeCount + completedCount },
    { label: 'Active', value: 'active', count: activeCount },
    { label: 'Completed', value: 'completed', count: completedCount },
  ];

  return (
    <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 bg-gray-50">
      <div className="flex items-center gap-1">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
              filter === f.value
                ? 'bg-violet-500 text-white shadow-sm'
                : 'text-gray-500 hover:bg-gray-200'
            }`}
          >
            {f.label}
            <span
              className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-xs ${
                filter === f.value ? 'bg-violet-400 text-white' : 'bg-gray-200 text-gray-600'
              }`}
            >
              {f.count}
            </span>
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-xs text-gray-400 hover:text-red-400 font-medium transition-colors duration-200"
        >
          Clear done
        </button>
      )}
    </div>
  );
}
