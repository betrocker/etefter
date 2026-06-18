import Image from "next/image";
import { FadeUp, MotionAnchor, Reveal } from "./motion-primitives";
import { PricingOffer } from "./pricing-offer";
import { SiteHeader } from "./site-header";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.denis.tefter";

const featureCopy = [
  {
    eyebrow: "ORGANIZACIJA",
    title: "Aktivni poslovi pod kontrolom.",
    text: "Pratite statuse, rokove i napomene za svaki posao bez prebacivanja kroz poruke i beleške. eTefter pretvara terenski haos u čistu listu prioriteta.",
  },
  {
    eyebrow: "FINANSIJE",
    title: "Naplatite svaki rad, bez neprijatnosti.",
    text: "Jasan i miran pregled otvorenih računa. Pošaljite podsetnik klijentu jednim tapom. Vaš posao je pod vašom kontrolom.",
  },
];

const testimonials = [
  {
    quote:
      "Pre eTeftera sam dugovanja tražio po porukama. Sada na kraju dana tačno znam ko je platio, šta je ostalo i koji posao je sledeći.",
    author: "Milan Petrović",
    role: "Vodoinstalater",
  },
  {
    quote:
      "Najviše mi znači što mogu da unesem posao odmah na terenu. Nema večernjeg prepisivanja iz beležnice i nema zaboravljenih uplata.",
    author: "Servis klima uređaja",
    role: "Samostalni majstor",
  },
  {
    quote:
      "Jednostavno je dovoljno da ga koristim svaki dan. Klijenti, poslovi i naplata su mi konačno na jednom mestu.",
    author: "Nikola Jovanović",
    role: "Elektro radovi",
  },
];

const appScreens = {
  jobs: "/screens/jobs.jpg",
  clients: "/screens/clients.jpg",
  debts: "/screens/debts.jpg",
  jobDetail: "/screens/job-detail.jpg",
};

function AppIcon({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative block overflow-hidden rounded-[28px] shadow-[0_22px_70px_rgba(0,0,0,0.32)] ${className}`}
    >
      <Image
        src="/etefter-logo-3d.png"
        alt=""
        width={164}
        height={164}
        preload
        sizes="(max-width: 640px) 120px, 148px"
        className="absolute left-1/2 top-1/2 size-[118%] max-w-none -translate-x-1/2 -translate-y-1/2"
      />
    </span>
  );
}

function GooglePlayBadge({ className = "" }: { className?: string }) {
  return (
    <MotionAnchor
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Preuzmite eTefter na Google Play prodavnici"
      className={`shine-button inline-flex min-h-14 items-center gap-3 rounded-[12px] border border-white/18 bg-[#151721] px-5 text-left text-[#F5F5F7] shadow-[0_18px_50px_rgba(0,0,0,0.35)] transition duration-200 hover:border-white/34 hover:bg-[#20232D] ${className}`}
    >
      <span
        aria-hidden="true"
        className="relative block h-8 w-7 overflow-hidden rounded-[6px]"
      >
        <span className="absolute left-0 top-1/2 h-6 w-6 -translate-y-1/2 rotate-45 rounded-[4px] border border-white/55" />
        <span className="absolute left-[9px] top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 bg-[#F5F5F7]" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#A8A8AF]">
          Get it on
        </span>
        <span className="mt-1 text-[20px] font-semibold tracking-tight">
          Google Play
        </span>
      </span>
    </MotionAnchor>
  );
}

function PhoneFrame({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`phone-frame ${className}`}>
      <span className="phone-side phone-side-left" />
      <span className="phone-side phone-side-right" />
      <span className="phone-camera" />
      <div className="phone-screen">
        <Image
          src={src}
          alt={alt}
          width={945}
          height={2048}
          sizes="(max-width: 768px) 68vw, 300px"
          className="h-auto w-full"
        />
        <span className="phone-glass" />
      </div>
    </div>
  );
}

