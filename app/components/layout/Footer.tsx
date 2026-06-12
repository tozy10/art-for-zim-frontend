import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="bg-dark text-light mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image src="/artforzim-logo.jpg" alt="ArtForZim" width={40} height={40} className="rounded-full object-cover" />
            <span className="text-secondary font-bold text-xl">ArtForZim</span>
          </div>
          <p className="text-light/60 text-sm leading-relaxed">
            Connecting Zimbabwe&apos;s finest artisans with art lovers worldwide. Every piece tells a story rooted in centuries of tradition.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-secondary font-semibold mb-4">Explore</h3>
          <nav className="flex flex-col gap-2 text-sm text-light/70">
            <Link href="/shop" className="hover:text-secondary transition-colors">Shop All Art</Link>
            <Link href="/shop?category=headbands" className="hover:text-secondary transition-colors">Headbands</Link>
            <Link href="/shop?category=necklaces" className="hover:text-secondary transition-colors">Necklaces</Link>
            <Link href="/shop?category=carvings" className="hover:text-secondary transition-colors">Carvings</Link>
            <Link href="/shop?category=pottery" className="hover:text-secondary transition-colors">Pottery</Link>
          </nav>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-secondary font-semibold mb-4">Connect</h3>
          <div className="flex flex-col gap-2 text-sm text-light/70">
            <p>Harare, Zimbabwe</p>
            <a href="mailto:hello@artforzim.co.zw" className="hover:text-secondary transition-colors">
              hello@artforzim.co.zw
            </a>
            <div className="flex gap-3 mt-2">
              <Link href="/register" className="bg-primary hover:bg-primary/90 text-light px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                Start Selling
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-secondary/20 text-center py-4 text-sm text-light/40">
        © {new Date().getFullYear()} ArtForZim. Celebrating Zimbabwean Craftsmanship.
      </div>
    </footer>
  );
}
