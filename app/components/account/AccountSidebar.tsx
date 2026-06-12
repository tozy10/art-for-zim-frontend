'use client';

import { User } from '../../types';
import { Badge } from '../ui/Badge';

type Section = 'profile' | 'orders' | 'listings' | 'settings';

interface AccountSidebarProps {
  user: User;
  activeSection: Section;
  onSectionChange: (section: Section) => void;
}

interface NavItem {
  id: Section;
  label: string;
  icon: string;
  sellerOnly?: boolean;
  buyerOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'profile', label: 'My Profile', icon: '👤' },
  { id: 'orders', label: 'My Orders', icon: '📦', buyerOnly: true },
  { id: 'listings', label: 'My Listings', icon: '🏷️', sellerOnly: true },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
];

export function AccountSidebar({ user, activeSection, onSectionChange }: AccountSidebarProps) {
  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const visibleItems = NAV_ITEMS.filter((item) => {
    if (item.sellerOnly && user.role !== 'seller') return false;
    if (item.buyerOnly && user.role !== 'buyer') return false;
    return true;
  });

  return (
    <aside className="w-full md:w-64 flex-shrink-0">
      <div className="bg-white rounded-xl border border-secondary/20 overflow-hidden shadow-sm">
        {/* User header */}
        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-6 text-center border-b border-secondary/20">
          <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary/30 mx-auto mb-3 flex items-center justify-center text-2xl font-bold text-primary">
            {initials}
          </div>
          <p className="font-bold text-dark">{user.name}</p>
          <p className="text-dark/50 text-sm truncate">{user.email}</p>
          <div className="mt-2">
            <Badge variant={user.role === 'seller' ? 'accent' : 'secondary'}>
              {user.role === 'seller' ? '🎨 Artisan Seller' : '🛒 Art Buyer'}
            </Badge>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-2">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={[
                'w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors text-sm font-medium',
                activeSection === item.id
                  ? 'bg-primary text-light'
                  : 'text-dark hover:bg-light',
              ].join(' ')}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
