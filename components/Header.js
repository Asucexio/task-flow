export default function Header() {
  return (
    <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-500 text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M5 12l5 5L19 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <h1 className="text-2xl font-bold tracking-tight text-slate-900">TaskFlow</h1>
    </header>
  );
}
