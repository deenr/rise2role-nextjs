import { Rise2RoleLogo } from '@/components/rise2role-logo';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Signup() {
  return (
    <div className="grid min-h-svh w-full">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link href={'/'}>
            <Rise2RoleLogo className="h-6 min-h-6 w-[170px]" />
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="flex w-full max-w-xs flex-col gap-6 text-center">
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-bold">Sign-ups are closed</h1>
              <p className="text-balance text-sm text-muted-foreground">You can look around with the demo account.</p>
            </div>
            <div className="grid gap-3">
              <Button asChild>
                <Link href="/sign-in">Go to the demo login</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/">Back to home</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
