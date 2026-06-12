'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { Badge } from '../ui/Badge';

export function Navbar() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-dark border-b border-secondary/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <Image
              src="/artforzim-logo.jpg"
              alt="ArtForZim"
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
            <span className="text-secondary font-bold text-lg hidden sm:block">ArtForZim</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6 text-light/80">
            <Link href="/shop" className="hover:text-secondary transition-colors">Shop</Link>
            {user?.role === 'seller' && (
              <Link href="/sell" className="hover:text-secondary transition-colors">My Listings</Link>
            )}
            {isAuthenticated && (
              <Link href="/account" className="hover:text-secondary transition-colors">Account</Link>
            )}
          </div>

          {/* Right: cart + auth */}
          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative text-light hover:text-secondary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {itemCount > 0 && <Badge count={itemCount} />}
            </Link>

            {!loading && (
              <>
                {isAuthenticated ? (
                  <button
                    onClick={logout}
                    className="hidden md:block text-secondary hover:text-secondary/80 text-sm font-semibold transition-colors"
                  >
                    Logout
                  </button>
                ) : (
                  <div className="hidden md:flex items-center gap-2">
                    <Link
                      href="/login"
                      className="text-light hover:text-secondary text-sm transition-colors"
                    >
                      Login
                    </Link>
                    <Link
                      href="/register"
                      className="bg-primary hover:bg-primary/90 text-light px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </>
            )}

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-light hover:text-secondary"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-dark border-t border-secondary/20 px-4 pb-4 flex flex-col gap-3">
          <Link href="/shop" className="text-light hover:text-secondary py-2 transition-colors" onClick={() => setMobileOpen(false)}>
            Shop
          </Link>
          {user?.role === 'seller' && (
            <Link href="/sell" className="text-light hover:text-secondary py-2 transition-colors" onClick={() => setMobileOpen(false)}>
              My Listings
            </Link>
          )}
          {isAuthenticated && (
            <Link href="/account" className="text-light hover:text-secondary py-2 transition-colors" onClick={() => setMobileOpen(false)}>
              Account
            </Link>
          )}
          {isAuthenticated ? (
            <button
              onClick={() => { void logout(); setMobileOpen(false); }}
              className="text-secondary text-left py-2"
            >
              Logout
            </button>
          ) : (
            <>
              <Link href="/login" className="text-light py-2" onClick={() => setMobileOpen(false)}>Login</Link>
              <Link href="/register" className="bg-primary text-light px-4 py-2 rounded-lg text-center font-semibold" onClick={() => setMobileOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
