'use client';

import { useState, FormEvent, ChangeEvent } from 'react';
import { Product, ProductCategory } from '../../types';
import { Button } from '../ui/Button';

const CATEGORIES: ProductCategory[] = [
  'headbands', 'necklaces', 'pottery', 'carvings', 'textiles', 'baskets', 'masks', 'sculptures',
];

interface SellFormProps {
  initialData?: Partial<Product>;
  onSubmit: (formData: FormData) => Promise<void>;
  onCancel: () => void;
  mode?: 'create' | 'edit';
}

export function SellForm({ initialData, onSubmit, onCancel, mode = 'create' }: SellFormProps) {
  const [title, setTitle] = useState(initialData?.title ?? '');
  const [description, setDescription] = useState(initialData?.description ?? '');
  const [price, setPrice] = useState(String(initialData?.price ?? ''));
  const [category, setCategory] = useState<ProductCategory>(initialData?.category ?? 'headbands');
  const [stock, setStock] = useState(String(initialData?.stock ?? '1'));
  const [tags, setTags] = useState(initialData?.tags?.join(', ') ?? '');
  const [featured, setFeatured] = useState(initialData?.featured ?? false);
  const [images, setImages] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    setImages(files.slice(0, 5));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (!title.trim() || !description.trim() || !price || !stock) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('title', title.trim());
      fd.append('description', description.trim());
      fd.append('price', price);
      fd.append('category', category);
      fd.append('stock', stock);
      fd.append('featured', String(featured));
      tags.split(',').map((t) => t.trim()).filter(Boolean).forEach((t) => fd.append('tags', t));
      images.forEach((img) => fd.append('images', img));

      await onSubmit(fd);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save listing');
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    'w-full border border-secondary/30 rounded-lg px-4 py-2.5 text-dark focus:outline-none focus:border-primary transition-colors';

  return (
    <div className="bg-white rounded-xl border border-secondary/20 p-6 shadow-sm mb-8">
      <h2 className="text-xl font-bold text-dark mb-6">
        {mode === 'create' ? '+ New Listing' : 'Edit Listing'}
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Title */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-dark mb-1.5">Product Title *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Beaded Ndebele Headband"
            required
            className={inputClass}
          />
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-dark mb-1.5">Description *</label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the materials, craftsmanship, and cultural significance…"
            required
            className={`${inputClass} resize-none`}
          />
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-dark mb-1.5">Price (USD) *</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
            required
            className={inputClass}
          />
        </div>

        {/* Stock */}
        <div>
          <label className="block text-sm font-medium text-dark mb-1.5">Stock Quantity *</label>
          <input
            type="number"
            min="0"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="1"
            required
            className={inputClass}
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-dark mb-1.5">Category *</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ProductCategory)}
            className={inputClass}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="capitalize">{c.charAt(0).toUpperCase() + c.slice(1)}</option>
            ))}
          </select>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-dark mb-1.5">Tags (comma-separated)</label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="e.g. beads, traditional, handmade"
            className={inputClass}
          />
        </div>

        {/* Images */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-dark mb-1.5">
            Product Images (up to 5, max 5MB each)
          </label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
            className="w-full text-sm text-dark/70 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-primary file:text-light file:font-semibold file:cursor-pointer hover:file:bg-primary/90"
          />
          {images.length > 0 && (
            <p className="text-xs text-dark/50 mt-1">{images.length} file{images.length > 1 ? 's' : ''} selected</p>
          )}
        </div>

        {/* Featured toggle */}
        <div className="md:col-span-2 flex items-center gap-3">
          <input
            type="checkbox"
            id="featured"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
            className="accent-primary w-4 h-4"
          />
          <label htmlFor="featured" className="text-sm text-dark cursor-pointer">
            Feature this product on the home page
          </label>
        </div>

        {error && (
          <div className="md:col-span-2 bg-red/10 border border-red/20 rounded-lg px-4 py-3 text-red text-sm">
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="md:col-span-2 flex gap-3 justify-end">
          <Button type="button" variant="ghost" onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={loading}>
            {mode === 'create' ? 'Create Listing' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </div>
  );
}
