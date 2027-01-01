import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";

// The typeface on the Station and on shadow-station.com, so this reads as the
// same company.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const title = "Shadow is looking for a co-founder";
const description =
  "Shadow Station is a smart gym screen. I'm looking for a co-founder who knows gyms. Grab the other end?";

export const metadata: Metadata = {
  // The bare domain redirects to www, and a link preview needs the image's
  // final address, so the www one is spelled out.
  metadataBase: new URL("https://www.florianmealing.com"),
  title,
  description,
  alternates: { canonical: "/co-founder" },
  // The picture itself is opengraph-image.jpg, next to this file.
  openGraph: {
    type: "website",
    url: "/co-founder",
    siteName: "Shadow",
    title,
    description,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
};

// The page starts and ends on the dark ground, so the browser's bars match it.
export const viewport: Viewport = {
  themeColor: "#0D1117",
};

export default function CoFounderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${bricolage.variable} cf-root`}>
      <style>{`
        /* The portfolio's own chrome does not belong on this sub-site. */
        body::after { display: none !important; }
        html, body { background: #0D1117 !important; }
        ::-webkit-scrollbar-track { background: #0D1117; }
        ::-webkit-scrollbar-thumb { background: #2A3342; }

        /* ── Tokens, from the Station's own design ───────────────────── */
        .cf-root {
          --cf-night:     #0D1117;
          --cf-floor:     #2A3342;
          --cf-paper:     #F4F6FA;
          --cf-ink:       #0B0E13;
          --cf-soft:      #4A5363;
          --cf-blue:      #3A7BD5;
          /* The same blue, dark enough for words on paper. */
          --cf-blue-text: #2F6BC0;
          /* The co-founder's ghost, and links on the dark ground. */
          --cf-sky:       #8CB4F0;

          /* Set here, not on body: the font variable only exists from this
             element down. */
          font-family: var(--font-bricolage), system-ui, sans-serif;
          font-weight: 500;
          color: var(--cf-ink);
          background: var(--cf-paper);
          overflow-x: clip;
        }

        .cf-root ::selection { background: rgba(58, 123, 213, 0.3); }

        .cf-root :focus-visible {
          outline: 3px solid var(--cf-blue);
          outline-offset: 4px;
          border-radius: 6px;
        }
        .cf-root .cf-dark :focus-visible { outline-color: var(--cf-sky); }
        .cf-root .cf-button:focus-visible { border-radius: 18px; }

        /* ── Type roles ──────────────────────────────────────────────── */
        .cf-root .cf-title {
          font-weight: 800;
          line-height: 0.98;
          letter-spacing: -0.045em;
          text-wrap: balance;
          font-size: clamp(2.75rem, 13.4vw, 3.25rem);
        }
        @media (min-width: 768px) {
          .cf-root .cf-title { font-size: clamp(3.25rem, 6.9vw, 5.5rem); }
        }

        /* ── The bar ─────────────────────────────────────────────────── */
        .cf-root .cf-lift { transition: transform 900ms cubic-bezier(0.3, 1.35, 0.5, 1); }
        .cf-root .cf-fade { transition: opacity 400ms ease; }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto !important; }
          .cf-root * { transition: none !important; }
        }
      `}</style>
      {children}
    </div>
  );
}
