import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-950">
      <h1 className="text-5xl font-bold text-white">
        SentinelFlow AI
      </h1>

      <p className="text-zinc-400">
        Enterprise AI Workforce Platform
      </p>

      <Button>Get Started</Button>
    </main>
  );
}