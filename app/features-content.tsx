import Image from "next/image";
import Link from "next/link";
import { GooglePlayBadge } from "./google-play-badge";
import { PhoneFrame } from "./phone-frame";
import type { Locale } from "./page";

const copy = {
  sr: {
    metaLabel: "FUNKCIONALNOSTI I GESTOVI",
    title: "Manje tapkanja. Više završenog posla.",
    intro: "eTefter je napravljen za rad jednom rukom, često u pokretu. Najvažnije informacije su odmah vidljive, a pretraga, gestovi i brze akcije skraćuju put do svakog zapisa.",
    back: "Početna",
    language: "EN",
    languageAria: "Switch to English",
    sections: [
      {
        label: "01 · DNEVNI PREGLED",
        title: "Dan počinje odgovorom na pitanje: šta je sledeće?",
        text: "Početni ekran na jednom mestu spaja današnje poslove, dugovanja, naredne obaveze i skorašnje aktivnosti. Sekcije možeš da sklopiš kada ti nisu potrebne.",
        bullets: ["današnji i naredni poslovi", "otvorena dugovanja", "sklopive sekcije bez vizuelnog nereda"],
        images: ["/screens/overview.jpg", "/screens/quick-actions.jpg"],
        alts: ["Dnevni pregled u eTefter aplikaciji.", "Meni brzih akcija u eTefter aplikaciji."],
      },
      {
        label: "02 · QUICK FIND I NAVIGACIJA",
        title: "Do klijenta ili posla bez kopanja kroz menije.",
        text: "Quick Find pretražuje poslove, klijente i dugovanja dok kucaš. Možeš i odmah da pređeš na Home, Jobs, Clients ili Debts — bez vraćanja kroz više ekrana.",
        bullets: ["pretraga poslova, klijenata i dugovanja", "direktan prelazak na pronađeni zapis", "brza navigacija između četiri glavne oblasti"],
        images: ["/screens/quick-find.jpg"],
        alts: ["Quick Find pretraga i navigacija u eTefter aplikaciji."],
      },
      {
        label: "03 · KALENDAR I BRZO ZAKAZIVANJE",
        title: "Slobodan termin vidiš pre nego što obećaš datum.",
        text: "Kalendar prikazuje zakazane poslove po danima i omogućava da odmah rezervišeš novi termin. Promeni mesec, izaberi datum i pokreni Schedule job bez ponovnog traženja dana u formularu.",
        bullets: ["pregled zakazanih dana po mesecu", "poslovi za izabrani datum ispod kalendara", "brzo zakazivanje direktno za izabrani dan"],
        images: ["/screens/calendar.jpg"],
        alts: ["Kalendar i brzo zakazivanje posla u eTefter aplikaciji."],
      },
      {
        label: "04 · SWIPE AKCIJE ZA POSLOVE",
        title: "Završi, odloži ili obriši posao bez otvaranja detalja.",
        text: "Prevuci ili izaberi posao da otvoriš akcije prilagođene listi poslova. Izabrana stavka je jasno označena, a komande ostaju pri dnu ekrana i lako su dostupne palcem.",
        bullets: ["Finish za završavanje posla", "Postpone za brzo odlaganje", "Delete za uklanjanje zapisa"],
        images: ["/screens/jobs-select.jpg"],
        alts: ["Akcije Finish, Postpone i Delete za izabrani posao."],
      },
      {
        label: "05 · SWIPE AKCIJE ZA KLIJENTE",
        title: "Poziv, izmena i brisanje ostaju uz izabranog klijenta.",
        text: "Akcije za klijenta ne mešaju se sa akcijama za posao. Izaberi klijenta i odmah pozovi broj, izmeni podatke ili ukloni zapis.",
        bullets: ["Contact za direktan poziv", "Edit za izmenu kontakta", "Delete za uklanjanje klijenta"],
        images: ["/screens/client-actions.jpg"],
        alts: ["Akcije Contact, Edit i Delete za izabranog klijenta."],
      },
      {
        label: "06 · SWIPE AKCIJE ZA DUGOVANJA",
        title: "Od podsetnika do naplate bez traženja klijenta.",
        text: "Izaberi dugovanje i odmah odluči sledeći korak: pozovi klijenta, pošalji podsetnik ili evidentiraj naplatu. Iznos i posao ostaju vidljivi dok biraš akciju.",
        bullets: ["Call za poziv dužniku", "Remind za slanje podsetnika", "Charge za evidentiranje naplate"],
        images: ["/screens/debt-actions.jpg"],
        alts: ["Akcije Call, Remind i Charge za izabrano dugovanje."],
      },
      {
        label: "07 · POSAO, RAČUN I NAPLATA",
        title: "Ceo posao, od opisa do profita, u jednom zapisu.",
        text: "Detalj posla povezuje termin, status, opis, stavke računa, uplate, troškove i fotografije. Ne moraš da vodiš paralelnu tabelu samo da bi znao koliko je posao stvarno vredeo.",
        bullets: ["stavke i ukupan iznos računa", "plaćeno, troškovi, dugovanje i profit", "uplate, troškovi i slike uz isti posao"],
        images: ["/screens/job-detail.jpg", "/screens/debts.jpg"],
        alts: ["Detalj posla, račun i finansije u eTefter aplikaciji.", "Pregled dugovanja u eTefter aplikaciji."],
      },
      {
        label: "08 · PODEŠAVANJA PO MERI",
        title: "Firma, izgled i jezik podešavaju se jednom — i ostaju svuda.",
        text: "Podaci firme automatski se koriste u računima i dokumentima. Izaberi svetlu, tamnu ili automatsku temu i promeni jezik interfejsa kada ti odgovara.",
        bullets: ["podaci firme za račune i dokumente", "Light, Dark ili Automatic tema", "srpski, engleski, nemački, francuski i španski"],
        images: ["/screens/company-details.jpg", "/screens/app-theme.jpg", "/screens/app-language.jpg"],
        alts: ["Podešavanje podataka firme.", "Izbor teme aplikacije.", "Izbor jezika aplikacije."],
      },
    ],
    moreLabel: "JOŠ U APLIKACIJI",
    moreTitle: "Sitnice koje čine alat kompletnim.",
    more: [
      { title: "Fotografije pre i posle", text: "Sačuvaj dokaz stanja i završenog rada direktno uz posao." },
      { title: "PDF račun", text: "Generiši pregledan dokument iz već unetih podataka, bez ponovnog kucanja." },
      { title: "Lokalni podsetnici", text: "Dobij obaveštenje za zakazane poslove i termine koje ne želiš da propustiš." },
      { title: "Offline rad", text: "Nastavi da radiš bez signala; podaci se sinhronizuju kada se veza vrati." },
    ],
    ctaTitle: "Najlakše je kada ga probaš na svom sledećem poslu.",
    ctaText: "Prva 3 posla i 3 klijenta su besplatni. Bez kartice i bez obaveze.",
    downloadAria: "Preuzmite eTefter na Google Play prodavnici",
    privacy: "Privatnost",
    terms: "Uslovi korišćenja",
  },
  en: {
    metaLabel: "FEATURES AND GESTURES",
    title: "Fewer taps. More finished work.",
    intro: "eTefter is designed for one-handed use, often while you're on the move. Important information is visible immediately, while search, gestures and quick actions shorten the path to every record.",
    back: "Home",
    language: "SR",
    languageAria: "Prebaci na srpski",
    sections: [
      {
        label: "01 · DAY OVERVIEW",
        title: "Start the day by answering one question: what's next?",
        text: "The home screen brings together today's jobs, outstanding payments, upcoming work and recent activity. Collapse sections you don't need right now.",
        bullets: ["today's and upcoming jobs", "outstanding payments", "collapsible sections without visual clutter"],
        images: ["/screens/overview.jpg", "/screens/quick-actions.jpg"],
        alts: ["Day overview in the eTefter app.", "Quick actions menu in the eTefter app."],
      },
      {
        label: "02 · QUICK FIND AND NAVIGATION",
        title: "Reach a client or job without digging through menus.",
        text: "Quick Find searches jobs, clients and debts as you type. You can also jump directly to Home, Jobs, Clients or Debts without stepping back through multiple screens.",
        bullets: ["search jobs, clients and debts", "jump directly to the matching record", "quick navigation across four main areas"],
        images: ["/screens/quick-find.jpg"],
        alts: ["Quick Find search and navigation in the eTefter app."],
      },
      {
        label: "03 · CALENDAR AND QUICK SCHEDULING",
        title: "See a free date before you promise it.",
        text: "The calendar shows scheduled jobs by day and lets you book a new one immediately. Change the month, choose a date and start Schedule job without finding the date again in a form.",
        bullets: ["monthly overview of scheduled dates", "jobs for the selected date below the calendar", "quick scheduling directly for the chosen day"],
        images: ["/screens/calendar.jpg"],
        alts: ["Calendar and quick job scheduling in the eTefter app."],
      },
      {
        label: "04 · SWIPE ACTIONS FOR JOBS",
        title: "Finish, postpone or delete without opening job details.",
        text: "Swipe or select a job to reveal actions tailored to the jobs list. The selected row is clearly highlighted and commands remain within thumb reach at the bottom.",
        bullets: ["Finish to complete a job", "Postpone to quickly move it", "Delete to remove the record"],
        images: ["/screens/jobs-select.jpg"],
        alts: ["Finish, Postpone and Delete actions for a selected job."],
      },
      {
        label: "05 · SWIPE ACTIONS FOR CLIENTS",
        title: "Call, edit and delete stay with the selected client.",
        text: "Client actions are kept separate from job actions. Select a client to call them, update their information or remove the record.",
        bullets: ["Contact for a direct call", "Edit to update contact details", "Delete to remove the client"],
        images: ["/screens/client-actions.jpg"],
        alts: ["Contact, Edit and Delete actions for a selected client."],
      },
      {
        label: "06 · SWIPE ACTIONS FOR DEBTS",
        title: "Go from reminder to payment without finding the client again.",
        text: "Select a debt and choose the next step immediately: call the client, send a reminder or record payment. The amount and related job stay visible while you act.",
        bullets: ["Call to reach the debtor", "Remind to send a payment reminder", "Charge to record collection"],
        images: ["/screens/debt-actions.jpg"],
        alts: ["Call, Remind and Charge actions for a selected debt."],
      },
      {
        label: "07 · JOB, INVOICE AND PAYMENT",
        title: "The entire job, from description to profit, in one record.",
        text: "A job detail connects its schedule, status, description, invoice items, payments, expenses and photos. You don't need a parallel spreadsheet just to know what the work was worth.",
        bullets: ["invoice items and total", "paid, expenses, outstanding and profit", "payments, expenses and photos attached to the job"],
        images: ["/screens/job-detail.jpg", "/screens/debts.jpg"],
        alts: ["Job detail, invoice and finances in the eTefter app.", "Outstanding payments in the eTefter app."],
      },
      {
        label: "08 · SETTINGS THAT FIT",
        title: "Set up your company, appearance and language once.",
        text: "Company details automatically flow into invoices and documents. Choose a light, dark or automatic theme and switch the interface language whenever needed.",
        bullets: ["company details for invoices and documents", "Light, Dark or Automatic theme", "Serbian, English, German, French and Spanish"],
        images: ["/screens/company-details.jpg", "/screens/app-theme.jpg", "/screens/app-language.jpg"],
        alts: ["Company details settings.", "App theme selection.", "App language selection."],
      },
    ],
    moreLabel: "ALSO IN THE APP",
    moreTitle: "Small details that make a complete tool.",
    more: [
      { title: "Before and after photos", text: "Keep a visual record of the initial state and finished work with the job." },
      { title: "PDF invoice", text: "Generate a clear document from information you've already entered." },
      { title: "Local reminders", text: "Get notified about scheduled jobs and appointments you don't want to miss." },
      { title: "Offline work", text: "Keep working without a signal; data syncs when your connection returns." },
    ],
    ctaTitle: "The easiest way to understand it is on your next job.",
    ctaText: "Your first 3 jobs and 3 clients are free. No card and no commitment.",
    downloadAria: "Get eTefter on Google Play",
    privacy: "Privacy",
    terms: "Terms of use",
  },
} as const;

