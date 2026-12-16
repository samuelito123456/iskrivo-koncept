type LogoProps = {
  className?: string;
  withTagline?: boolean;
};

/**
 * Textové logo „iskrivo“ v SVG. Prvé „i“ je zložené z drieku a zlatej iskry namiesto bodky.
 */
export default function Logo({ className, withTagline = true }: LogoProps) {
  return (
    <span className={`inline-flex flex-col leading-none ${className ?? ""}`}>
      <svg viewBox="0 0 80 30" className="h-[26px] w-auto overflow-visible lg:h-[28px]" role="img" aria-label="Iskrivo">
        <path
          d="M7.4 0 1 9.1h4.2L3.9 16 11 6.3H6.7L7.4 0Z"
          fill="#C9A46A"
          transform="translate(-0.9 2.2) scale(0.75)"
        />
        <rect x="2" y="17.1" width="3.1" height="11.9" rx="0.3" fill="#F3F1EC" />
        <text
          x="6.8"
          y="29"
          fill="#F3F1EC"
          fontFamily="var(--font-montserrat), sans-serif"
          fontWeight="600"
          fontSize="22.5"
          letterSpacing="-0.4"
        >
          skrivo
        </text>
      </svg>
      {withTagline && (
        <span className="mt-[5px] pl-[1px] text-[8.5px] font-medium uppercase tracking-[0.34em] text-gold">
          Elektro servis
        </span>
      )}
    </span>
  );
}
