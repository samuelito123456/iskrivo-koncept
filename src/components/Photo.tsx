import manifest from "@/config/images.json";

type Manifest = Record<string, { w: number; h: number; widths: number[] }>;
const images = manifest as Manifest;

type PhotoProps = {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  /** Fotka pre mobil (< 768 px), napr. hero na výšku. */
  mobileName?: string;
};

const FALLBACK = { w: 2400, h: 1600, widths: [640, 1080, 1600, 2400] };

function srcSet(name: string) {
  const meta = images[name] ?? FALLBACK;
  return meta.widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");
}

function largest(name: string) {
  const meta = images[name] ?? FALLBACK;
  return `/images/${name}-${meta.widths[meta.widths.length - 1]}.webp`;
}

export default function Photo({
  name,
  alt,
  sizes = "100vw",
  className = "",
  priority = false,
  mobileName,
}: PhotoProps) {
  const meta = images[name] ?? FALLBACK;
  const mobileMeta = mobileName ? (images[mobileName] ?? FALLBACK) : null;

  return (
    <picture>
      {mobileName && mobileMeta && (
        <source
          media="(max-width: 767px)"
          srcSet={srcSet(mobileName)}
          sizes={sizes}
          width={mobileMeta.w}
          height={mobileMeta.h}
        />
      )}
      <img
        src={largest(name)}
        srcSet={srcSet(name)}
        sizes={sizes}
        alt={alt}
        width={meta.w}
        height={meta.h}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={className}
      />
    </picture>
  );
}
