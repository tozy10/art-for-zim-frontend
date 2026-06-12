'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { SellForm } from '../components/sell/SellForm';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Product } from '../types';
import { productApi } from '../lib/productApi';

function getImageUrl(path: string): string {
  if (!path || path.startsWith('http') || path.startsWith('/slide')) return path || '/slide1.jpg';
  return `${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000'}${path}`;
}

export default function SellPage() {
  const router = useRouter();
  const { user, isAuthenticated, loading } = useAuth();
  const [listings, setListings] = useState<Product[]>([]);
  const [listingsLoading, setListingsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!loading && !isAuthenticated) router.push('/login');
    if (!loading && user?.role !== 'seller') router.push('/account');
  }, [loading, isAuthenticated, user, router]);

  useEffect(() => {
    if (user?.role === 'seller') {
      productApi
        .getMyListings()
        .then(setListings)
        .catch(console.error)
        .finally(() => setListingsLoading(false));
    }
  }, [user]);

  async function handleCreate(fd: FormData) {
    const product = await productApi.create(fd);
    setListings((prev) => [product, ...prev]);
    setShowForm(false);
  }

  async function handleEdit(fd: FormData) {
    if (!editingProduct) return;
    const updated = await productApi.update(editingProduct._id, fd);
    setListings((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
    setEditingProduct(null);
    setShowForm(false);
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this listing?')) return;
    await productApi.delete(id);
    setListings((prev) => prev.filter((p) => p._id !== id));
  }

  function startEdit(product: Product) {
    setEditingProduct(product);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (loading || !user) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-dark">Seller Dashboard</h1>
          <p className="text-dark/60 mt-1">Manage your Zimbabwean art listings</p>
        </div>
        {!showForm && (
          <Button
            variant="primary"
            onClick={() => { setEditingProduct(null); setShowForm(true); }}
          >
            + New Listing
          </Button>
        )}
      </div>

      {showForm && (
        <SellForm
          mode={editingProduct ? 'edit' : 'create'}
          initialData={editingProduct ?? undefined}
          onSubmit={editingProduct ? handleEdit : handleCreate}
          onCancel={() => { setShowForm(false); setEditingProduct(null); }}
        />
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Listings', value: listings.length },
          { label: 'Active', value: listings.filter((p) => p.stock > 0).length },
          { label: 'Out of Stock', value: listings.filter((p) => p.stock === 0).length },
          { label: 'Featured', value: listings.filter((p) => p.featured).length },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-secondary/20 p-4 text-center shadow-sm">
            <p className="text-3xl font-bold text-primary">{stat.value}</p>
            <p className="text-sm text-dark/60 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Listings */}
      <div className="bg-white rounded-xl border border-secondary/20 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-secondary/20">
          <h2 className="font-semibold text-dark">Your Listings ({listings.length})</h2>
        </div>

        {listingsLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        ) : listings.length === 0 ? (
          <div className="text-center py-16">
            <span className="text-6xl block mb-4">🎨</span>
            <h3 className="text-xl font-semibold text-dark mb-2">No listings yet</h3>
            <p className="text-dark/60 mb-6">Create your first listing to start selling your art</p>
            <Button variant="primary" onClick={() => setShowForm(true)}>Create First Listing</Button>
          </div>
        ) : (
          <div className="divide-y divide-secondary/10">
            {listings.map((product) => {
              const imageUrl = getImageUrl(product.images[0]);
              return (
                <div key={product._id} className="flex items-center gap-4 p-4 hover:bg-light/50 transition-colors">
                  <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-light">
                    <Image src={imageUrl} fill alt={product.title} className="object-cover" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-dark truncate">{product.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-sm text-primary font-medium">${product.price}</span>
                      <span className="text-dark/40">·</span>
                      <span className="text-xs text-dark/60 capitalize">{product.category}</span>
                      <span className="text-dark/40">·</span>
                      <span className="text-xs text-dark/60">{product.stock} in stock</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {product.featured && <Badge variant="secondary">Featured</Badge>}
                    <Badge variant={product.stock > 0 ? 'accent' : 'error'}>
                      {product.stock > 0 ? 'Active' : 'Out of Stock'}
                    </Badge>
                    <Button variant="outline" size="sm" onClick={() => startEdit(product)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(product._id)}>Delete</Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-6 text-center">
        <Link href="/shop" className="text-primary hover:underline text-sm">
          View your listings in the shop →
        </Link>
      </div>
    </div>
  );
}
