'use client';

import { ProductFilters as Filters, ProductCategory } from '../../types';

const CATEGORIES: Array<{ id: ProductCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All Categories' },
  { id: 'headbands', label: 'Headbands' },
  { id: 'necklaces', label: 'Necklaces' },
  { id: 'pottery', label: 'Pottery' },
  { id: 'carvings', label: 'Carvings' },
  { id: 'textiles', label: 'Textiles' },
  { id: 'baskets', label: 'Baskets' },
  { id: 'masks', label: 'Masks' },
  { id: 'sculptures', label: 'Sculptures' },
];

interface ProductFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

export function ProductFiltersPanel({ filters, onChange }: ProductFiltersProps) {
  function update<K extends keyof Filters>(key: K, value: Filters[K]) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <aside className="w-full md:w-64 flex-shrink-0">
      <div className="bg-white rounded-xl p-6 border border-secondary/20 space-y-6 sticky top-20">
        <h3 className="font-bold text-dark text-lg border-b border-secondary/20 pb-3">Filters</h3>

        {/* Category */}
        <div>
          <h4 className="font-semibold text-dark mb-3 text-sm uppercase tracking-wide">Category</h4>
          <div className="space-y-1.5">
            {CATEGORIES.map((cat) => (
              <label key={cat.id} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  value={cat.id}
                  checked={filters.category === cat.id}
                  onChange={() => update('category', cat.id)}
                  className="accent-primary"
                />
                <span className={`text-sm transition-colors ${filters.category === cat.id ? 'text-primary font-medium' : 'text-dark/70 group-hover:text-dark'}`}>
                  {cat.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price range */}
        <div>
          <h4 className="font-semibold text-dark mb-3 text-sm uppercase tracking-wide">Max Price</h4>
          <input
            type="range"
            min={0}
            max={500}
            step={10}
            value={filters.maxPrice}
            onChange={(e) => update('maxPrice', Number(e.target.value))}
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-xs text-dark/60 mt-1">
            <span>$0</span>
            <span className="text-primary font-semibold">${filters.maxPrice}</span>
            <span>$500+</span>
          </div>
        </div>

        {/* Sort */}
        <div>
          <h4 className="font-semibold text-dark mb-3 text-sm uppercase tracking-wide">Sort By</h4>
          <select
            value={filters.sortBy}
            onChange={(e) => update('sortBy', e.target.value as Filters['sortBy'])}
            className="w-full border border-secondary/30 rounded-lg p-2 text-dark text-sm focus:outline-none focus:border-primary"
          >
            <option value="newest">Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

        {/* Reset */}
        <button
          onClick={() => onChange({ category: 'all', minPrice: 0, maxPrice: 500, sortBy: 'newest', search: '' })}
          className="w-full text-sm text-dark/50 hover:text-primary transition-colors underline"
        >
          Reset Filters
        </button>
      </div>
    </aside>
  );
}
