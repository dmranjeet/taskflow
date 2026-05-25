import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const ctaHref = user ? "/dashboard" : "/signup";

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 font-[family-name:var(--font-geist-sans)]">
      <div className="flex max-w-md flex-col items-center gap-6 text-center">
        <h1 className="text-5xl font-bold tracking-tight">TaskFlow</h1>
        <p className="text-lg text-muted-foreground">
          Your simple, beautiful task manager
        </p>
        <Button size="sm" className="mt-2" asChild>
          <Link href={ctaHref}>Get started</Link>
        </Button>
      </div>
    </main>
  );
}
