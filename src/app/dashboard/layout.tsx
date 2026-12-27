'use client';

import { AppSidebar } from '@/components/app-sidebar';
import { DemoNotice } from '@/components/demo-notice';
import { NavHeader } from '@/components/nav-header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { useDemoState } from '@/demo/store';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const signedOut = useDemoState()?.signedIn === false;

  useEffect(() => {
    if (signedOut) router.replace('/sign-in');
  }, [signedOut, router]);

  if (signedOut) return null;

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="overflow-y-hidden md:overflow-y-auto">
        <NavHeader />
        <div className="mt-16 flex flex-1 flex-col gap-4 pt-8">
          <DemoNotice className="mx-4 md:mx-8" showReset />
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
