'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProductFiltersPanel } from '../components/products/ProductFilters';
import { ProductGrid } from '../components/products/ProductGrid';
import { Product, ProductFilters, ProductCategory } from '../types';
import { productApi } from '../lib/productApi';

const DEFAULT_FILTERS: ProductFilters = {
  category: 'all',
  minPrice: 0,
  maxPrice: 500,
  sortBy: 'newest',
  search: '',
};

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') as ProductCategory | null;

  const [filters, setFilters] = useState<ProductFilters>({
    ...DEFAULT_FILTERS,
    category: initialCategory ?? 'all',
  });
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    productApi
      .getAll({
        category: filters.category !== 'all' ? filters.category : undefined,
        maxPrice: filters.maxPrice < 500 ? filters.maxPrice : undefined,
        sortBy: filters.sortBy,
        search: filters.search || undefined,
        limit: 24,
      })
      .then((res) => {
        setProducts(res.data);
        setTotal(res.total);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-dark mb-2">Shop All Art</h1>
        <p className="text-dark/60">Authentic Zimbabwean craftsmanship, delivered worldwide</p>
      </div>

      {/* Search bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search artworks, styles, materials…"
          value={filters.search}
          onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
          className="w-full md:max-w-md border border-secondary/30 rounded-lg px-4 py-3 text-dark focus:outline-none focus:border-primary"
        />
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <ProductFiltersPanel filters={filters} onChange={setFilters} />
        <ProductGrid products={products} total={total} loading={loading} />
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8 text-dark/60">Loading shop…</div>}>
      <ShopContent />
    </Suspense>
  );
}
