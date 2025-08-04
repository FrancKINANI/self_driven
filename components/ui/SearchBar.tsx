'use client';

import { useState, useEffect, useRef } from 'react';
import { SearchResult } from '@/lib/types';
import Link from 'next/link';

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  onResultClick?: () => void;
}

export default function SearchBar({ 
  placeholder = "Search blogs, projects...", 
  className = "",
  onResultClick 
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (query.length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      await performSearch(query);
    }, 300);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [query]);

  const performSearch = async (searchQuery: string) => {
    setIsLoading(true);
    setError(null);

    try {
      // For static export, we'll implement a simple client-side search
      // In production, you'd use a proper search service
      setError('Search functionality coming soon!');
      setResults([]);
      setIsOpen(true);
    } catch (err) {
      setError('Search failed. Please try again.');
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleResultClick = () => {
    setIsOpen(false);
    setQuery('');
    onResultClick?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'blog':
        return '📝';
      case 'project':
        return '🚀';
      default:
        return '📄';
    }
  };

  const getResultUrl = (result: SearchResult) => {
    switch (result.type) {
      case 'blog':
        return `/blog/${result.item.slug}`;
      case 'project':
        return `/projects/${result.item.slug}`;
      default:
        return '#';
    }
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full px-4 py-3 pl-12 bg-gray-800/80 border border-gray-700 rounded-lg 
                   text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 
                   focus:ring-2 focus:ring-orange-500/20 transition-all duration-200"
        />
        
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          ) : (
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          )}
        </div>

        {query && (
          <button
            onClick={() => {
              setQuery('');
              setIsOpen(false);
            }}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Search Results Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl z-50 max-h-96 overflow-y-auto">
          {error ? (
            <div className="p-4 text-red-400 text-center">
              {error}
            </div>
          ) : results.length > 0 ? (
            <>
              <div className="p-3 border-b border-gray-700 text-sm text-gray-400">
                Found {results.length} result{results.length !== 1 ? 's' : ''}
              </div>
              {results.map((result, index) => (
                <Link
                  key={`${result.type}-${result.item.id}`}
                  href={getResultUrl(result)}
                  onClick={handleResultClick}
                  className="block p-4 hover:bg-gray-700/50 transition-colors border-b border-gray-700/50 last:border-b-0"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-lg mt-1">{getResultIcon(result.type)}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-white truncate">{result.item.title}</h4>
                        <span className="px-2 py-1 bg-orange-500/20 text-orange-400 text-xs rounded">
                          {result.type}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 line-clamp-2">
                        {result.item.description}
                      </p>
                      {result.item.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {result.item.tags.slice(0, 3).map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className="px-1.5 py-0.5 bg-gray-700 text-gray-300 text-xs rounded"
                            >
                              {tag}
                            </span>
                          ))}
                          {result.item.tags.length > 3 && (
                            <span className="text-xs text-gray-500">
                              +{result.item.tags.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </>
          ) : query.length >= 2 && !isLoading ? (
            <div className="p-4 text-gray-400 text-center">
              No results found for "{query}"
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
