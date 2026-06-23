import Image from "next/image";
import type { Metadata } from "next";
import { FadeUp, Reveal } from "./motion-primitives";
import { GooglePlayBadge } from "./google-play-badge";
import { PhoneFrame } from "./phone-frame";
import { PricingOffer } from "./pricing-offer";
import { createPageMetadata, SITE_URL } from "./seo";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export type Locale = "sr" | "en";

export const metadata: Metadata = createPageMetadata({
  title: "eTefter | Dnevni pregled poslova i naplate",
  description:
    "eTefter drži poslove, klijente, dugovanja, uplate i troškove u jednom preglednom toku za majstore, servise i male timove.",
  path: "/",
  locale: "sr",
  alternatePath: "/en",
});

const homepageCopy = {
  sr: {
    downloadAria: "Preuzmite eTefter na Google Play prodavnici",
    heroLabel: "POSAO · KLIJENTI · NAPLATA",
    heroTitle: "Savršenstvo u svakom zapisu.",
    heroText: "Evidencija klijenata, poslova i dugovanja za moderne majstore. Preuzmite aplikaciju i dovedite svoj posao u red.",
    featuresLabel: "KARAKTERISTIKE",
    featuresTitle: "Sve što treba da posao ide glatko.",
    features: [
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
    ],
    alts: {
      jobs: "Ekran eTefter aplikacije sa listom aktivnih poslova.",
      clients: "Ekran eTefter aplikacije sa listom klijenata.",
      debts: "Ekran eTefter aplikacije sa pregledom dugovanja.",
      jobDetail: "Ekran eTefter aplikacije sa detaljima posla, računom i naplatom.",
    },
    offlineTitle: "Radi svuda. Čak i kad nema mreže.",
    offlineText: "Podaci se čuvaju lokalno na vašem telefonu kako biste mogli da radite u podrumu, radionici ili na terenu bez interneta. Čim se povežete, sve se bezbedno sinhronizuje sa cloud-om.",
    pricingLabel: "PROBAJTE BESPLATNO",
    pricingTitle: "Prva 3 posla su na naš račun.",
    pricingText: "Preuzmite aplikaciju i testirajte eTefter bez ikakvih obaveza. Prva 3 posla i 3 klijenta su potpuno besplatni, kako biste se uverili da je ovo pravi alat za vas. Bez skrivenih troškova i bez unosa kartice.",
    testimonialsLabel: "ISKUSTVA KORISNIKA",
    testimonialsTitle: "Napravljeno za ljude koji rade na terenu.",
    testimonials: [
      {
        quote: "Pre eTeftera sam dugovanja tražio po porukama. Sada na kraju dana tačno znam ko je platio, šta je ostalo i koji posao je sledeći.",
        author: "Milan Petrović",
        role: "Vodoinstalater",
      },
      {
        quote: "Najviše mi znači što mogu da unesem posao odmah na terenu. Nema večernjeg prepisivanja iz beležnice i nema zaboravljenih uplata.",
        author: "Servis klima uređaja",
        role: "Samostalni majstor",
      },
      {
        quote: "Jednostavno je dovoljno da ga koristim svaki dan. Klijenti, poslovi i naplata su mi konačno na jednom mestu.",
        author: "Nikola Jovanović",
        role: "Elektro radovi",
      },
    ],
  },
  en: {
    downloadAria: "Get eTefter on Google Play",
    heroLabel: "JOBS · CLIENTS · PAYMENTS",
    heroTitle: "Every detail, perfectly recorded.",
    heroText: "Clients, jobs and outstanding payments for modern tradespeople. Get the app and bring order to your business.",
    featuresLabel: "FEATURES",
    featuresTitle: "Everything you need to keep work on track.",
    features: [
      {
        eyebrow: "ORGANIZATION",
        title: "Keep every active job under control.",
        text: "Track statuses, deadlines and notes for every job without digging through messages and scraps of paper. eTefter turns fieldwork chaos into a clear list of priorities.",
      },
      {
        eyebrow: "FINANCES",
        title: "Get paid for every job, without the awkwardness.",
        text: "A calm, clear view of every outstanding invoice. Send a client reminder with one tap and stay in control of your business.",
      },
    ],
    alts: {
      jobs: "eTefter app screen showing active jobs.",
      clients: "eTefter app screen showing clients.",
      debts: "eTefter app screen showing outstanding payments.",
      jobDetail: "eTefter app screen showing job details, invoice and payments.",
    },
    offlineTitle: "Works everywhere. Even when the network doesn't.",
    offlineText: "Your data is stored locally on your phone, so you can keep working in a basement, workshop or out in the field without internet access. Once you're connected, everything syncs securely to the cloud.",
    pricingLabel: "TRY IT FOR FREE",
    pricingTitle: "Your first 3 jobs are on us.",
    pricingText: "Download the app and try eTefter with no commitment. Your first 3 jobs and 3 clients are completely free, so you can see if it fits your work. No hidden costs and no card required.",
    testimonialsLabel: "CUSTOMER STORIES",
    testimonialsTitle: "Built for people who work in the field.",
    testimonials: [
      {
        quote: "Before eTefter, I searched through messages to find unpaid work. Now I know exactly who has paid, what is still outstanding and which job comes next.",
        author: "Milan Petrović",
        role: "Plumber",
      },
      {
        quote: "What matters most is being able to record a job immediately on site. No copying notes in the evening and no forgotten payments.",
        author: "Air conditioning service",
        role: "Independent tradesperson",
      },
      {
        quote: "It's simple enough to use every day. My clients, jobs and payments are finally in one place.",
        author: "Nikola Jovanović",
        role: "Electrical services",
      },
    ],
  },
} as const;

