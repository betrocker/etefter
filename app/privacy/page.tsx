import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Politika privatnosti | eTefter",
  description:
    "Saznajte koje podatke aplikacija eTefter koristi, zašto ih koristi i kako se podaci obrađuju.",
};

const dataItems = [
  "podaci o korisničkom nalogu",
  "korisničko ime",
  "email adresa",
  "podaci o klijentima",
  "ime i prezime klijenta",
  "broj telefona",
  "adresa",
  "napomene",
  "podaci o poslovima",
  "naziv i opis posla",
  "datum i status posla",
  "cena, troškovi, uplate i dugovanja",
  "stavke računa",
  "slike pre i posle posla",
  "podaci firme",
  "naziv firme",
  "logo firme",
  "adresa, telefon, PIB, matični broj i broj računa",
];

const usageItems = [
  "pregled i upravljanje klijentima",
  "vođenje poslova i statusa",
  "evidenciju uplata, troškova i dugovanja",
  "generisanje PDF računa",
  "prikaz i čuvanje slika posla",
  "slanje lokalnih podsetnika za zakazane poslove",
];

const serviceItems = [
  "autentifikaciju korisnika",
  "čuvanje podataka i fajlova",
  "obradu pretplate i kupovine u aplikaciji",
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5 pl-5 text-[15px] leading-7 text-[#A8A8AF] marker:text-[#A7B5FF] sm:text-base">
      {items.map((item) => (
        <li key={item} className="pl-2">
          {item}
        </li>
      ))}
    </ul>
  );
}

function PolicySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-white/[0.07] py-9 first:border-t-0 first:pt-0 sm:py-11">
      <h2 className="bg-gradient-to-r from-white to-[#B8BCC8] bg-clip-text text-[22px] font-semibold tracking-[-0.025em] text-transparent sm:text-[24px]">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-7 text-[#92949D] sm:text-base sm:leading-8">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#0B0B0F] text-[#F5F5F7]">
      <header className="border-b border-white/[0.07] bg-[#0B0B0F]/85 px-5 py-4 backdrop-blur-xl sm:px-8">
        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[18px] font-semibold leading-none"
            aria-label="eTefter početna"
          >
            <span className="relative size-7 overflow-hidden rounded-[7px]">
              <Image
                src="/etefter-logo-3d.png"
                alt=""
                width={34}
                height={34}
                className="absolute left-1/2 top-1/2 size-[34px] max-w-none -translate-x-1/2 -translate-y-1/2"
              />
            </span>
            <span>eTefter</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/en/privacy" hrefLang="en" className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#A7B5FF] transition-colors hover:text-white">
              EN
            </Link>
            <Link href="/" className="text-sm text-[#8F919B] transition-colors hover:text-white">
              ← Nazad na početnu
            </Link>
          </div>
        </nav>
      </header>

      <section className="relative overflow-hidden px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[430px] w-[900px] max-w-[110vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(105,124,255,0.16),transparent_66%)]"
        />
        <div className="relative mx-auto max-w-[780px]">
          <div className="mb-14 sm:mb-18">
            <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-[#A7B5FF]">
              eTefter
            </p>
            <h1 className="mt-5 bg-gradient-to-r from-white to-[#A8A8AF] bg-clip-text text-[42px] font-bold leading-[1.08] tracking-[-0.04em] text-transparent sm:text-[56px]">
              Politika privatnosti
            </h1>
            <p className="mt-6 max-w-[700px] text-base leading-8 text-[#8F919B] sm:text-lg">
              Ova stranica objašnjava koje podatke aplikacija eTefter koristi,
              zašto ih koristi i kako se ti podaci obrađuju tokom korišćenja
              aplikacije.
            </p>
          </div>

          <article className="rounded-[28px] border border-white/[0.07] bg-[#111218]/80 px-6 py-8 shadow-[0_30px_100px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)] sm:px-10 sm:py-11">
            <div className="mb-10 space-y-4 text-[15px] leading-7 text-[#92949D] sm:text-base sm:leading-8">
              <p>
                <strong className="font-semibold text-[#E4E4E8]">
                  Poslednje ažuriranje:
                </strong>{" "}
                21. mart 2026.
              </p>
              <p>
                Aplikacija <strong className="font-semibold text-[#E4E4E8]">eTefter</strong>{" "}
                služi za vođenje klijenata, poslova, uplata, dugovanja, slika
                pre i posle posla, podataka firme i generisanje PDF računa.
              </p>
              <p>Korišćenjem aplikacije prihvatate ovu Politiku privatnosti.</p>
            </div>

            <PolicySection title="1. Koje podatke aplikacija prikuplja">
              <p>Aplikacija može da čuva sledeće podatke koje korisnik sam unosi:</p>
              <List items={dataItems} />
            </PolicySection>

            <PolicySection title="2. Kako se podaci koriste">
              <p>Podaci se koriste isključivo radi rada funkcionalnosti aplikacije, uključujući:</p>
              <List items={usageItems} />
            </PolicySection>

            <PolicySection title="3. Kamera i galerija">
              <p>Aplikacija može koristiti:</p>
              <List
                items={[
                  "kameru, za fotografisanje slika pre i posle posla",
                  "galeriju, za izbor postojećih slika i loga firme",
                ]}
              />
              <p>
                eTefter koristi ove dozvole samo kada korisnik sam pokrene
                akciju dodavanja slike ili loga.
              </p>
            </PolicySection>

            <PolicySection title="4. Notifikacije">
              <p>
                Aplikacija može slati lokalne podsetnike vezane za poslove i
                zakazane termine. Notifikacije se koriste isključivo za
                funkcionalnost aplikacije i mogu se isključiti u podešavanjima.
              </p>
            </PolicySection>

            <PolicySection title="5. Deljenje i pristup podacima">
              <p>Podaci korisnika se ne prodaju trećim stranama.</p>
              <p>
                Podaci se koriste samo za potrebe rada aplikacije i usluga
                neophodnih za njeno funkcionisanje.
              </p>
              <p>Aplikacija može koristiti spoljne servise za:</p>
              <List items={serviceItems} />
            </PolicySection>

            <PolicySection title="6. Čuvanje podataka">
              <p>
                Podaci se mogu čuvati lokalno na uređaju i/ili u bezbednim
                cloud servisima koji omogućavaju rad aplikacije.
              </p>
              <p>Korisnik je odgovoran za tačnost podataka koje unosi u aplikaciju.</p>
            </PolicySection>

            <PolicySection title="7. Bezbednost">
              <p>
                eTefter preduzima razumne mere da zaštiti podatke korisnika, ali
                nijedan sistem prenosa i čuvanja podataka ne može biti apsolutno
                garantovano bezbedan.
              </p>
            </PolicySection>

            <PolicySection title="8. Brisanje podataka">
              <p>Korisnik može obrisati pojedinačne podatke unutar aplikacije.</p>
              <p>
                Za dodatna pitanja u vezi sa podacima i njihovim uklanjanjem,
                korisnik može kontaktirati podršku.
              </p>
            </PolicySection>

            <PolicySection title="9. Deca">
              <p>
                Aplikacija nije namenjena deci mlađoj od 13 godina i svesno ne
                prikuplja njihove podatke.
              </p>
            </PolicySection>

            <PolicySection title="10. Izmene politike privatnosti">
              <p>
                Ova politika može biti povremeno ažurirana. Nastavak korišćenja
                aplikacije nakon izmene smatra se prihvatanjem nove verzije
                politike.
              </p>
            </PolicySection>

            <PolicySection title="11. Kontakt">
              <div className="rounded-2xl border border-[#A7B5FF]/15 bg-[#A7B5FF]/[0.055] p-5 sm:p-6">
                <p className="font-semibold text-[#E4E4E8]">eTefter podrška</p>
                <p className="mt-1">
                  Email:{" "}
                  <a
                    href="mailto:podrska@etefter.app"
                    className="text-[#B9C3FF] underline decoration-[#A7B5FF]/35 underline-offset-4 transition-colors hover:text-white"
                  >
                    podrska@etefter.app
                  </a>
                </p>
              </div>
            </PolicySection>
          </article>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] px-5 py-8 text-xs text-[#7E7E86] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <p>eTefter © 2026.</p>
          <div className="flex gap-6">
            <Link href="/terms" className="transition-colors hover:text-white">
              Uslovi korišćenja
            </Link>
            <Link href="/" className="transition-colors hover:text-white">
              Početna
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
