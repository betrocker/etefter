import Image from "next/image";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.denis.tefter";

const highlights = [
  {
    title: "Pregled poslova",
    text: "Vidi aktivne poslove, statuse, rokove i sledeće korake bez pretraživanja poruka.",
  },
  {
    title: "Dugovanja",
    text: "Klijenti, poslovi i iznosi ostaju povezani, pa nema traženja po porukama i beleškama.",
  },
  {
    title: "Aktivnosti",
    text: "Svaka uplata, trošak i završetak posla ostavlja trag koji možeš da proveriš kasnije.",
  },
];

const workflow = [
  "Unesi posao čim se dogovoriš sa klijentom.",
  "Prati status, rok, cenu, trošak i dugovanje kroz ceo tok.",
  "Dodaj uplatu ili trošak dok se dešava, bez večernjeg sravnjivanja.",
];

const quotes = [
  {
    quote:
      "Najveća vrednost eTeftera je što ujutru odmah vidim kome šta dugujem i ko meni još duguje.",
    author: "Servisni tim",
  },
  {
    quote:
      "Aplikacija je dovoljno jednostavna da je koristim svaki dan, ali dovoljno jasna da mi ne promakne naplata.",
    author: "Majstor na terenu",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fbfaf7] font-sans text-[#16171a]">
      <header className="bg-[#fbfaf7]/92 px-5 backdrop-blur-xl sm:px-8">
        <nav className="mx-auto flex h-[74px] w-full max-w-[900px] items-center justify-between border-b border-[#e6e1d8]">
          <a
            href="#"
            className="flex items-center gap-2.5 text-[21px] font-extrabold tracking-tight text-[#202124]"
          >
            <Image
              src="/etefter-logo-3d.png"
              alt=""
              width={30}
              height={30}
              className="size-[30px] rounded-[8px]"
            />
            <span>eTefter</span>
          </a>
          <div className="ml-auto hidden items-center gap-8 text-[15px] font-medium text-[#666] md:flex">
            <a href="#pregled" className="transition hover:text-[#1d69d8]">
              Funkcije
            </a>
            <a href="#tok" className="transition hover:text-[#1d69d8]">
              Podrška
            </a>
            <a href="#utisci" className="transition hover:text-[#1d69d8]">
              Blog
            </a>
          </div>
        </nav>
      </header>

      <section className="relative isolate min-h-[820px] overflow-hidden bg-[#fbfaf7] px-5 pt-16 sm:min-h-[900px] sm:px-8 sm:pt-22 lg:min-h-[760px] lg:pt-24">
        <div className="relative z-10 mx-auto max-w-[900px]">
          <div className="max-w-[540px] text-left">
            <Image
              src="/etefter-logo-3d.png"
              alt=""
              width={116}
              height={116}
              priority
              className="mb-7 size-[92px] rounded-[22px] shadow-[0_18px_40px_rgba(29,105,216,0.22)] sm:size-[116px] sm:rounded-[28px]"
            />
            <h1 className="text-[64px] font-extrabold leading-[0.95] tracking-tight text-[#202124] sm:text-[92px] lg:text-[104px]">
              eTefter
            </h1>
            <p className="mt-7 max-w-[520px] text-[20px] leading-8 text-[#666] sm:text-[22px]">
              Organizuj poslove, klijente, dugovanja, uplate i troškove bez
              rasutih beleški, poruka i tabela.
            </p>
            <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1d69d8] px-7 text-base font-bold text-white shadow-sm transition hover:bg-[#1558bd]"
              >
                Preuzmi na Google Play
              </a>
              <a
                href="#tok"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#d8d3ca] bg-white px-7 text-base font-bold text-[#303133] shadow-sm transition hover:border-[#b9b2a5]"
              >
                Kako radi
              </a>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[270px] top-[360px] z-0 h-[360px] w-[560px] rotate-[-13deg] rounded-[50%] bg-[#dfe9ff] blur-3xl sm:-right-[290px] sm:top-[390px] sm:h-[410px] sm:w-[700px] lg:top-[120px] lg:h-[440px] lg:w-[760px] lg:right-[calc((900px-100vw)/2-90px)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[330px] top-[540px] z-0 h-[160px] w-[600px] rotate-[-13deg] rounded-[50%] bg-[#94836c]/22 blur-2xl sm:-right-[370px] sm:top-[615px] sm:h-[190px] sm:w-[760px] lg:top-[480px] lg:right-[calc((900px-100vw)/2-150px)]"
          />
          <div
            className="pointer-events-none absolute -right-[200px] top-[360px] z-0 w-[380px] origin-center rounded-[46px] border border-black/10 bg-[#11141d] p-3 shadow-[34px_42px_90px_rgba(31,48,80,0.24)] sm:-right-[240px] sm:top-[380px] sm:w-[470px] md:-right-[260px] md:w-[520px] lg:top-[80px] lg:w-[560px] lg:right-[calc((900px-100vw)/2-70px)]"
            style={{
              transform:
                "perspective(1100px) rotateX(34deg) rotateY(-16deg) rotateZ(-14deg)",
            }}
          >
            <div className="overflow-hidden rounded-[36px]">
              <Image
                src="/etefter-app-overview.jpg"
                alt="eTefter aplikacija sa poslovima, dugovanjima i aktivnostima"
                width={945}
                height={2048}
                preload
                sizes="(max-width: 640px) 430px, (max-width: 1024px) 560px, 610px"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="pregled"
        className="border-y border-[#e6e1d8] bg-white px-5 py-18 sm:px-8"
      >
        <div className="mx-auto max-w-[900px]">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold text-[#1d69d8]">Jednostavno jako</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
              Sve što ti treba da dan ne pobegne.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#666]">
              eTefter je napravljen za ljude koji rade posao, ne za ljude koji
              vole administraciju.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {highlights.map((item) => (
              <article
                key={item.title}
                className="rounded-[8px] border border-[#e6e1d8] bg-[#fbfaf7] p-7"
              >
                <h3 className="text-2xl font-extrabold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-[#666]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tok" className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-[900px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-sm font-bold text-[#1d69d8]">Tok rada</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
              Od dogovora do naplate, bez preskakanja.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#666]">
              Kao dobar tefter, samo uredniji: svaki posao ima mesto, svaka
              uplata ima kontekst, svaki dug je vidljiv.
            </p>
          </div>
          <div className="rounded-[8px] border border-[#e6e1d8] bg-white p-3 shadow-sm">
            {workflow.map((step, index) => (
              <div
                key={step}
                className="grid grid-cols-[56px_1fr] items-start border-b border-[#eee8df] px-4 py-6 last:border-b-0"
              >
                <span className="font-mono text-sm font-bold text-[#8ca5d7]">
                  0{index + 1}
                </span>
                <p className="text-xl font-bold leading-snug text-[#26272a]">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="utisci"
        className="border-y border-[#e6e1d8] bg-[#f2f7ff] px-5 py-18 sm:px-8"
      >
        <div className="mx-auto max-w-[900px]">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold text-[#1d69d8]">
              Napravljeno za stvaran rad
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
              Mirniji početak dana. Jasniji kraj dana.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {quotes.map((item) => (
              <figure
                key={item.author}
                className="rounded-[8px] border border-[#dbe7fb] bg-white p-7 shadow-sm"
              >
                <blockquote className="text-xl font-semibold leading-8 text-[#26272a]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 text-sm font-bold text-[#1d69d8]">
                  {item.author}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-18 text-center sm:px-8">
        <div className="mx-auto max-w-[900px]">
          <h2 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Probaj eTefter na sledećem poslu.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-[#666]">
            Dovoljno lagan za svaki dan, dovoljno pregledan da ne izgubiš
            naplatu iz vida.
          </p>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#1d69d8] px-7 text-base font-bold text-white shadow-sm transition hover:bg-[#1558bd]"
          >
            Preuzmi na Google Play
          </a>
        </div>
      </section>
    </main>
  );
}
