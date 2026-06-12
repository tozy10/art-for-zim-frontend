import Link from 'next/link';
import { Product } from '../../types';
import { ProductCard } from '../products/ProductCard';

interface FeaturedSectionProps {
  products: Product[];
}

export function FeaturedSection({ products }: FeaturedSectionProps) {
  if (products.length === 0) return null;

  return (
    <section className="py-16" style={{ backgroundColor: 'color-mix(in srgb, var(--brand-secondary) 8%, white)' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-2">Featured Pieces</h2>
            <p className="text-dark/60">Handpicked masterworks from Zimbabwe&apos;s finest artisans</p>
          </div>
          <Link
            href="/shop"
            className="hidden sm:block text-primary hover:text-primary/80 font-semibold transition-colors"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link href="/shop" className="text-primary hover:text-primary/80 font-semibold">
            View All Products →
          </Link>
        </div>
      </div>
    </section>
  );
}
