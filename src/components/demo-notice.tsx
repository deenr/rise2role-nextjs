'use client';

import { resetDemo } from '@/demo/store';
import { cn } from '@/lib/utils';
import { Info } from 'lucide-react';
import { toast } from 'sonner';

export function DemoNotice({ className, showReset = false }: { className?: string; showReset?: boolean }) {
  function handleReset() {
    resetDemo();
    toast.success('The demo is back to its example data');
  }

  return (
    <div role="note" className={cn('flex flex-row items-center gap-2 rounded-lg border bg-muted px-3 py-2 text-sm text-muted-foreground', className)}>
      <Info className="size-4 shrink-0" />
      <p>This is a demo with made-up data. Your changes are saved only in this browser.</p>
      {showReset && (
        <button type="button" onClick={handleReset} className="ml-auto shrink-0 font-medium text-foreground underline underline-offset-2 hover:text-primary">
          Reset demo
        </button>
      )}
    </div>
  );
}
