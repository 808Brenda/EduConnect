import React from 'react';
import { Filter, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { CourseFilter } from '../types';

interface Props {
  filters: CourseFilter;
  categories: { name: string; count: number }[];
  onFilterChange: (newFilters: Partial<CourseFilter>) => void;
  onReset: () => void;
  totalResults: number;
}

export const CourseFilters: React.FC<Props> = ({
  filters,
  categories,
  onFilterChange,
  onReset,
  totalResults,
}) => {
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced', 'All Levels'];

  return (
    <div id="course-filters-container" className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-4 mb-8">
      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => onFilterChange({ category: 'All' })}
          className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
            filters.category === 'All'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          All Categories
        </button>

        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => onFilterChange({ category: cat.name })}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
              filters.category === cat.name
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {cat.name}
            <span className={`px-1.5 py-0.2 text-[10px] rounded-full ${
              filters.category === cat.name ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-600'
            }`}>
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      {/* Filter Options Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100">
        <div className="flex flex-wrap items-center gap-3">
          {/* Level Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Level:</span>
            <select
              value={filters.level}
              onChange={(e) => onFilterChange({ level: e.target.value })}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-100 transition cursor-pointer"
            >
              {levels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Sort By:</span>
            <select
              value={filters.sortBy}
              onChange={(e) => onFilterChange({ sortBy: e.target.value as any })}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-100 transition cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {/* Active Filter Indicators & Reset */}
          {(filters.category !== 'All' || filters.level !== 'All' || filters.search) && (
            <button
              onClick={onReset}
              className="px-3 py-1.5 text-xs font-medium text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl transition flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          )}
        </div>

        {/* Results Counter */}
        <div className="text-xs font-medium text-slate-500">
          Showing <span className="font-bold text-slate-900">{totalResults}</span> course{totalResults === 1 ? '' : 's'}
        </div>
      </div>
    </div>
  );
};
