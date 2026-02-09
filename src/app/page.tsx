
import Dashboard from "@/components/dashboard";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Ambient Background Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-[128px] pointer-events-none" />

      <div className="w-full z-10">
        <Dashboard />
      </div>

      <footer className="absolute bottom-4 text-center w-full text-zinc-600 text-sm pointer-events-none">
        Developed with Cosmic Intelligence
      </footer>
    </main>
  );
}
