import Accordion from "@/components/accordion";

const STEPS = [
  {
    n: "1",
    title: "Make an account",
    text: "Fast sign up. We store your plan, check-ins, streak, and a name for the board if you want. Nothing more than that.",
  },
  {
    n: "2",
    title: "Fill the form once",
    text: "You share goal, how you move, what you do not eat, and a rough week of food cost. When you are ready, we make a new 7 day plan that starts on that day.",
  },
  {
    n: "3",
    title: "Run the week",
    text: "Open the list when you shop and cook, log the day the way it really was, and watch the streak. The app meets you on your level.",
  },
];

export default function HomeStory() {
  return (
    <section className="border-t border-stone-100 bg-stone-50/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">
              How it flows
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 md:text-4xl">
              From first sign in to this week, I can follow it
            </h2>
            <p className="mt-5 text-base leading-relaxed text-stone-600">
              The loop is short: you set the picture once, you get a plan you can act on, then a
              daily check so the app stays in sync with how the week really goes.
            </p>
            <ul className="mt-8 space-y-5">
              {STEPS.map((s) => (
                <li key={s.n} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-lg font-bold text-white shadow-md shadow-emerald-600/25">
                    {s.n}
                  </span>
                  <div>
                    <p className="font-semibold text-stone-900">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-stone-600">{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm md:p-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-stone-500">
              Quick answers
            </p>
            <h3 className="mt-2 text-xl font-bold text-stone-900">Before you start</h3>
            <div className="mt-6 space-y-3">
              <Accordion id="faq-1" title="Is this medical care?" active>
                <span className="block leading-relaxed text-stone-600">
                  No. This app gives general ideas for food and routine. It does not treat a
                  sickness. If you have diabetes, kidney problems, an eating issue, you are
                  pregnant, or you take strong drugs that change food rules, read what your doctor
                  or diet specialist gives you and use that first.
                </span>
              </Accordion>
              <Accordion id="faq-2" title="Do I pay for OpenAI myself?">
                <span className="block leading-relaxed text-stone-600">
                  You run the app. The back end needs your own OpenAI key to build plans and short
                  lines of text. Cost is small if you do not make new plans every day. The app
                  default model is a lower price one.
                </span>
              </Accordion>
              <Accordion id="faq-3" title="What do others see on the board?">
                <span className="block leading-relaxed text-stone-600">
                  Only the display name you pick and the streak. Never your email. You can turn the
                  board off in your profile in one tap.
                </span>
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