function ScreenStack({ images, alts }: { images: readonly string[]; alts: readonly string[] }) {
  return (
    <div className={`features-screen-stage ${images.length > 1 ? "features-screen-pair" : ""} ${images.length > 2 ? "features-screen-triple" : ""}`}>
      {images.map((src, index) => (
        <PhoneFrame key={src} src={src} alt={alts[index]} className={`features-phone features-phone-${index + 1}`} />
      ))}
    </div>
  );
}

export function FeaturesPage({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const isEnglish = locale === "en";

  return (
    <main lang={locale} className="things-refresh min-h-screen bg-[#15161C] text-[#F5F5F7]">
      <header className="border-b border-white/[0.07] bg-[#15161C]/88 px-5 py-4 backdrop-blur-xl sm:px-8">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link href={isEnglish ? "/en" : "/"} className="flex items-center gap-2.5 text-[18px] font-semibold leading-none" aria-label={isEnglish ? "eTefter home" : "eTefter početna"}>
            <span className="relative size-7 overflow-hidden rounded-[7px]">
              <Image src="/etefter-logo-3d.png" alt="" width={34} height={34} className="absolute left-1/2 top-1/2 size-[34px] max-w-none -translate-x-1/2 -translate-y-1/2" />
            </span>
            <span>eTefter</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href={isEnglish ? "/features" : "/en/features"} hrefLang={isEnglish ? "sr" : "en"} aria-label={text.languageAria} className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#A7B5FF] transition-colors hover:text-white">{text.language}</Link>
            <Link href={isEnglish ? "/en" : "/"} className="text-sm text-[#8F919B] transition-colors hover:text-white">← {text.back}</Link>
          </div>
        </nav>
      </header>

      <section className="features-hero relative overflow-hidden px-5 pb-24 pt-20 text-center sm:px-8 sm:pb-32 sm:pt-28">
        <div className="relative mx-auto max-w-4xl">
          <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-[#A7B5FF]">{text.metaLabel}</p>
          <h1 className="mx-auto mt-5 max-w-[850px] text-[42px] font-bold leading-[1.06] tracking-[-0.045em] text-[#F7F7FA] sm:text-[58px]">{text.title}</h1>
          <p className="mx-auto mt-6 max-w-[680px] text-base leading-8 text-[#9396A1] sm:text-lg">{text.intro}</p>
        </div>
      </section>

      <div className="bg-[#15161C] px-5 sm:px-8">
        <div className="mx-auto max-w-6xl divide-y divide-white/[0.07]">
          {text.sections.map((section, index) => (
            <section key={section.label} className="grid gap-14 py-24 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-32">
              <div className={index % 2 ? "lg:order-2" : ""}>
                <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#A7B5FF]">{section.label}</p>
                <h2 className="mt-5 text-[32px] font-bold leading-tight tracking-[-0.04em] text-[#F2F2F5] sm:text-[40px]">{section.title}</h2>
                <p className="mt-5 text-base leading-8 text-[#92949D]">{section.text}</p>
                <ul className="mt-7 space-y-3">
                  {section.bullets.map((bullet) => <li key={bullet} className="flex gap-3 text-sm leading-6 text-[#B2B4BC]"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#A7B5FF]" />{bullet}</li>)}
                </ul>
              </div>
              <div className={index % 2 ? "lg:order-1" : ""}><ScreenStack images={section.images} alts={section.alts} /></div>
            </section>
          ))}
        </div>
      </div>

      <section className="border-y border-white/[0.06] bg-[#101116] px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#A7B5FF]">{text.moreLabel}</p>
          <h2 className="mt-5 max-w-2xl text-[32px] font-bold leading-tight tracking-[-0.04em] text-[#F2F2F5] sm:text-[40px]">{text.moreTitle}</h2>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {text.more.map((item) => <div key={item.title} className="border-t border-white/[0.08] pt-5"><h3 className="font-semibold text-[#ECECF0]">{item.title}</h3><p className="mt-2 text-sm leading-6 text-[#858893]">{item.text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 text-center sm:px-8 lg:py-32">
        <h2 className="mx-auto max-w-2xl text-[32px] font-bold leading-tight tracking-[-0.04em] text-[#F2F2F5] sm:text-[42px]">{text.ctaTitle}</h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#92949D]">{text.ctaText}</p>
        <GooglePlayBadge locale={locale} ariaLabel={text.downloadAria} className="mt-7" />
      </section>

      <footer className="border-t border-white/[0.06] bg-[#101116] px-5 py-8 text-xs text-[#7E7E86] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4"><p>eTefter © 2026.</p><div className="flex gap-6"><Link href={isEnglish ? "/en/privacy" : "/privacy"} className="transition-colors hover:text-white">{text.privacy}</Link><Link href={isEnglish ? "/en/terms" : "/terms"} className="transition-colors hover:text-white">{text.terms}</Link></div></div>
      </footer>
    </main>
  );
}
