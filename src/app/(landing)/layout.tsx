'use client';

import { DemoNotice } from '@/components/demo-notice';
import { Footer } from './footer';
import { Header } from './header';

export default function LandingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <main>
      <Header />
      {children}
      <DemoNotice className="mx-auto mb-12 w-fit max-w-[calc(100%-2rem)]" />
      <Footer />
    </main>
  );
}
