import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { setFilters } from '../store/charactersSlice';

export default function SearchBar() {
  const dispatch = useAppDispatch();
  const currentName = useAppSelector((state) => state.characters.filters.name);
  const [searchTerm, setSearchTerm] = useState(currentName);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (searchTerm !== currentName) {
        dispatch(setFilters({ name: searchTerm }));
      }
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchTerm, currentName, dispatch]);

  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search characters..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full px-4 py-3 pl-10 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
      />
      <svg
        className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    </div>
  );
}
