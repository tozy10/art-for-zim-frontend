'use client';

import { useState, FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { UserRole } from '../../types';

interface AuthFormProps {
  mode: 'login' | 'register';
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const { login, register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('buyer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (mode === 'register' && password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        await login({ email, password });
      } else {
        await register({ name, email, password, role });
      }
      router.push('/account');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    'w-full border border-secondary/30 rounded-lg px-4 py-3 text-dark placeholder-dark/40 focus:outline-none focus:border-primary transition-colors';

  return (
    <div className="min-h-screen bg-light flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border border-secondary/20">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Image src="/artforzim-logo.jpg" alt="ArtForZim" width={70} height={70} className="rounded-full object-cover" />
          </div>
          <h1 className="text-2xl font-bold text-dark">
            {mode === 'login' ? 'Welcome Back' : 'Join ArtForZim'}
          </h1>
          <p className="text-dark/50 text-sm mt-1">
            {mode === 'login'
              ? 'Sign in to your account'
              : 'Create your account to buy or sell Zimbabwean art'}
          </p>
        </div>

        {/* Decorative divider */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-secondary/20" />
          <span className="text-secondary text-lg">✦</span>
          <div className="flex-1 h-px bg-secondary/20" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-sm font-medium text-dark mb-1.5">Full Name</label>
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-dark mb-1.5">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-dark mb-1.5">Password</label>
            <input
              type="password"
              placeholder={mode === 'register' ? 'At least 6 characters' : '••••••••'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={inputClass}
            />
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-sm font-medium text-dark mb-2">I want to:</label>
              <div className="grid grid-cols-2 gap-3">
                {(['buyer', 'seller'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={[
                      'py-3 rounded-lg border-2 font-semibold text-sm transition-all',
                      role === r
                        ? 'border-primary bg-primary text-light'
                        : 'border-secondary/30 text-dark hover:border-primary/50',
                    ].join(' ')}
                  >
                    {r === 'buyer' ? '🛒 Buy Art' : '🎨 Sell Art'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red/10 border border-red/20 rounded-lg px-4 py-3 text-red text-sm">
              {error}
            </div>
          )}

          <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full mt-2">
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </Button>
        </form>

        <p className="text-center mt-6 text-dark/60 text-sm">
          {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
          <Link
            href={mode === 'login' ? '/register' : '/login'}
            className="text-primary font-semibold hover:underline"
          >
            {mode === 'login' ? 'Register' : 'Login'}
          </Link>
        </p>
      </div>
    </div>
  );
}
