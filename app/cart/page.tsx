'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderApi, cartItemsToOrderPayload } from '../lib/orderApi';
import { Button } from '../components/ui/Button';

function getImageUrl(path: string): string {
  if (!path || path.startsWith('http') || path.startsWith('/slide')) return path || '/slide1.jpg';
  return `${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000'}${path}`;
}

export default function CartPage() {
  const { items, total, itemCount, removeItem, updateQty, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [shippingAddress, setShippingAddress] = useState('');
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [error, setError] = useState('');

  async function handleCheckout() {
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }
    if (!shippingAddress.trim()) {
      setError('Please enter a shipping address');
      return;
    }
    setCheckoutLoading(true);
    setError('');
    try {
      await orderApi.create({
        items: cartItemsToOrderPayload(items),
        shippingAddress,
      });
      clearCart();
      setOrderSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Checkout failed');
    } finally {
      setCheckoutLoading(false);
    }
  }

  if (orderSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-7xl mb-6">🎉</div>
        <h1 className="text-3xl font-bold text-dark mb-4">Order Placed!</h1>
        <p className="text-dark/60 mb-8">
          Thank you for supporting Zimbabwean artisans. Your order is being processed.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/account">
            <Button variant="outline">View My Orders</Button>
          </Link>
          <Link href="/shop">
            <Button variant="primary">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-7xl mb-6">🛒</div>
        <h1 className="text-2xl font-bold text-dark mb-3">Your cart is empty</h1>
        <p className="text-dark/60 mb-8">Discover authentic Zimbabwean art and add pieces you love</p>
        <Link href="/shop">
          <Button variant="primary" size="lg">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-dark mb-8">
        Your Cart <span className="text-dark/40 font-normal text-xl">({itemCount} item{itemCount !== 1 ? 's' : ''})</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const imageUrl = getImageUrl(item.product.images[0]);
            return (
              <div
                key={item.product._id}
                className="bg-white rounded-xl border border-secondary/20 p-4 flex gap-4 shadow-sm"
              >
                <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-light">
                  <Image src={imageUrl} fill alt={item.product.title} className="object-cover" />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-dark truncate">{item.product.title}</h3>
                  <p className="text-xs text-secondary capitalize mt-0.5">{item.product.category}</p>
                  <p className="text-xs text-dark/50 mt-0.5">by {item.product.seller.name}</p>

                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center border border-secondary/30 rounded-lg overflow-hidden text-sm">
                      <button
                        onClick={() => updateQty(item.product._id, item.quantity - 1)}
                        className="px-3 py-1 text-dark hover:bg-light transition-colors"
                      >
                        −
                      </button>
                      <span className="px-3 py-1 font-medium border-x border-secondary/30">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.product._id, item.quantity + 1)}
                        className="px-3 py-1 text-dark hover:bg-light transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.product._id)}
                      className="text-xs text-red hover:text-red/70 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className="font-bold text-primary">${(item.product.price * item.quantity).toFixed(2)}</p>
                  <p className="text-xs text-dark/40 mt-0.5">${item.product.price} each</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order summary */}
        <div className="bg-white rounded-xl border border-secondary/20 p-6 h-fit shadow-sm space-y-4">
          <h2 className="font-bold text-dark text-xl border-b border-secondary/20 pb-3">Order Summary</h2>

          <div className="space-y-2 text-sm">
            {items.map((item) => (
              <div key={item.product._id} className="flex justify-between text-dark/70">
                <span className="truncate mr-2">{item.product.title} ×{item.quantity}</span>
                <span className="flex-shrink-0">${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between text-dark/60 text-sm pt-2 border-t border-secondary/10">
            <span>Shipping</span>
            <span className="text-accent font-medium">Free</span>
          </div>

          <div className="flex justify-between font-bold text-xl pt-2 border-t border-secondary/20">
            <span className="text-dark">Total</span>
            <span className="text-primary">${total.toFixed(2)}</span>
          </div>

          {/* Shipping address */}
          <div>
            <label className="block text-sm font-medium text-dark mb-1.5">Shipping Address</label>
            <textarea
              rows={3}
              placeholder="Enter your full shipping address…"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              className="w-full border border-secondary/30 rounded-lg p-3 text-sm text-dark focus:outline-none focus:border-primary resize-none"
            />
          </div>

          {error && <p className="text-red text-sm">{error}</p>}

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={handleCheckout}
            loading={checkoutLoading}
          >
            {isAuthenticated ? 'Place Order' : 'Login to Checkout'}
          </Button>

          <Link href="/shop" className="block text-center text-primary text-sm hover:underline">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
