import Image from "next/image";
import florian from "@/public/images/co-founder/florian.jpg";
import { Bar, LEVEL } from "./bar";
import { Hero } from "./hero";

/* ─────────────────────────────────────────────────────────────
   Words. Change them here.
   ───────────────────────────────────────────────────────────── */

const STARTUPS = [
  {
    name: "SyncMove",
    what: "My first. A social fitness app that got to a pilot in a Birmingham gym.",
    dome: "bg-[var(--cf-ink)]",
  },
  {
    name: "Shadow Station",
    // After 2 February 2027: change the last sentence.
    what: "Designed it, built it, pitched it and signed the first pilot. It’s at Trident Gym Birmingham until 2\u00A0February.",
    dome: "bg-[var(--cf-blue)]",
  },
];

const MY_END = ["Product", "Engineering", "Business"];
const YOUR_END = ["Gyms", "Marketing", "Contacts"];

const EMAIL = "mealinglabs@gmail.com";
const MAILTO = `mailto:${EMAIL}?subject=The%20other%20end`;
const LINKEDIN = "https://www.linkedin.com/in/florian-mealing/";
const ABOUT_SHADOW = "https://shadow-station.com/mealinglabs";

/* ─────────────────────────────────────────────────────────────
   Page
   ───────────────────────────────────────────────────────────── */

const wrap = "mx-auto w-full max-w-[1248px] px-6";

/** One end of the bar: solid if it is covered, dashed if it is missing. */
function End({ title, plates, missing }: { title: string; plates: string[]; missing?: boolean }) {
  return (
    <div className={missing ? "text-[var(--cf-blue-text)]" : undefined}>
      <h2 className="mb-[1.625rem] text-[2.125rem] font-extrabold leading-none tracking-[-0.045em] md:text-[2.75rem]">
        {title}
      </h2>
      <ul className="grid gap-3">
        {plates.map((plate) => (
          <li
            key={plate}
            className={`flex h-[4.875rem] items-center rounded-[20px] border-[3px] px-[1.375rem] text-[2.5rem] font-extrabold tracking-[-0.045em] md:h-[7rem] md:px-8 md:text-[clamp(2.75rem,5.1vw,4rem)] ${
              missing
                ? "border-dashed border-[var(--cf-blue)]"
                : "border-[var(--cf-ink)] bg-[var(--cf-ink)] text-[var(--cf-paper)]"
            }`}
          >
            {plate}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CoFounderPage() {
  return (
    <>
      <Hero />

      <main>
        {/* ── Not my first lift ──────────────────────────────── */}
        <section className={`${wrap} grid items-center gap-x-20 gap-y-14 py-20 md:grid-cols-2 md:py-[8.25rem]`}>
          <div>
            <h2 className="cf-title">Not my first&nbsp;lift</h2>
            <p className="mt-7 max-w-[30rem] text-pretty text-[1.4375rem] font-semibold leading-[1.4] tracking-[-0.01em]">
              This is my second startup. I’ve taught myself the business side as well as the building.
            </p>
            <ol className="mt-10 grid max-w-[32.5rem] gap-[1.625rem]">
              {STARTUPS.map(({ name, what, dome }) => (
                <li key={name} className="grid grid-cols-[54px_minmax(0,1fr)] gap-x-[1.375rem]">
                  {/* A dome is a rep on the Station. */}
                  <i aria-hidden className={`mt-[3px] block h-11 rounded-[999px_999px_5px_5px] ${dome}`} />
                  <div>
                    <h3 className="text-[1.625rem] font-bold leading-[1.2] tracking-[-0.025em]">{name}</h3>
                    <p className="mt-1 text-[1.25rem] leading-[1.42] text-[var(--cf-soft)]">{what}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a
              href={ABOUT_SHADOW}
              className="mt-6 inline-flex min-h-11 items-center text-[1.25rem] font-bold underline underline-offset-[5px] transition-colors hover:text-[var(--cf-blue-text)]"
            >
              See what it does
            </a>
          </div>
          <Image
            src={florian}
            alt="Florian leaning on a Shadow Station with his thumb up"
            sizes="(min-width: 1248px) 560px, (min-width: 768px) 45vw, calc(100vw - 48px)"
            placeholder="blur"
            className="aspect-square w-full rounded-[20px] object-cover"
          />
        </section>

        {/* ── Who covers what ────────────────────────────────── */}
        <section className={`${wrap} grid gap-x-8 gap-y-[3.25rem] md:grid-cols-2`}>
          <End title="My end" plates={MY_END} />
          <End title="Your end" plates={YOUR_END} missing />
        </section>

        {/* ── The honest part ────────────────────────────────── */}
        <section className={`${wrap} grid items-end gap-x-8 gap-y-7 py-20 md:grid-cols-2 md:py-[8.25rem]`}>
          <h2 className="cf-title">Evenings and weekends</h2>
          <div className="grid max-w-[31rem] gap-4 text-[1.3125rem] leading-[1.42] text-[var(--cf-soft)]">
            <p>
              <strong className="font-bold text-[var(--cf-ink)]">
                I have a full&#8209;time job, and Shadow fits around it.
              </strong>{" "}
              It can fit around yours too.
            </p>
            <p>No salary yet. We’d start with one small project and see how we work together.</p>
          </div>
        </section>

        {/* ── Contact ────────────────────────────────────────── */}
        <section
          id="contact"
          tabIndex={-1}
          aria-labelledby="contact-title"
          className="cf-dark overflow-hidden bg-[var(--cf-night)] text-center text-[var(--cf-paper)] outline-none"
        >
          <div className={`${wrap} flex flex-col items-center pb-[5.5rem] pt-[4.5rem]`}>
            <div className="relative flex w-full justify-center after:absolute after:left-1/2 after:top-full after:h-[3px] after:w-screen after:-translate-x-1/2 after:bg-[var(--cf-floor)]">
              <Bar
                scene={LEVEL}
                lifted
                label="Two ghosts holding a loaded bar level between them"
                className="w-full max-w-[760px]"
              />
            </div>
            <h2 id="contact-title" className="cf-title mt-14">
              Know gyms? Say&nbsp;hello
            </h2>
            <p className="mt-5 text-balance text-[1.3125rem] leading-[1.4] text-[#C3CAD6]">
              Tell me the first gym you’d take it to.
            </p>
            <a
              href={MAILTO}
              className="cf-button mt-[1.875rem] flex h-[3.625rem] items-center justify-center rounded-[18px] bg-[var(--cf-paper)] px-[2.125rem] text-[1.1875rem] font-bold tracking-[-0.01em] text-[var(--cf-ink)] transition-colors hover:bg-white"
            >
              Email Florian
            </a>
            <p className="mt-[1.375rem] text-[1.1875rem] font-semibold leading-normal">
              {EMAIL}
              <br />
              or message me on{" "}
              <a
                href={LINKEDIN}
                className="text-[var(--cf-sky)] underline underline-offset-4 transition-colors hover:text-[var(--cf-paper)]"
              >
                LinkedIn
              </a>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
