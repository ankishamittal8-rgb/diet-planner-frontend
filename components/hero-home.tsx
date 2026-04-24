"use client";

import Link from "next/link";

import PageIllustration from "@/components/page-illustration";
import { useAuth } from "@/components/providers/AuthProvider";

const SWATCHES = [
  "bg-emerald-500",
  "bg-teal-500",
  "bg-cyan-500",
  "bg-sky-500",
  "bg-indigo-500",
  "bg-violet-500",
];

export default function HeroHome() {
  const { token, loading, user } = useAuth();
  const authed = Boolean(token);

  return (
    <section className="relative">
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-12 pt-32 md:pb-24 md:pt-40">
          <div className="pb-12 text-center md:pb-16">
            <div
              className="mb-6 border-y border-emerald-200/50 py-2 [border-image:linear-gradient(to_right,transparent,rgba(16,185,129,0.35),transparent)1]"
              data-aos="zoom-y-out"
            >
              <div className="-mx-0.5 flex justify-center -space-x-3">
                {SWATCHES.map((c, i) => (
                  <span
                    key={i}
                    className={`box-content size-8 rounded-full border-2 border-white shadow-sm ${c}`}
                    aria-hidden
                  />
                ))}
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700/90">
                Smart Diet Planner
              </p>
            </div>
            <h1
              className="mx-auto max-w-4xl bg-linear-to-br from-stone-900 via-stone-800 to-emerald-900 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-6xl md:leading-[1.08]"
              data-aos="zoom-y-out"
              data-aos-delay={150}
            >
              Eat well at home, without a big spreadsheet
            </h1>
            <div className="mx-auto max-w-2xl">
              <p
                className="mt-6 text-lg leading-relaxed text-stone-600 md:text-xl"
                data-aos="zoom-y-out"
                data-aos-delay={300}
              >
                You tell your goal, your money for food, and how you really cook. We give a clear 7
                day plan in simple English, with Indian home food and smart swaps. Check in each
                day, see your streak, and get a short line of support. This is for wellness and
                habit only, not a medical diet from a doctor.
              </p>
              <div
                className="mx-auto mt-10 flex max-w-lg flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center"
                data-aos="zoom-y-out"
                data-aos-delay={450}
              >
                {!loading && authed ? (
                  <>
                    <Link
                      href="/dashboard"
                      className="btn group inline-flex min-h-12 items-center justify-center rounded-2xl bg-linear-to-r from-emerald-600 to-teal-600 px-8 text-base font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:from-emerald-500 hover:to-teal-500"
                    >
                      Open your dashboard
                      <span className="ml-2 transition group-hover:translate-x-0.5">→</span>
                    </Link>
                    <Link
                      href="/check-in"
                      className="btn inline-flex min-h-12 items-center justify-center rounded-2xl border-2 border-stone-200 bg-white px-8 text-base font-semibold text-stone-800 shadow-sm hover:border-emerald-200 hover:bg-emerald-50/50"
                    >
                      Log check-in
                    </Link>
                    <Link
                      href="/plan"
                      className="btn inline-flex min-h-12 items-center justify-center rounded-2xl border border-transparent px-6 text-base font-semibold text-emerald-800 underline-offset-4 hover:underline"
                    >
                      See this week&apos;s plan
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/signup"
                      className="btn group inline-flex min-h-12 items-center justify-center rounded-2xl bg-linear-to-r from-emerald-600 to-teal-600 px-8 text-base font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:from-emerald-500 hover:to-teal-500"
                    >
                      Create free account
                      <span className="ml-2 transition group-hover:translate-x-0.5">→</span>
                    </Link>
                    <Link
                      href="/signin"
                      className="btn inline-flex min-h-12 items-center justify-center rounded-2xl border-2 border-stone-200 bg-white px-8 text-base font-semibold text-stone-800 shadow-sm hover:border-emerald-200 hover:bg-emerald-50/50"
                    >
                      I already have an account
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>

          <div
            className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-3"
            data-aos="zoom-y-out"
            data-aos-delay={600}
          >
            <div className="rounded-3xl border border-emerald-100/80 bg-linear-to-br from-white to-emerald-50/60 p-6 text-left shadow-sm ring-1 ring-emerald-100/40">
              <p className="text-2xl font-bold text-emerald-700">1</p>
              <p className="mt-2 font-semibold text-stone-900">Short setup</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Goal, how you move, what you avoid, rough weekly food money, and how you cook. One
                time, plain words.
              </p>
            </div>
            <div className="rounded-3xl border border-teal-100/80 bg-linear-to-br from-white to-teal-50/50 p-6 text-left shadow-sm ring-1 ring-teal-100/40">
              <p className="text-2xl font-bold text-teal-700">2</p>
              <p className="mt-2 font-semibold text-stone-900">Get 7 real days</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                A full week of breakfast, lunch, dinner, and snacks, with ideas you can buy and cook
                in India. Your week starts the day you make the plan.
              </p>
            </div>
            <div className="rounded-3xl border border-cyan-100/80 bg-linear-to-br from-white to-cyan-50/40 p-6 text-left shadow-sm ring-1 ring-cyan-100/40 sm:col-span-1">
              <p className="text-2xl font-bold text-cyan-700">3</p>
              <p className="mt-2 font-semibold text-stone-900">Stay in flow</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Quick check-in, streak, leaderboard if you want, and a daily line that fits your last
                few days.
              </p>
            </div>
          </div>

          {!loading && authed && user?.display_name ? (
            <p className="mt-10 text-center text-sm text-stone-500">
              Welcome back, <span className="font-semibold text-emerald-800">{user.display_name}</span>.
              Your plan and streak stay where you left them.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
