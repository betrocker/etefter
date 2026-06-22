import Image from "next/image";

export function PhoneFrame({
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
