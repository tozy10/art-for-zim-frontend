import Link from 'next/link';
import Image from 'next/image';
import { Product } from '../../types';
import { Badge } from '../ui/Badge';

interface ProductCardProps {
  product: Product;
}

function getImageUrl(path: string): string {
  if (!path || path.startsWith('http') || path.startsWith('/slide') || path.startsWith('/public')) {
    return path || '/slide1.jpg';
  }
  return `${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000'}${path}`;
}

export function ProductCard({ product }: ProductCardProps) {
  const imageUrl = getImageUrl(product.images[0]);

  return (
    <Link href={`/product/${product._id}`}>
      <article className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-secondary/20 h-full flex flex-col">
        <div className="relative aspect-square overflow-hidden bg-light flex-shrink-0">
          <Image
            src={imageUrl}
            fill
            alt={product.title}
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-dark/60 flex items-center justify-center">
              <Badge variant="error">Sold Out</Badge>
            </div>
          )}
          {product.stock > 0 && product.stock <= 3 && (
            <div className="absolute top-2 left-2">
              <Badge variant="warning">Only {product.stock} left</Badge>
            </div>
          )}
        </div>

        <div className="p-4 flex flex-col flex-1">
          <span className="text-xs text-secondary font-medium uppercase tracking-wide">
            {product.category}
          </span>
          <h3 className="font-semibold text-dark mt-1 line-clamp-2 group-hover:text-primary transition-colors text-sm">
            {product.title}
          </h3>

          {product.reviewCount > 0 && (
            <div className="flex items-center gap-1 mt-1.5">
              <span className="text-secondary text-sm">★</span>
              <span className="text-dark text-xs font-medium">{product.rating.toFixed(1)}</span>
              <span className="text-dark/50 text-xs">({product.reviewCount})</span>
            </div>
          )}

          <div className="flex items-center justify-between mt-auto pt-3">
            <span className="text-xl font-bold text-primary">${product.price}</span>
            <span className="text-xs text-dark/50 truncate max-w-[100px]">{product.seller.name}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
