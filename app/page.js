import Header from "@/components/Header";
import Board from "@/components/Board";

// Server component: just lays out the page.
// All interactivity lives inside <Board />, which is a client component.
export default function Home() {
  return (
    <main className="min-h-screen p-3 sm:p-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-slate-50 shadow-xl shadow-slate-400/20">
        <Header />
        <Board />
      </div>
    </main>
  );
}
