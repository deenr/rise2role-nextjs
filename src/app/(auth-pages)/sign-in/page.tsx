'use client';

import { FormMessage, Message } from '@/components/form-message';
import { Rise2RoleLogo } from '@/components/rise2role-logo';
import { SubmitButton } from '@/components/submit-button';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DEMO_EMAIL, DEMO_PASSWORD, signIn } from '@/demo/store';
import { Label } from '@radix-ui/react-label';
import { Lock, Mail } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Login() {
  const router = useRouter();
  const [message, setMessage] = useState<Message | null>(null);

  function handleSignIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (signIn(String(formData.get('email')), String(formData.get('password')))) {
      router.push('/dashboard/kanban');
    } else {
      setMessage({ error: `Only the demo account works here: ${DEMO_EMAIL} with password ${DEMO_PASSWORD}` });
    }
  }

  return (
    <div className="grid min-h-svh w-full lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link href={'/'}>
            <Rise2RoleLogo className="h-6 min-h-6 w-[170px]" />
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <form className="flex flex-col gap-6" onSubmit={handleSignIn}>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Try the demo</h1>
                <p className="text-balance text-sm text-muted-foreground">The demo account is already filled in. Your changes are saved only in this browser.</p>
              </div>
              <div className="grid gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="group relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-all group-focus-within:scale-110 group-focus-within:text-primary" />
                    <Input className="pl-9" id="email" name="email" defaultValue={DEMO_EMAIL} autoComplete="off" required />
                  </div>
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                  </div>
                  <div className="group relative">
                    <Lock className="absolute left-3 top-1/2 size-4 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-all group-focus-within:scale-110 group-focus-within:text-primary" />
                    <Input className="pl-9" id="password" type="password" name="password" defaultValue={DEMO_PASSWORD} autoComplete="off" required />
                  </div>
                  {message && <FormMessage message={message} />}
                </div>
                <SubmitButton className="w-full">Sign in with the demo account</SubmitButton>
              </div>
              <p className="text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{' '}
                <Link href={'/sign-up'}>
                  <Button variant="link" className="h-fit p-0 text-primary hover:text-primary/80">
                    Sign up
                  </Button>
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-muted p-6 md:p-10 lg:block">
        <Image
          className="my-auto ml-24 !h-fit rounded-l-xl border shadow-md outline outline-4 outline-primary/20"
          src={'/dashboard.webp'}
          alt="A screenshot of the kanban board visible in the Rise2Role dashboard"
          layout={'fill'}
          objectFit={'contain'}
        />
      </div>
    </div>
  );
}
