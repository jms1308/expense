'use client';

import { BarChart, Wallet, Github } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const navLinks = [
    { href: '/expenses', label: 'Harajatlar', icon: Wallet },
    { href: '/stats', label: 'Statistika', icon: BarChart },
  ];

  return (
    <TooltipProvider>
      <div className="flex min-h-screen w-full flex-col bg-gray-100/40 dark:bg-gray-800/40">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/95 px-6 backdrop-blur-sm dark:bg-gray-950/95">
          <Link
            href="/expenses"
            className="flex items-center gap-2 text-xl font-semibold text-gray-900 dark:text-gray-50"
          >
            <Wallet className="h-6 w-6 text-blue-500" />
            <span>Xarajatlar</span>
          </Link>
          <nav className="flex-1" />
          <div className="flex items-center gap-2">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <Tooltip key={href}>
                <TooltipTrigger asChild>
                  <Link
                    href={href}
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50',
                      pathname === href && 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-50'
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{label}</span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="bottom">{label}</TooltipContent>
              </Tooltip>
            ))}
             <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href="https://github.com/jms1308/expenses"
                    target="_blank"
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50'
                    )}
                  >
                    <Github className="h-5 w-5" />
                    <span className="sr-only">GitHub</span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="bottom">GitHub Repository</TooltipContent>
              </Tooltip>
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-8 md:gap-8">
          {children}
        </main>
      </div>
    </TooltipProvider>
  );
}
