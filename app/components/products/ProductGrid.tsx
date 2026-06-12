import { Product } from '../../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  total?: number;
  loading?: boolean;
}

export function ProductGrid({ products, total, loading = false }: ProductGridProps) {
  if (loading) {
    return (
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-white rounded-xl border border-secondary/20 overflow-hidden animate-pulse">
            <div className="aspect-square bg-light" />
            <div className="p-4 space-y-2">
              <div className="h-3 bg-light rounded w-1/3" />
              <div className="h-4 bg-light rounded w-3/4" />
              <div className="h-6 bg-light rounded w-1/4 mt-3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-20 text-center">
        <span className="text-6xl mb-4">🎨</span>
        <h3 className="text-xl font-semibold text-dark mb-2">No products found</h3>
        <p className="text-dark/50">Try adjusting your filters or search terms</p>
      </div>
    );
  }

  return (
    <div className="flex-1">
      {total !== undefined && (
        <p className="text-dark/60 text-sm mb-4">{total} product{total !== 1 ? 's' : ''} found</p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
}
