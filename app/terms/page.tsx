import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Uslovi korišćenja | eTefter",
  description:
    "Uslovi korišćenja aplikacije eTefter i osnovna prava i obaveze korisnika.",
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

function TermsSection({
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

export default function TermsPage() {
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
            <Link href="/en/terms" hrefLang="en" className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#A7B5FF] transition-colors hover:text-white">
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
              Uslovi korišćenja
            </h1>
            <p className="mt-6 max-w-[700px] text-base leading-8 text-[#8F919B] sm:text-lg">
              Ovi uslovi uređuju korišćenje aplikacije eTefter i definišu
              osnovna prava i obaveze korisnika prilikom upotrebe aplikacije.
            </p>
          </div>

          <article className="rounded-[28px] border border-white/[0.07] bg-[#111218]/80 px-6 py-8 shadow-[0_30px_100px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)] sm:px-10 sm:py-11">
            <div className="mb-10 space-y-4 text-[15px] leading-7 text-[#92949D] sm:text-base sm:leading-8">
              <p>
                <strong className="font-semibold text-[#E4E4E8]">Poslednje ažuriranje:</strong>{" "}
                21. mart 2026.
              </p>
              <p>
                Aplikacija <strong className="font-semibold text-[#E4E4E8]">eTefter</strong>{" "}
                omogućava vođenje klijenata, poslova, uplata, dugovanja, slika
                pre i posle posla, podataka firme i generisanje PDF računa.
              </p>
              <p>Korišćenjem aplikacije prihvatate ove Uslove korišćenja.</p>
            </div>

            <TermsSection title="1. Namena aplikacije">
              <p>
                eTefter je alat za internu organizaciju rada, evidenciju
                klijenata, poslova, naplate i prateće dokumentacije.
              </p>
              <p>
                Aplikacija je namenjena samostalnim majstorima, servisima i
                manjim poslovnim subjektima koji žele jednostavno vođenje
                svakodnevnih poslovnih aktivnosti.
              </p>
            </TermsSection>

            <TermsSection title="2. Korisnički nalog">
              <p>
                Korisnik je odgovoran za tačnost podataka koje unosi prilikom
                registracije i tokom korišćenja aplikacije.
              </p>
              <p>
                Korisnik je takođe odgovoran za čuvanje pristupa svom nalogu i
                za sve aktivnosti izvršene kroz taj nalog.
              </p>
            </TermsSection>

            <TermsSection title="3. Podaci koje korisnik unosi">
              <p>
                Korisnik samostalno unosi podatke o klijentima, poslovima,
                uplatama, troškovima, fotografijama, podacima firme i ostalim
                zapisima u okviru aplikacije.
              </p>
              <p>
                Korisnik snosi punu odgovornost za zakonitost, tačnost i sadržaj
                podataka koje unosi i koristi u aplikaciji.
              </p>
            </TermsSection>

            <TermsSection title="4. PDF računi i dokumenti">
              <p>
                eTefter omogućava generisanje PDF računa i drugih radnih
                dokumenata na osnovu podataka koje korisnik unese.
              </p>
              <p>
                Korisnik je odgovoran da proveri ispravnost svih podataka na
                dokumentima pre njihove upotrebe, deljenja ili izdavanja trećim
                licima.
              </p>
              <p>
                eTefter ne garantuje usklađenost svakog generisanog dokumenta sa
                specifičnim zakonskim, poreskim ili računovodstvenim zahtevima
                koji mogu važiti za konkretnog korisnika.
              </p>
            </TermsSection>

            <TermsSection title="5. Pretplate i kupovine u aplikaciji">
              <p>
                Određene funkcionalnosti aplikacije mogu biti dostupne kroz
                plaćenu pretplatu ili probni period.
              </p>
              <p>
                Uslovi pretplate, trajanje probnog perioda, cena i obnova
                pretplate uređuju se kroz platforme za kupovinu unutar
                aplikacije i njihove važeće uslove.
              </p>
              <p>
                Korisnik je odgovoran za upravljanje svojom pretplatom kroz
                nalog prodavnice aplikacija koji koristi.
              </p>
            </TermsSection>

            <TermsSection title="6. Dozvole i funkcionalnosti uređaja">
              <p>Aplikacija može tražiti pristup određenim funkcijama uređaja, uključujući:</p>
              <List
                items={[
                  "kameru, za fotografisanje slika pre i posle posla",
                  "galeriju, za izbor postojećih slika i loga firme",
                  "notifikacije, za lokalne podsetnike i obaveštenja o poslovima",
                ]}
              />
              <p>
                Ove dozvole koriste se isključivo radi rada funkcionalnosti
                aplikacije i na osnovu akcija koje korisnik sam pokreće.
              </p>
            </TermsSection>

            <TermsSection title="7. Ograničenje odgovornosti">
              <p>
                eTefter se pruža po principu „kakav jeste“ i „kako je dostupan“,
                bez garancije da će raditi bez prekida, grešaka ili da će uvek
                odgovarati svim specifičnim poslovnim potrebama korisnika.
              </p>
              <p>
                U meri dozvoljenoj zakonom, eTefter ne snosi odgovornost za
                direktnu ili indirektnu štetu nastalu usled:
              </p>
              <List
                items={[
                  "netačno unetih podataka",
                  "grešaka korisnika pri korišćenju aplikacije",
                  "gubitka podataka usled spoljnog uzroka",
                  "prekida rada servisa trećih strana",
                  "nepravilne upotrebe generisanih dokumenata",
                ]}
              />
            </TermsSection>

            <TermsSection title="8. Zabranjena upotreba">
              <p>Korisniku nije dozvoljeno da koristi aplikaciju na način koji:</p>
              <List
                items={[
                  "krši važeće zakone i propise",
                  "ugrožava bezbednost sistema ili drugih korisnika",
                  "služi za unos nezakonitog, obmanjujućeg ili štetnog sadržaja",
                  "pokušava neovlašćeno pristupanje podacima ili funkcijama aplikacije",
                ]}
              />
            </TermsSection>

            <TermsSection title="9. Izmene aplikacije i uslova">
              <p>
                eTefter može povremeno menjati funkcionalnosti aplikacije, način
                rada, izgled i ove Uslove korišćenja.
              </p>
              <p>
                Nastavak korišćenja aplikacije nakon objave izmena smatra se
                prihvatanjem ažuriranih uslova.
              </p>
            </TermsSection>

            <TermsSection title="10. Prestanak korišćenja">
              <p>Korisnik može prestati da koristi aplikaciju u bilo kom trenutku.</p>
              <p>
                eTefter zadržava pravo da ograniči ili prekine pristup aplikaciji
                u slučaju zloupotrebe, kršenja ovih uslova ili tehničkih i
                bezbednosnih razloga.
              </p>
            </TermsSection>

            <TermsSection title="11. Kontakt">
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
            </TermsSection>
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
            <Link href="/" className="transition-colors hover:text-white">
              Početna
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
