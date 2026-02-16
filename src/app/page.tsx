import { LoginButton } from "@/components/LoginButton";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background to-muted p-4 md:p-24 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-40 right-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-1/2 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="z-10 w-full max-w-md space-y-8 text-center bg-card/50 backdrop-blur-xl p-8 rounded-2xl border border-border/50 shadow-xl">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Smart Bookmarks
          </h1>
          <p className="text-muted-foreground text-lg">
            Your personal library, reimagined.
          </p>
        </div>

        <div className="space-y-4 pt-4">
          <LoginButton />
          <p className="text-xs text-muted-foreground">
            Secure access via Google Workspace
          </p>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center z-10 max-w-4xl opacity-80">
        <div className="p-4 rounded-lg bg-background/30 backdrop-blur-sm border border-border/20">
          <h3 className="font-semibold mb-2">Private & Secure</h3>
          <p className="text-sm text-muted-foreground">Row Level Security ensures your data stays yours.</p>
        </div>
        <div className="p-4 rounded-lg bg-background/30 backdrop-blur-sm border border-border/20">
          <h3 className="font-semibold mb-2">Realtime Sync</h3>
          <p className="text-sm text-muted-foreground">Instant updates across all your devices.</p>
        </div>
        <div className="p-4 rounded-lg bg-background/30 backdrop-blur-sm border border-border/20">
          <h3 className="font-semibold mb-2">Modern Interface</h3>
          <p className="text-sm text-muted-foreground">Clean, fast, and responsive user experience.</p>
        </div>
      </div>
    </main>
  );
}
