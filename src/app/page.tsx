import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 font-[family-name:var(--font-geist-sans)]">
      <div className="flex max-w-md flex-col items-center gap-6 text-center">
        <h1 className="text-5xl font-bold tracking-tight">TaskFlow</h1>
        <p className="text-lg text-muted-foreground">
          Your simple, beautiful task manager
        </p>
        <Button size="sm" className="mt-2">
          Get started
        </Button>
      </div>
    </main>
  );
}
