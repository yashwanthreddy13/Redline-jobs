import React from 'react';
import { Search, MapPin, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '../ui/Button';

interface SearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
  location: string;
  onLocationChange: (loc: string) => void;
  onSearch: () => void;
  onToggleMobileFilters?: () => void;
  activeFilterCount?: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  query,
  onQueryChange,
  location,
  onLocationChange,
  onSearch,
  onToggleMobileFilters,
  activeFilterCount = 0,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#121212] border border-[#292929] rounded-2xl p-2 sm:p-2.5 flex flex-col md:flex-row gap-2 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
    >
      {/* Title / Keywords Search Input */}
      <div className="flex-1 flex items-center bg-[#080808] border border-[#292929] focus-within:border-[#B5121B] rounded-xl px-3.5 py-2.5 transition-colors">
        <Search className="w-4 h-4 text-[#929292] mr-3 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Job title, skill (Python, React, FastAPI...), or company"
          className="w-full bg-transparent border-none text-sm text-[#F5F5F5] placeholder-[#929292]/60 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            className="text-[#929292] hover:text-white p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Location Search Input */}
      <div className="flex-1 flex items-center bg-[#080808] border border-[#292929] focus-within:border-[#B5121B] rounded-xl px-3.5 py-2.5 transition-colors">
        <MapPin className="w-4 h-4 text-[#B5121B] mr-3 shrink-0" />
        <input
          type="text"
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          placeholder="City, State, or 'Remote'"
          className="w-full bg-transparent border-none text-sm text-[#F5F5F5] placeholder-[#929292]/60 focus:outline-none"
        />
        {location && (
          <button
            type="button"
            onClick={() => onLocationChange('')}
            className="text-[#929292] hover:text-white p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        {onToggleMobileFilters && (
          <button
            type="button"
            onClick={onToggleMobileFilters}
            className="lg:hidden relative p-3 rounded-xl bg-[#181818] border border-[#292929] text-[#929292] hover:text-[#F5F5F5] transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#B5121B] text-[10px] font-bold text-white flex items-center justify-center font-mono">
                {activeFilterCount}
              </span>
            )}
          </button>
        )}

        <Button type="submit" variant="primary" size="md" className="w-full md:w-auto px-6">
          Search Jobs
        </Button>
      </div>
    </form>
  );
};
