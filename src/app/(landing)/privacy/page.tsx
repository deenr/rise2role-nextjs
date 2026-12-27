export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto min-h-svh max-w-3xl px-4 pb-24 pt-32 sm:px-6">
      <h1 className="text-3xl font-bold">Privacy</h1>
      <div className="mt-6 flex flex-col gap-4">
        <p className="text-base text-muted-foreground">Rise2Role is a portfolio demo. It has no accounts, no sign-ups and no database.</p>
        <p className="text-base text-muted-foreground">Everything you type into the demo stays in your browser&apos;s local storage. It is not sent to us, and clearing your browser data removes it.</p>
        <p className="text-base text-muted-foreground">The site includes Vercel Web Analytics, which counts page views without cookies when the site is hosted on Vercel. The hosting provider may keep ordinary server logs, such as IP addresses.</p>
      </div>
    </div>
  );
}
