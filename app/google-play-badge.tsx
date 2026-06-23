import Image from "next/image";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.denis.tefter";

export function GooglePlayBadge({
  locale,
  ariaLabel,
  className = "",
  eager = false,
}: {
  locale: "sr" | "en";
  ariaLabel: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`inline-flex transition duration-200 ease-out hover:-translate-y-0.5 hover:scale-[1.015] active:scale-[0.985] ${className}`}
    >
      <Image
        src={locale === "en" ? "/google-play-en.png" : "/google-play-sr-latin.png"}
        alt=""
        width={646}
        height={250}
        loading={eager ? "eager" : "lazy"}
        preload={eager}
        sizes="210px"
        className="h-auto w-[210px] drop-shadow-[0_14px_28px_rgba(0,0,0,0.28)]"
      />
    </a>
  );
}
