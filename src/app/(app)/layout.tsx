'use client';

import { BarChart, Wallet } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const navLinks = [
    { href: '/expenses', label: 'Harajatlar', icon: Wallet },
    { href: '/stats', label: 'Statistika', icon: BarChart },
  ];

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 md:px-6">
        <nav className="flex items-center gap-6 text-lg font-medium md:gap-5 md:text-sm lg:gap-6">
          <Link
            href="/expenses"
            className="flex items-center gap-2 text-lg font-semibold md:text-base"
          >
            <Wallet className="h-6 w-6" />
            <span className="">Xarajatlar</span>
          </Link>
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-2 transition-colors hover:text-foreground',
                pathname === href
                  ? 'text-foreground'
                  : 'text-muted-foreground'
              )}
            >
               <Icon className="h-5 w-5" />
              {label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        {children}
      </main>
    </div>
  );
}
