export default function AuthCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-stone-200/70 bg-white/90 p-8 shadow-2xl shadow-stone-900/[0.06] ring-1 ring-white/60 backdrop-blur-md sm:p-10">
      {children}
    </div>
  );
}
