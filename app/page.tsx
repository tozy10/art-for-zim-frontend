import { HeroSlider } from './components/home/HeroSlider';
import { CategorySection } from './components/home/CategorySection';
import { FeaturedSection } from './components/home/FeaturedSection';
import { Product } from './types';

async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';
    const res = await fetch(`${apiUrl}/api/products/featured`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    return res.json() as Promise<Product[]>;
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <main>
      <HeroSlider />
      <CategorySection />
      <FeaturedSection products={featured} />

      {/* Artisan CTA Banner */}
      <section className="py-16 bg-accent">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-4xl block mb-4">🎨</span>
          <h2 className="text-3xl font-bold text-light mb-4">Are You a Zimbabwean Artisan?</h2>
          <p className="text-light/80 mb-8 max-w-xl mx-auto">
            Join thousands of craftspeople selling their art to a global audience. List your pieces and reach art lovers worldwide.
          </p>
          <a
            href="/register"
            className="inline-block bg-secondary hover:bg-secondary/90 text-dark px-8 py-3 rounded-lg text-lg font-bold transition-colors"
          >
            Start Selling Today
          </a>
        </div>
      </section>
    </main>
  );
}
