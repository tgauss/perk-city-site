import Image from "next/image";

/** A plain device frame around an actual, dated capture of a live edition. */
export default function Phone({
  src,
  alt,
  href,
  label,
  preload = false,
  sizes = "(max-width: 760px) 70vw, 280px",
  className = "",
}: {
  src: string;
  alt: string;
  href?: string;
  label?: string;
  preload?: boolean;
  sizes?: string;
  className?: string;
}) {
  const screen = (
    <span className="phone-screen">
      <Image
        src={src}
        alt={alt}
        width={780}
        height={1560}
        sizes={sizes}
        preload={preload}
      />
    </span>
  );
  return href ? (
    <a className={`phone ${className}`} href={href} aria-label={label}>
      {screen}
    </a>
  ) : (
    <span className={`phone ${className}`}>{screen}</span>
  );
}
