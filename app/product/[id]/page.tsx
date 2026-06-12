'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '../../types';
import { productApi } from '../../lib/productApi';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

function getImageUrl(path: string): string {
  if (!path || path.startsWith('http') || path.startsWith('/slide')) return path || '/slide1.jpg';
  return `${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000'}${path}`;
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    productApi
      .getById(id)
      .then(setProduct)
      .catch(() => router.replace('/shop'))
      .finally(() => setLoading(false));
  }, [id, router]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-square rounded-2xl bg-light" />
          <div className="space-y-4">
            <div className="h-6 bg-light rounded w-1/4" />
            <div className="h-10 bg-light rounded w-3/4" />
            <div className="h-8 bg-light rounded w-1/4" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const imageUrl = getImageUrl(product.images[0]);

  function handleAddToCart() {
    if (!product) return;
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-dark/50 mb-6">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-primary">Shop</Link>
        <span>/</span>
        <Link href={`/shop?category=${product.category}`} className="hover:text-primary capitalize">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-dark truncate max-w-[200px]">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image */}
        <div>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-light border border-secondary/20">
            <Image src={imageUrl} fill alt={product.title} className="object-cover" priority />
          </div>
        </div>

        {/* Details */}
        <div className="space-y-5">
          <Badge variant="secondary">{product.category}</Badge>

          <h1 className="text-3xl font-bold text-dark">{product.title}</h1>

          {product.reviewCount > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex text-secondary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={i < Math.round(product.rating) ? 'text-secondary' : 'text-dark/20'}>★</span>
                ))}
              </div>
              <span className="text-dark text-sm font-medium">{product.rating.toFixed(1)}</span>
              <span className="text-dark/50 text-sm">({product.reviewCount} reviews)</span>
            </div>
          )}

          <p className="text-4xl font-bold text-primary">${product.price}</p>

          <p className="text-dark/70 leading-relaxed">{product.description}</p>

          {/* Seller */}
          <div className="bg-secondary/10 rounded-xl p-4 border border-secondary/20">
            <p className="text-xs text-dark/50 uppercase tracking-wide mb-1">Sold by</p>
            <p className="font-semibold text-dark">{product.seller.name}</p>
            {product.seller.location && (
              <p className="text-sm text-dark/60">📍 {product.seller.location}</p>
            )}
          </div>

          {/* Stock status */}
          {product.stock === 0 ? (
            <Badge variant="error" className="text-sm px-3 py-1">Out of Stock</Badge>
          ) : product.stock <= 5 ? (
            <Badge variant="warning" className="text-sm px-3 py-1">Only {product.stock} remaining</Badge>
          ) : (
            <Badge variant="accent" className="text-sm px-3 py-1">In Stock ({product.stock} available)</Badge>
          )}

          {/* Quantity + Add to cart */}
          {product.stock > 0 && (
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-secondary/30 rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 py-2.5 text-dark hover:bg-light transition-colors font-bold text-lg"
                >
                  −
                </button>
                <span className="px-5 py-2.5 font-semibold text-dark border-x border-secondary/30">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="px-4 py-2.5 text-dark hover:bg-light transition-colors font-bold text-lg"
                >
                  +
                </button>
              </div>

              <Button
                variant={added ? 'secondary' : 'primary'}
                size="lg"
                onClick={handleAddToCart}
                className="flex-1"
              >
                {added ? '✓ Added to Cart' : 'Add to Cart'}
              </Button>
            </div>
          )}

          {!isAuthenticated && (
            <p className="text-sm text-dark/50">
              <Link href="/login" className="text-primary hover:underline">Login</Link> to save items to your wishlist
            </p>
          )}

          {/* Tags */}
          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {product.tags.map((tag) => (
                <Badge key={tag} variant="info">#{tag}</Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
