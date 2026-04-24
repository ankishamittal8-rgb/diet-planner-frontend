const PILLARS = [
  {
    title: "Your goal comes first",
    body: "Lose a little fat, get steady energy, or eat cleaner at home. The plan leans on what you picked, not a random “clean” list on the web.",
    tag: "Goals",
  },
  {
    title: "Your money, your kitchen",
    body: "Rough rupees per week and what you can cook with matter. We skip fancy items you will not buy twice.",
    tag: "Money and time",
  },
  {
    title: "A true week of meals",
    body: "Seven full days, not a demo. Every day has real dish names, sizes in words, and tips you can use at the stove.",
    tag: "Structure",
  },
  {
    title: "Check in without shame",
    body: "Good day, so-so day, or hard day, all are fine. A short log keeps tips close to your real week.",
    tag: "Honesty",
  },
  {
    title: "Streaks and board",
    body: "Streaks for fun, leaderboard if you like it, only the name you choose, opt out in profile any time.",
    tag: "Momentum",
  },
  {
    title: "Words that help",
    body: "Each day you get a short line that looks at your last check-ins, warm and real, not fake happy talk.",
    tag: "Mind",
  },
];

export default function HomeFeatures() {
  return (
    <section className="border-t border-emerald-100/60 bg-linear-to-b from-white via-emerald-50/20 to-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">
            Why this app
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 md:text-4xl md:leading-tight">
            Strong enough to guide the week, light enough to open on the phone
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-stone-600">
            Built for India style eating and real life. The same feel on a big screen or a small
            one, and words that read like a person, not a form.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-3xl border border-stone-100 bg-white/90 p-6 shadow-sm ring-1 ring-stone-100/80 transition hover:shadow-md hover:ring-emerald-100/60"
              data-aos="zoom-y-out"
            >
              <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-800">
                {item.tag}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-stone-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{item.body}</p>
              <div
                className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full bg-emerald-400/10 blur-2xl transition group-hover:bg-emerald-400/20"
                aria-hidden
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
