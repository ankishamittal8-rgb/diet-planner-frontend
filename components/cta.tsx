"use client";

import Link from "next/link";
import Image from "next/image";
import Stripes from "@/public/images/stripes-dark.svg";

import { useAuth } from "@/components/providers/AuthProvider";

export default function Cta() {
  const { token, loading } = useAuth();
  const authed = Boolean(token);

  return (
    <section className="pb-16 md:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="relative overflow-hidden rounded-3xl text-center shadow-2xl shadow-emerald-950/20 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-3xl before:bg-linear-to-br before:from-stone-900 before:via-emerald-950 before:to-stone-950"
          data-aos="zoom-y-out"
        >
          <div
            className="absolute bottom-0 left-1/2 -z-10 -translate-x-1/2 translate-y-1/2"
            aria-hidden
          >
            <div className="h-64 w-[520px] rounded-full border-[24px] border-emerald-500/40 blur-3xl" />
          </div>
          <div
            className="pointer-events-none absolute left-1/2 top-0 -z-10 -translate-x-1/2 opacity-40"
            aria-hidden
          >
            <Image className="max-w-none" src={Stripes} width={768} height={432} alt="" />
          </div>
          <div className="px-5 py-14 md:px-14 md:py-20">
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-300/90">
              {authed && !loading ? "Keep the momentum" : "Start in minutes"}
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold leading-tight text-white md:text-4xl">
              {authed && !loading
                ? "Your week, your check ins, and your streak in one app."
                : "Calmer home eating, one week at a time, with honest logs."}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-300 md:text-base">
              {authed && !loading
                ? "Open the home screen, log how today went, or read your list before the next shop run."
                : "No card needed. Set a goal, answer a short form, and get a 7 day list you can change by how you check in each day."}
            </p>
            <div className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4">
              {!loading && authed ? (
                <>
                  <Link
                    href="/dashboard"
                    className="btn inline-flex min-h-12 items-center justify-center rounded-2xl bg-white px-8 text-base font-semibold text-emerald-900 shadow-lg hover:bg-emerald-50"
                  >
                    Go to dashboard
                  </Link>
                  <Link
                    href="/leaderboard"
                    className="btn inline-flex min-h-12 items-center justify-center rounded-2xl border border-white/25 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/15"
                  >
                    Leaderboard
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/signup"
                    className="btn group inline-flex min-h-12 items-center justify-center rounded-2xl bg-white px-8 text-base font-semibold text-emerald-900 shadow-lg hover:bg-emerald-50"
                  >
                    Create free account
                    <span className="ml-2 transition group-hover:translate-x-0.5">→</span>
                  </Link>
                  <Link
                    href="/signin"
                    className="btn inline-flex min-h-12 items-center justify-center rounded-2xl border border-white/25 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/15"
                  >
                    Sign in instead
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
