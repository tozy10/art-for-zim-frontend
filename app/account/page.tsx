'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { AccountSidebar } from '../components/account/AccountSidebar';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Order, User } from '../types';
import { orderApi } from '../lib/orderApi';
import { userApi } from '../lib/userApi';

type Section = 'profile' | 'orders' | 'listings' | 'settings';

const STATUS_VARIANT: Record<string, 'accent' | 'info' | 'secondary' | 'warning' | 'error'> = {
  pending: 'warning',
  processing: 'info',
  shipped: 'secondary',
  delivered: 'accent',
  cancelled: 'error',
};

export default function AccountPage() {
  const router = useRouter();
  const { user, isAuthenticated, loading, updateProfile } = useAuth();
  const [section, setSection] = useState<Section>('profile');
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Profile edit state
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');

  useEffect(() => {
    if (!loading && !isAuthenticated) router.push('/login');
  }, [loading, isAuthenticated, router]);

  useEffect(() => {
    if (user) {
      setEditName(user.name);
      setEditBio(user.bio ?? '');
      setEditLocation(user.location ?? '');
    }
  }, [user]);

  useEffect(() => {
    if (section === 'orders' && user?.role === 'buyer') {
      setOrdersLoading(true);
      orderApi
        .getMyOrders()
        .then(setOrders)
        .catch(console.error)
        .finally(() => setOrdersLoading(false));
    }
  }, [section, user]);

  async function handleSaveProfile() {
    if (!user) return;
    setSaving(true);
    setSaveMsg('');
    try {
      const fd = new FormData();
      fd.append('name', editName);
      fd.append('bio', editBio);
      fd.append('location', editLocation);
      const updated = await userApi.updateProfile(fd);
      updateProfile(updated as Partial<User>);
      setSaveMsg('Profile saved!');
    } catch {
      setSaveMsg('Failed to save');
    } finally {
      setSaving(false);
    }
  }

  if (loading || !user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 flex justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-dark mb-8">My Account</h1>

      <div className="flex flex-col md:flex-row gap-8">
        <AccountSidebar user={user} activeSection={section} onSectionChange={setSection} />

        <div className="flex-1 min-w-0">
          {/* Profile Section */}
          {section === 'profile' && (
            <div className="bg-white rounded-xl border border-secondary/20 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-dark mb-6">My Profile</h2>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-medium text-dark mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full border border-secondary/30 rounded-lg px-4 py-2.5 text-dark focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-1.5">Email</label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full border border-secondary/20 rounded-lg px-4 py-2.5 text-dark/50 bg-light cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-1.5">Location</label>
                  <input
                    type="text"
                    value={editLocation}
                    onChange={(e) => setEditLocation(e.target.value)}
                    placeholder="e.g. Harare, Zimbabwe"
                    className="w-full border border-secondary/30 rounded-lg px-4 py-2.5 text-dark focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-1.5">Bio</label>
                  <textarea
                    rows={3}
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    placeholder="Tell us about yourself…"
                    className="w-full border border-secondary/30 rounded-lg px-4 py-2.5 text-dark focus:outline-none focus:border-primary resize-none"
                  />
                </div>
                {saveMsg && (
                  <p className={`text-sm ${saveMsg.includes('Failed') ? 'text-red' : 'text-accent'}`}>
                    {saveMsg}
                  </p>
                )}
                <Button variant="primary" loading={saving} onClick={handleSaveProfile}>
                  Save Changes
                </Button>
              </div>
            </div>
          )}

          {/* Orders Section (buyer only) */}
          {section === 'orders' && (
            <div className="bg-white rounded-xl border border-secondary/20 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-dark mb-6">My Orders</h2>
              {ordersLoading ? (
                <div className="flex justify-center py-12">
                  <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
                </div>
              ) : orders.length === 0 ? (
                <div className="text-center py-12">
                  <span className="text-5xl block mb-4">📦</span>
                  <p className="text-dark/60 mb-4">No orders yet</p>
                  <Link href="/shop"><Button variant="outline">Start Shopping</Button></Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order._id} className="border border-secondary/20 rounded-xl p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="text-xs text-dark/40">Order #{order._id.slice(-8).toUpperCase()}</p>
                          <p className="text-sm text-dark/60">{new Date(order.createdAt).toLocaleDateString()}</p>
                        </div>
                        <Badge variant={STATUS_VARIANT[order.status] ?? 'info'}>{order.status}</Badge>
                      </div>
                      <div className="space-y-1 mb-3">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-sm text-dark/70">
                            <span>{item.product?.title ?? 'Product'} ×{item.quantity}</span>
                            <span>${(item.priceAtPurchase * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between font-bold text-dark border-t border-secondary/10 pt-3">
                        <span>Total</span>
                        <span className="text-primary">${order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Listings Section (seller only) */}
          {section === 'listings' && (
            <div className="bg-white rounded-xl border border-secondary/20 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-dark mb-4">My Listings</h2>
              <p className="text-dark/60 mb-6">Manage your product listings from the Seller Dashboard.</p>
              <Link href="/sell"><Button variant="primary">Go to Seller Dashboard →</Button></Link>
            </div>
          )}

          {/* Settings Section */}
          {section === 'settings' && (
            <div className="bg-white rounded-xl border border-secondary/20 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-dark mb-6">Account Settings</h2>
              <div className="space-y-4">
                <div className="p-4 bg-light rounded-lg border border-secondary/20">
                  <p className="text-sm font-medium text-dark">Account Role</p>
                  <p className="text-dark/60 text-sm mt-1 capitalize">{user.role}</p>
                </div>
                <div className="p-4 bg-light rounded-lg border border-secondary/20">
                  <p className="text-sm font-medium text-dark">Member Since</p>
                  <p className="text-dark/60 text-sm mt-1">{new Date(user.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
