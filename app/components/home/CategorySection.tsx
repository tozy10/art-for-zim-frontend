import Link from 'next/link';
import Image from 'next/image';
import { ProductCategory } from '../../types';

interface Category {
  id: ProductCategory;
  label: string;
  icon: string;
  description: string;
  imageUrl: string;
}

const CATEGORIES: Category[] = [
  { id: 'headbands', label: 'Headbands', icon: '🎀', description: 'Traditional beaded headbands', imageUrl: '/slide1.jpg' },
  { id: 'necklaces', label: 'Necklaces', icon: '📿', description: 'Handcrafted beaded necklaces', imageUrl: '/slide2.jpg' },
  { id: 'pottery', label: 'Pottery', icon: '🏺', description: 'Hand-thrown clay vessels', imageUrl: '/slide3.png' },
  { id: 'carvings', label: 'Carvings', icon: '🪵', description: 'Shona stone and wood carvings', imageUrl: '/slide1.jpg' },
  { id: 'textiles', label: 'Textiles', icon: '🧵', description: 'Woven and printed fabrics', imageUrl: '/slide2.jpg' },
  { id: 'baskets', label: 'Baskets', icon: '🧺', description: 'Ilala palm woven baskets', imageUrl: '/slide3.png' },
  { id: 'masks', label: 'Masks', icon: '🎭', description: 'Ceremonial wooden masks', imageUrl: '/slide1.jpg' },
  { id: 'sculptures', label: 'Sculptures', icon: '🗿', description: 'Serpentine stone sculptures', imageUrl: '/slide2.jpg' },
];

export function CategorySection() {
  return (
    <section className="py-16 bg-light">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-3">Shop by Category</h2>
          <p className="text-dark/60 max-w-xl mx-auto">
            Explore authentic Zimbabwean craftsmanship across eight traditional art forms
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link key={cat.id} href={`/shop?category=${cat.id}`}>
              <div className="group relative overflow-hidden rounded-xl aspect-square bg-dark cursor-pointer shadow-sm hover:shadow-md transition-shadow">
                <Image
                  src={cat.imageUrl}
                  fill
                  alt={cat.label}
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-dark/45 group-hover:bg-dark/25 transition-colors" />
                {/* Decorative border pattern */}
                <div className="absolute inset-1 border border-secondary/20 rounded-lg pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-dark/90 to-transparent">
                  <span className="text-xl block mb-0.5">{cat.icon}</span>
                  <h3 className="text-light font-semibold text-sm">{cat.label}</h3>
                  <p className="text-light/60 text-xs hidden sm:block">{cat.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
