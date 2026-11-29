import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <Logo size={56} />

      {/* Big glowing 404 number */}
      <h1 className="neon-text text-7xl font-bold text-primary">404</h1>

      <h2 className="text-2xl font-bold">Page not found</h2>
      <p className="max-w-sm text-sm text-muted-foreground">
        The page you are looking for does not exist or may have been moved.
      </p>

      {/* asChild makes the Button render as a Link instead of a <button> */}
      <Button asChild size="lg" className="mt-2">
        <Link href="/dashboard">Back to Dashboard</Link>
      </Button>
    </main>
  );
}