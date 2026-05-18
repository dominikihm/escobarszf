import Image from "next/image";

const OPENING_HOURS = [
  { days: "Hétfő – Csütörtök", hours: "16:00 – 02:00", highlight: false },
  { days: "Péntek – Szombat", hours: "16:00 – 04:00", highlight: true },
  { days: "Vasárnap", hours: "16:00 – 02:00", highlight: false },
];

const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61571290735422";
const INSTAGRAM_URL = "https://www.instagram.com/escobar.szekesfehervar/";
const TIKTOK_URL = "https://www.tiktok.com/@escobar_szekesfehervar";

const MAPS_QUERY = "Basa+utca+2,+Sz%C3%A9kesfeh%C3%A9rv%C3%A1r";
const MAPS_EMBED = `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`;
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <OpeningHours />
        <FindUs />
      </main>
      <Footer />
    </>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#hero"
          className="font-display text-2xl tracking-widest text-gold transition-colors hover:text-gold-bright sm:text-3xl"
        >
          ESCO<span className="text-fg">BAR</span>
        </a>
        <nav className="flex items-center gap-1 text-xs sm:gap-2 sm:text-sm">
          <NavLink href="#nyitvatartas">Nyitvatartás</NavLink>
          <NavLink href="#helyszin">Helyszín</NavLink>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="ml-1 inline-flex items-center justify-center rounded-sm border border-gold/60 p-1.5 text-gold transition-colors hover:border-gold hover:bg-gold hover:text-bg sm:ml-2 sm:p-2"
          >
            <FacebookIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex items-center justify-center rounded-sm border border-gold/60 p-1.5 text-gold transition-colors hover:border-gold hover:bg-gold hover:text-bg sm:p-2"
          >
            <InstagramIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
          </a>
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="inline-flex items-center justify-center rounded-sm border border-gold/60 p-1.5 text-gold transition-colors hover:border-gold hover:bg-gold hover:text-bg sm:p-2"
          >
            <TikTokIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
          </a>
        </nav>
      </div>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="px-2 py-2 font-medium uppercase tracking-wider text-fg/80 transition-colors hover:text-gold sm:px-3"
    >
      {children}
    </a>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden px-5 py-20"
    >
      <HeroBackdrop />
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold/80 sm:text-sm">
          Székesfehérvár
        </p>
        <h1 className="font-display text-[clamp(4rem,18vw,12rem)] leading-[0.85] tracking-tight">
          <span className="block text-fg drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
            ESCO
          </span>
          <span className="block text-gold drop-shadow-[0_4px_24px_rgba(201,168,76,0.25)]">
            BAR
          </span>
        </h1>
        <div className="mx-auto mt-8 h-px w-24 bg-gold/60" />
        <p className="mt-8 font-display text-xl tracking-[0.18em] text-fg/90 sm:text-2xl md:text-3xl">
          A jó hangulat sosem ér véget.
        </p>
      </div>
      <a
        href="#nyitvatartas"
        aria-label="Görgess tovább"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-gold/60 transition-colors hover:text-gold"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  );
}

function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Image
        src="/escobar.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[75%_center] opacity-55 [filter:grayscale(0.55)_sepia(0.35)_contrast(1.05)_brightness(0.85)] md:object-[80%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/70 to-bg/10 sm:via-bg/55 md:via-bg/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/30 via-transparent to-bg" />
      <div className="absolute inset-0 mix-blend-multiply bg-[radial-gradient(ellipse_at_70%_50%,rgba(201,168,76,0.18),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_55%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  );
}

function OpeningHours() {
  return (
    <section
      id="nyitvatartas"
      className="relative border-t border-line bg-bg-2 px-5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <SectionLabel>Nyitvatartás</SectionLabel>
        <h2 className="mt-3 font-display text-5xl tracking-tight sm:text-6xl">
          Mikor szólnak<br />
          a poharak.
        </h2>
        <div className="mt-12 overflow-hidden rounded-sm border border-line bg-bg-3/60">
          {OPENING_HOURS.map((row) => (
            <div
              key={row.days}
              className={`flex flex-col gap-1 border-b border-line px-5 py-5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6 ${
                row.highlight ? "bg-gold/[0.06]" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                {row.highlight && (
                  <span className="inline-block h-2 w-2 rounded-full bg-gold shadow-[0_0_12px_rgba(201,168,76,0.8)]" />
                )}
                <span
                  className={`font-display text-xl tracking-wider sm:text-2xl ${
                    row.highlight ? "text-gold" : "text-fg"
                  }`}
                >
                  {row.days}
                </span>
              </div>
              <span
                className={`font-display text-2xl tracking-wider tabular-nums sm:text-3xl ${
                  row.highlight ? "text-gold-bright" : "text-fg/90"
                }`}
              >
                {row.hours}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          <span className="text-gold">●</span>{" "}
          Péntek és szombat este későbbig tartunk nyitva — egészen hajnali négyig.
        </p>
      </div>
    </section>
  );
}

function FindUs() {
  return (
    <section
      id="helyszin"
      className="relative border-t border-line bg-bg px-5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel>Helyszín</SectionLabel>
        <h2 className="mt-3 font-display text-5xl tracking-tight sm:text-6xl">
          Megtalálsz minket.
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
          <div className="space-y-8">
            <InfoBlock label="Cím">
              <p className="font-display text-2xl tracking-wider text-fg sm:text-3xl">
                Basa utca 2
              </p>
              <p className="mt-1 font-display text-xl tracking-wider text-fg/80 sm:text-2xl">
                Székesfehérvár
              </p>
              <p className="mt-3 text-sm text-muted">
                Bejárat a Fő utca felől.
              </p>
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-gold hover:text-gold-bright"
              >
                Útvonal a Google Mapsen
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </a>
            </InfoBlock>

            <InfoBlock label="Telefon">
              <a
                href="tel:+36204312353"
                className="font-display text-2xl tracking-wider text-fg transition-colors hover:text-gold sm:text-3xl"
              >
                +36 20 431 2353
              </a>
            </InfoBlock>

            <InfoBlock label="Kövess minket">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-sm border border-gold bg-gold px-6 py-3 font-medium uppercase tracking-wider text-bg transition-colors hover:bg-gold-bright hover:border-gold-bright"
                >
                  <FacebookIcon className="h-[18px] w-[18px]" />
                  Facebook
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-gold/60 text-gold transition-colors hover:border-gold hover:bg-gold hover:text-bg"
                >
                  <InstagramIcon className="h-[22px] w-[22px]" />
                </a>
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-gold/60 text-gold transition-colors hover:border-gold hover:bg-gold hover:text-bg"
                >
                  <TikTokIcon className="h-[22px] w-[22px]" />
                </a>
              </div>
            </InfoBlock>
          </div>

          <div className="relative overflow-hidden rounded-sm border border-line bg-bg-3 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)]">
            <iframe
              title="Esco Bar — Basa utca 2, Székesfehérvár térképen"
              src={MAPS_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full grayscale-[0.4] contrast-[0.9] md:h-full md:min-h-[480px]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-10 bg-gold" />
      <span className="text-xs font-medium uppercase tracking-[0.4em] text-gold">
        {children}
      </span>
    </div>
  );
}

function InfoBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted">{label}</p>
      {children}
    </div>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1z" />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line bg-bg-2 px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-display text-2xl tracking-widest">
          <span className="text-gold">ESCO</span>
          <span className="text-fg">BAR</span>
        </p>
        <p className="text-xs uppercase tracking-wider text-muted">
          © 2025 Esco Bar. Minden jog fenntartva.
        </p>
      </div>
    </footer>
  );
}
