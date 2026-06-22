import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const DELETE_REQUEST_URL =
  "mailto:podrska@etefter.app?subject=Zahtev%20za%20brisanje%20eTefter%20naloga&body=Pozdrav%2C%0A%0AZelim%20da%20obrisem%20svoj%20eTefter%20nalog%20i%20povezane%20podatke.%0A%0AEmail%20naloga%3A%20%0AKorisnicko%20ime%20(opciono)%3A%20%0A%0AHvala.";

export const metadata: Metadata = {
  title: "Brisanje naloga | eTefter",
  description:
    "Uputstvo za podnošenje zahteva za brisanje eTefter naloga i povezanih podataka.",
};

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

function DeleteSection({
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

export default function DeleteAccountPage() {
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
            <Link href="/en/delete-account" hrefLang="en" className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#A7B5FF] transition-colors hover:text-white">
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
              Brisanje naloga i podataka
            </h1>
            <p className="mt-6 max-w-[700px] text-base leading-8 text-[#8F919B] sm:text-lg">
              Na ovoj stranici možete saznati kako da zatražite trajno brisanje
              svog eTefter naloga i podataka povezanih sa njim.
            </p>
          </div>

          <article className="rounded-[28px] border border-white/[0.07] bg-[#111218]/80 px-6 py-8 shadow-[0_30px_100px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)] sm:px-10 sm:py-11">
            <div className="mb-10 space-y-4 text-[15px] leading-7 text-[#92949D] sm:text-base sm:leading-8">
              <p>
                <strong className="font-semibold text-[#E4E4E8]">Poslednje ažuriranje:</strong>{" "}
                21. mart 2026.
              </p>
              <p>
                Brisanje naloga je trajno. Nakon završetka postupka nalog i
                podaci obuhvaćeni zahtevom ne mogu se vratiti.
              </p>
            </div>

            <DeleteSection title="1. Kako da zatražite brisanje naloga">
              <p>
                Pošaljite zahtev sa email adrese povezane sa vašim eTefter
                nalogom na{" "}
                <a
                  href="mailto:podrska@etefter.app"
                  className="text-[#B9C3FF] underline decoration-[#A7B5FF]/35 underline-offset-4 transition-colors hover:text-white"
                >
                  podrska@etefter.app
                </a>
                .
              </p>
              <p>U poruci navedite:</p>
              <List
                items={[
                  "naslov poruke: „Zahtev za brisanje eTefter naloga“",
                  "email adresu povezanu sa nalogom",
                  "korisničko ime, ako je dostupno",
                ]}
              />
              <a
                href={DELETE_REQUEST_URL}
                className="shine-button mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-[#1B1D26] transition hover:bg-[#F5F5F7]"
              >
                Pošalji zahtev za brisanje
              </a>
            </DeleteSection>

            <DeleteSection title="2. Potvrda identiteta">
              <p>
                Radi zaštite naloga možemo zatražiti dodatnu potvrdu da zahtev
                šalje vlasnik naloga. Nikada nemojte slati lozinku, podatke
                platne kartice ili druge osetljive podatke putem emaila.
              </p>
            </DeleteSection>

            <DeleteSection title="3. Podaci koji se brišu">
              <p>Po potvrdi zahteva brišu se podaci povezani sa nalogom, uključujući:</p>
              <List
                items={[
                  "korisnički nalog i podatke profila",
                  "podatke o klijentima i kontaktima",
                  "poslove, statuse, napomene i stavke računa",
                  "evidenciju uplata, troškova i dugovanja",
                  "slike pre i posle posla i logo firme",
                  "podatke firme i druge fajlove sačuvane uz nalog",
                ]}
              />
            </DeleteSection>

            <DeleteSection title="4. Podaci koji mogu biti privremeno zadržani">
              <p>
                Ograničeni podaci mogu biti zadržani kada je to neophodno radi
                poštovanja zakonskih obaveza, sprečavanja zloupotrebe,
                rešavanja sporova ili zaštite bezbednosti sistema.
              </p>
              <p>
                Takvi podaci čuvaju se samo u potrebnom obimu i tokom perioda
                koji zahtevaju važeći propisi ili opravdana bezbednosna svrha,
                nakon čega se brišu ili anonimizuju.
              </p>
            </DeleteSection>

            <DeleteSection title="5. Rok za obradu zahteva">
              <p>
                Nakon uspešne potvrde vlasništva, zahtev ćemo obraditi u
                najkraćem razumnom roku, najkasnije u roku od 30 dana. O
                završetku postupka dobićete potvrdu putem emaila.
              </p>
            </DeleteSection>

            <DeleteSection title="6. Pretplata na Google Play prodavnici">
              <p>
                Brisanje eTefter naloga ne otkazuje automatski aktivnu
                pretplatu. Ako imate pretplatu, otkažite je zasebno kroz Google
                Play nalog pre ili nakon slanja zahteva za brisanje.
              </p>
            </DeleteSection>

            <DeleteSection title="7. Brisanje pojedinačnih podataka">
              <p>
                Ako ne želite da obrišete ceo nalog, pojedinačne klijente,
                poslove, uplate, troškove, slike i druge zapise možete ukloniti
                direktno unutar aplikacije.
              </p>
            </DeleteSection>

            <DeleteSection title="8. Kontakt">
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
            </DeleteSection>
          </article>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] px-5 py-8 text-xs text-[#7E7E86] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <p>eTefter © 2026.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privatnost
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Uslovi korišćenja
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
