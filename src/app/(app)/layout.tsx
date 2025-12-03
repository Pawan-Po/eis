import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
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

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const logo = PlaceHolderImages.find(p => p.id === 'bhutan-logo');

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
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard" tooltip="Dashboard">
                <LayoutDashboard />
                Dashboard
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/data-entry" tooltip="Data Entry">
                <FilePlus2 />
                Data Entry
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/data-quality" tooltip="Data Quality">
                <ShieldCheck />
                Data Quality
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton href="/reports" tooltip="Reports & Analytics">
                <BarChart3 />
                Reports & Analytics
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton href="/integration-status" tooltip="System Integrations">
                <Plug />
                System Integrations
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/master-data" tooltip="Master Data">
                <Database />
                Master Data
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/user-management" tooltip="User Management">
                <Users />
                User Management
              </SidebarMenuButton>
            </SidebarMenuItem>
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
