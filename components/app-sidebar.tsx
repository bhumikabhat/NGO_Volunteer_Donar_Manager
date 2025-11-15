'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, Heart, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AppSidebar() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Dashboard', icon: Home },
    { href: '/volunteers', label: 'Volunteers', icon: Users },
    { href: '/donors', label: 'Donors', icon: Heart },
    { href: '/reports', label: 'Reports', icon: BarChart3 },
  ];

  return (
    <aside className="w-64 border-r border-border bg-sidebar text-sidebar-foreground min-h-screen p-4 sticky top-0">
      <div className="mb-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold">
            NG
          </div>
          <span>NGO Manager</span>
        </Link>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'hover:bg-sidebar-accent text-sidebar-foreground'
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-8 border-t border-sidebar-border text-xs text-sidebar-foreground/60">
        <p>NGO Volunteer & Donor Manager</p>
        <p>Offline-first • India Edition</p>
      </div>
    </aside>
  );
}