function WorkPhones() {
  return (
    <div className="phone-stage phone-stage-work">
      <PhoneFrame
        src={appScreens.jobs}
        alt="Ekran eTefter aplikacije sa listom aktivnih poslova."
        className="phone-primary"
      />
      <PhoneFrame
        src={appScreens.clients}
        alt="Ekran eTefter aplikacije sa listom klijenata."
        className="phone-secondary"
      />
    </div>
  );
}

function MoneyPhones() {
  return (
    <div className="phone-stage phone-stage-money">
      <PhoneFrame
        src={appScreens.debts}
        alt="Ekran eTefter aplikacije sa pregledom dugovanja."
        className="phone-primary"
      />
      <PhoneFrame
        src={appScreens.jobDetail}
        alt="Ekran eTefter aplikacije sa detaljima posla, računom i naplatom."
        className="phone-secondary"
      />
    </div>
  );
}

function LinearBridge({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`linear-bridge ${className}`}>
      <span />
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#1B1D26] font-sans text-[#F5F5F7]">
      <SiteHeader />

      <section className="relative overflow-hidden px-5 pb-20 pt-32 text-center sm:px-8 sm:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-[linear-gradient(180deg,rgba(27,29,38,0)_0%,rgba(13,14,20,0.68)_58%,rgba(11,11,15,1)_100%)]"
        />
        <div className="relative z-10 mx-auto max-w-4xl">
          <FadeUp>
            <AppIcon className="mx-auto mb-9 size-[120px] sm:size-[148px]" />
          </FadeUp>
          <FadeUp delay={0.08}>
            <h1 className="mx-auto max-w-[900px] bg-gradient-to-r from-[#F5F5F7] to-[#A8A8AF] bg-clip-text text-[44px] font-bold leading-[1.04] text-transparent sm:text-[56px] md:text-[64px]">
              Savršenstvo u svakom zapisu.
            </h1>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="mx-auto mt-6 max-w-[600px] text-[18px] font-normal leading-8 text-[#7E7E86] sm:text-[20px]">
              Evidencija klijenata, poslova i dugovanja za moderne majstore.
              Preuzmite aplikaciju i dovedite svoj posao u red.
            </p>
          </FadeUp>
          <FadeUp className="mt-9 flex justify-center" delay={0.24}>
            <GooglePlayBadge />
          </FadeUp>
        </div>
      </section>

      <LinearBridge />

      <section
        id="karakteristike"
        className="section-glow section-panel bg-[#0B0B0F] px-5 py-28 sm:px-8 lg:py-36"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-[11px] font-bold leading-none tracking-[0.22em] text-[#A7B5FF]">
              KARAKTERISTIKE
            </p>
            <h2 className="mt-5 bg-gradient-to-r from-[#F5F5F7] to-[#A8A8AF] bg-clip-text text-[36px] font-bold leading-tight text-transparent sm:text-[46px]">
              Sve što treba da posao ne pobegne.
            </h2>
          </Reveal>

          <div className="mt-18 space-y-28 lg:mt-20 lg:space-y-32">
            <Reveal>
              <section className="feature-showcase grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
                <div className="max-w-xl">
                  <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#A7B5FF]">
                    {featureCopy[0].eyebrow}
                  </p>
                  <h3 className="mt-4 bg-gradient-to-r from-white to-[#B8BCC8] bg-clip-text text-[32px] font-bold leading-tight text-transparent sm:text-[38px]">
                    {featureCopy[0].title}
                  </h3>
                  <p className="mt-5 text-base leading-7 text-[#8F95A3]">
                    {featureCopy[0].text}
                  </p>
                </div>
                <WorkPhones />
              </section>
            </Reveal>

            <Reveal delay={0.08}>
              <section className="feature-showcase grid gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:items-center lg:gap-16">
                <div className="lg:order-2 lg:ml-auto lg:max-w-xl">
                  <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#A7B5FF]">
                    {featureCopy[1].eyebrow}
                  </p>
                  <h3 className="mt-4 bg-gradient-to-r from-white to-[#B8BCC8] bg-clip-text text-[32px] font-bold leading-tight text-transparent sm:text-[38px]">
                    {featureCopy[1].title}
                  </h3>
                  <p className="mt-5 text-base leading-7 text-[#8F95A3]">
                    {featureCopy[1].text}
                  </p>
                </div>
                <div className="lg:order-1">
                  <MoneyPhones />
                </div>
              </section>
            </Reveal>
          </div>
        </div>
      </section>

      <LinearBridge className="linear-bridge-soft" />

      <section
        id="o-aplikaciji"
        className="section-panel px-5 py-28 text-center sm:px-8 lg:py-36"
      >
        <Reveal className="mx-auto max-w-[760px]">
          <h2 className="text-[34px] font-bold leading-tight text-[#F5F5F7] sm:text-[40px]">
            <span className="bg-gradient-to-r from-[#F5F5F7] to-[#A8A8AF] bg-clip-text text-transparent">
              Radi svuda. Čak i kad nema mreže.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-[680px] text-lg font-normal leading-8 text-[#7E7E86]">
            Podaci se čuvaju lokalno na vašem telefonu kako biste mogli da
            radite u podrumu, radionici ili na terenu bez interneta. Čim se
            povežete, sve se bezbedno sinhronizuje sa cloud-om.
          </p>
        </Reveal>
      </section>

      <LinearBridge className="linear-bridge-blue" />

      <section
        id="cena"
        className="section-glow section-panel bg-[#20232D]/45 px-5 py-28 sm:px-8 lg:py-36"
      >
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-24">
          <Reveal>
            <p className="font-mono text-[11px] font-bold leading-none tracking-[0.22em] text-[#A7B5FF]">
              PROBAJTE BESPLATNO
            </p>
            <h2 className="mt-5 max-w-[520px] bg-gradient-to-r from-[#F5F5F7] to-[#A8A8AF] bg-clip-text text-[34px] font-bold leading-tight text-transparent sm:text-[40px]">
              Prva 3 posla su na naš račun.
            </h2>
            <p className="mt-6 max-w-[520px] text-base font-normal leading-7 text-[#7E7E86]">
              Preuzmite aplikaciju i testirajte eTefter bez ikakvih obaveza.
              Prva 3 posla i 3 klijenta su potpuno besplatni, kako biste se
              uverili da je ovo pravi alat za vas. Bez skrivenih troškova i bez
              unosa kartice.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <PricingOffer />
          </Reveal>
        </div>
      </section>

      <LinearBridge />

      <section className="section-panel bg-[#0B0B0F] px-5 py-28 sm:px-8 lg:py-36">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-[11px] font-bold leading-none tracking-[0.22em] text-[#A7B5FF]">
              ISKUSTVA KORISNIKA
            </p>
            <h2 className="mt-5 bg-gradient-to-r from-[#F5F5F7] to-[#A8A8AF] bg-clip-text text-[34px] font-bold leading-tight text-transparent sm:text-[40px]">
              Napravljeno za ljude koji rade na terenu.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={item.author} delay={index * 0.08}>
                <figure className="h-full border-t border-white/10 pt-6 text-left">
                  <blockquote className="text-lg font-medium leading-8 text-[#F5F5F7]/92">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-8">
                    <p className="text-sm font-bold text-[#F5F5F7]">
                      {item.author}
                    </p>
                    <p className="mt-1 text-sm text-[#7E7E86]">{item.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <footer className="px-5 py-8 text-xs text-[#7E7E86] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>eTefter © 2026.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-[#F5F5F7]">
              Podrška
            </a>
            <a href="#" className="transition-colors hover:text-[#F5F5F7]">
              Privatnost
            </a>
            <a href="#" className="transition-colors hover:text-[#F5F5F7]">
              Twitter / X
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
