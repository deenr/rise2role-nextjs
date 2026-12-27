'use client';

import { Card, CardContent } from '@/components/ui/card';
import { useDemoState } from '@/demo/store';
import { ShareForm } from './share-form';
import { ShareSectionSkeleton } from './share-section-skeleton';

export function ShareSection() {
  const demo = useDemoState();
  if (!demo) return <ShareSectionSkeleton />;

  return (
    <section className="mt-8 flex max-w-lg flex-col gap-6">
      <header>
        <h3 className="text-lg font-semibold text-foreground">Share settings</h3>
        <p className="text-base text-muted-foreground">Change here what you want and don't want to share.</p>
      </header>
      <Card>
        <CardContent className="pt-6">
          <ShareForm sharedBoard={demo.sharedBoard} />
        </CardContent>
      </Card>
    </section>
  );
}