const appScreens = {
  jobs: "/screens/jobs.jpg",
  clients: "/screens/clients.jpg",
  debts: "/screens/debts.jpg",
  jobDetail: "/screens/job-detail.jpg",
};

function SoftwareApplicationJsonLd({ locale }: { locale: Locale }) {
  const isEnglish = locale === "en";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "eTefter",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Android",
    inLanguage: isEnglish ? "en" : "sr-Latn-RS",
    description: isEnglish
      ? "A business app for tradespeople to manage jobs, clients, outstanding payments, expenses and PDF invoices."
      : "Aplikacija za majstore i servise za vođenje poslova, klijenata, dugovanja, troškova i PDF računa.",
    url: `${SITE_URL}${isEnglish ? "/en" : "/"}`,
    downloadUrl:
      "https://play.google.com/store/apps/details?id=com.denis.tefter",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
      description: isEnglish
        ? "Free trial with the first 3 jobs and 3 clients."
        : "Besplatna proba za prva 3 posla i 3 klijenta.",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function AppIcon({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative block overflow-hidden rounded-[28px] shadow-[0_22px_70px_rgba(0,0,0,0.32)] ${className}`}
    >
      <Image
        src="/etefter-logo-3d-512.jpg"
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

function WorkPhones({ alts }: { alts: { jobs: string; clients: string } }) {
  return (
    <div className="phone-stage phone-stage-work">
      <PhoneFrame
        src={appScreens.jobs}
        alt={alts.jobs}
        className="phone-primary"
      />
      <PhoneFrame
        src={appScreens.clients}
        alt={alts.clients}
        className="phone-secondary"
      />
    </div>
  );
}

function MoneyPhones({ alts }: { alts: { debts: string; jobDetail: string } }) {
  return (
    <div className="phone-stage phone-stage-money">
      <PhoneFrame
        src={appScreens.debts}
        alt={alts.debts}
        className="phone-primary"
      />
      <PhoneFrame
        src={appScreens.jobDetail}
        alt={alts.jobDetail}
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

export function HomePage({ locale }: { locale: Locale }) {
  const copy = homepageCopy[locale];
  const isEnglish = locale === "en";

  return (
    <main lang={locale} className="things-refresh min-h-screen bg-[#15161C] font-sans text-[#F5F5F7]">
      <SoftwareApplicationJsonLd locale={locale} />
      <SiteHeader locale={locale} />

      <section className="things-hero relative overflow-hidden px-5 pb-24 pt-32 text-center sm:px-8 sm:pb-28 sm:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-[linear-gradient(180deg,rgba(21,22,28,0)_0%,rgba(18,19,25,0.72)_58%,rgba(16,17,22,1)_100%)]"
        />
        <div className="relative z-10 mx-auto max-w-4xl">
          <FadeUp>
            <AppIcon className="mx-auto mb-9 size-[120px] sm:size-[148px]" />
          </FadeUp>
          <FadeUp delay={0.08}>
            <p className="mb-5 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#A7B5FF] sm:text-[11px]">
              {copy.heroLabel}
            </p>
            <h1 className="mx-auto max-w-[900px] text-[44px] font-bold leading-[1.04] tracking-[-0.045em] text-[#F7F7FA] sm:text-[56px] md:text-[64px]">
              {copy.heroTitle}
            </h1>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="mx-auto mt-6 max-w-[600px] text-[18px] font-normal leading-8 text-[#7E7E86] sm:text-[20px]">
              {copy.heroText}
            </p>
          </FadeUp>
          <FadeUp className="mt-9 flex justify-center" delay={0.24}>
            <GooglePlayBadge locale={locale} ariaLabel={copy.downloadAria} eager />
          </FadeUp>
        </div>
      </section>

      <LinearBridge />

      <section
        id={isEnglish ? "features" : "karakteristike"}
        className="things-section things-section-deep section-panel px-5 py-28 sm:px-8 lg:py-40"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-[11px] font-bold leading-none tracking-[0.22em] text-[#A7B5FF]">
              {copy.featuresLabel}
            </p>
            <h2 className="mt-5 text-[36px] font-bold leading-tight tracking-[-0.035em] text-[#F2F2F5] sm:text-[46px]">
              {copy.featuresTitle}
            </h2>
          </Reveal>

          <div className="mt-18 space-y-32 lg:mt-24 lg:space-y-40">
            <Reveal>
              <section className="feature-showcase grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
                <div className="max-w-xl">
                  <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#A7B5FF]">
                    01 · {copy.features[0].eyebrow}
                  </p>
                  <h3 className="mt-4 bg-gradient-to-r from-white to-[#B8BCC8] bg-clip-text text-[32px] font-bold leading-tight text-transparent sm:text-[38px]">
                    {copy.features[0].title}
                  </h3>
                  <p className="mt-5 text-base leading-7 text-[#8F95A3]">
                    {copy.features[0].text}
                  </p>
                </div>
                <WorkPhones alts={copy.alts} />
              </section>
            </Reveal>

            <Reveal delay={0.08}>
              <section className="feature-showcase grid gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:items-center lg:gap-16">
                <div className="lg:order-2 lg:ml-auto lg:max-w-xl">
                  <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#A7B5FF]">
                    02 · {copy.features[1].eyebrow}
                  </p>
                  <h3 className="mt-4 bg-gradient-to-r from-white to-[#B8BCC8] bg-clip-text text-[32px] font-bold leading-tight text-transparent sm:text-[38px]">
                    {copy.features[1].title}
                  </h3>
                  <p className="mt-5 text-base leading-7 text-[#8F95A3]">
                    {copy.features[1].text}
                  </p>
                </div>
                <div className="lg:order-1">
                  <MoneyPhones alts={copy.alts} />
                </div>
              </section>
            </Reveal>
          </div>
        </div>
      </section>

      <LinearBridge className="linear-bridge-soft" />

      <section
        id={isEnglish ? "about" : "o-aplikaciji"}
        className="things-section things-section-calm section-panel px-5 py-28 text-center sm:px-8 lg:py-40"
      >
        <Reveal className="mx-auto max-w-[760px]">
          <h2 className="text-[34px] font-bold leading-tight text-[#F5F5F7] sm:text-[40px]">
            <span className="bg-gradient-to-r from-[#F5F5F7] to-[#A8A8AF] bg-clip-text text-transparent">
              {copy.offlineTitle}
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-[680px] text-lg font-normal leading-8 text-[#7E7E86]">
            {copy.offlineText}
          </p>
        </Reveal>
      </section>

      <LinearBridge className="linear-bridge-blue" />

      <section
        id={isEnglish ? "pricing" : "cena"}
        className="things-section things-section-price section-panel px-5 py-28 sm:px-8 lg:py-40"
      >
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-24">
          <Reveal>
            <p className="font-mono text-[11px] font-bold leading-none tracking-[0.22em] text-[#A7B5FF]">
              {copy.pricingLabel}
            </p>
            <h2 className="mt-5 max-w-[520px] bg-gradient-to-r from-[#F5F5F7] to-[#A8A8AF] bg-clip-text text-[34px] font-bold leading-tight text-transparent sm:text-[40px]">
              {copy.pricingTitle}
            </h2>
            <p className="mt-6 max-w-[520px] text-base font-normal leading-7 text-[#7E7E86]">
              {copy.pricingText}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <PricingOffer locale={locale} />
          </Reveal>
        </div>
      </section>

      <LinearBridge />

      <section className="things-section things-section-deep section-panel px-5 py-28 sm:px-8 lg:py-40">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-[11px] font-bold leading-none tracking-[0.22em] text-[#A7B5FF]">
              {copy.testimonialsLabel}
            </p>
            <h2 className="mt-5 bg-gradient-to-r from-[#F5F5F7] to-[#A8A8AF] bg-clip-text text-[34px] font-bold leading-tight text-transparent sm:text-[40px]">
              {copy.testimonialsTitle}
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {copy.testimonials.map((item, index) => (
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

      <SiteFooter locale={locale} />
    </main>
  );
}

export default function Home() {
  return <HomePage locale="sr" />;
}
