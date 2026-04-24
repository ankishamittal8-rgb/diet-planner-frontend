import Link from "next/link";

import Logo from "@/components/ui/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="absolute z-30 w-full">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:h-20">
          <Logo />
          <Link
            href="/"
            className="text-sm font-medium text-stone-600 transition hover:text-emerald-800"
          >
            ← Home
          </Link>
        </div>
      </header>

      <main className="relative flex min-h-screen flex-col lg:flex-row">
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-br from-emerald-50/90 via-white to-teal-50/80"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-32 top-1/4 size-96 rounded-full bg-emerald-400/20 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-0 right-0 size-80 rounded-full bg-teal-400/15 blur-3xl"
          aria-hidden
        />

        <div className="relative flex flex-1 flex-col justify-center px-4 pb-12 pt-24 sm:px-6 lg:w-[min(100%,28rem)] lg:shrink-0 lg:pb-0 lg:pt-20 xl:w-[32rem]">
          <div className="mx-auto w-full max-w-md">{children}</div>
        </div>

        <aside className="relative hidden flex-1 flex-col justify-center border-l border-stone-100/80 bg-linear-to-br from-stone-900 via-emerald-950 to-stone-900 p-12 text-white lg:flex xl:p-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300/90">
            Smart Diet Planner
          </p>
          <h2 className="mt-4 max-w-md text-3xl font-bold leading-tight tracking-tight xl:text-4xl">
            One calm place for your week of eating.
          </h2>
          <ul className="mt-10 max-w-sm space-y-4 text-sm leading-relaxed text-emerald-50/90">
            <li className="flex gap-3">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-400" />
              AI-built weekly plans shaped by your goal, budget, and kitchen reality.
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-400" />
              Honest check-ins, streaks, and a leaderboard that stays human.
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-400" />
              Wellness support only — never a substitute for your clinician.
            </li>
          </ul>
        </aside>
      </main>
    </>
  );
}
