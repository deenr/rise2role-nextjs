export default function CookiesPage() {
  return (
    <div className="mx-auto min-h-svh max-w-3xl px-4 pb-24 pt-32 sm:px-6">
      <h1 className="text-3xl font-bold">Cookies</h1>
      <div className="mt-6 flex flex-col gap-4">
        <p className="text-base text-muted-foreground">This demo sets no cookies.</p>
        <p className="text-base text-muted-foreground">It uses your browser&apos;s local storage to keep the example board and the changes you make to it. &quot;Reset demo&quot; in the dashboard, or clearing your browser data, removes those changes.</p>
      </div>
    </div>
  );
}
