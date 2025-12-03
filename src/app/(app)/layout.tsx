'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Database,
  FilePlus2,
  Plug,
  BarChart3,
  Users,
  ShieldCheck,
  Leaf,
} from 'lucide-react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import { AppHeader } from '@/app/components/header';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/data-entry', icon: FilePlus2, label: 'Data Entry' },
  { href: '/data-quality', icon: ShieldCheck, label: 'Data Quality' },
  { href: '/reports', icon: BarChart3, label: 'Reports & Analytics' },
  { href: '/integration-status', icon: Plug, label: 'System Integrations' },
  { href: '/master-data', icon: Database, label: 'Master Data' },
  { href: '/user-management', icon: Users, label: 'User Management' },
];

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const logo = PlaceHolderImages.find(p => p.id === 'bhutan-logo');
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/dashboard" className="flex items-center gap-2">
            {logo && (
              <Image
                src={logo.imageUrl}
                width={32}
                height={32}
                alt="Logo"
                data-ai-hint={logo.imageHint}
                className="rounded-full"
              />
            )}
            <div className="flex flex-col">
              <span className="font-semibold text-lg text-sidebar-foreground">Bhutan EIS</span>
            </div>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <item.icon />
                    {item.label}
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-2 text-xs text-sidebar-foreground/70 p-2">
            <Leaf size={16} />
            <span>Sustainable Energy for All</span>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <AppHeader />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-background/90">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
