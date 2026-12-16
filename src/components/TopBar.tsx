import { site } from "@/config/site";

export default function TopBar() {
  return (
    <div className="relative z-[51] border-b border-line bg-bg pt-[env(safe-area-inset-top)]">
      <a
        href={site.phoneHref}
        className="flex min-h-9 items-center justify-center gap-2.5 px-4 py-2 text-[12.5px] leading-tight text-muted sm:text-[13px]"
      >
        <span className="dot" aria-hidden="true" />
        <span className="sm:hidden">
          <span className="text-text">NONSTOP</span> · výjazd do 60 min ·{" "}
          <span className="font-medium text-gold-light">Zavolať →</span>
        </span>
        <span className="hidden sm:inline">
          <span className="text-text">Havarijná služba NONSTOP</span> – výjazd do 60 minút
          <span className="mx-2.5 text-line">·</span>
          <span className="tabular font-medium text-gold-light">{site.phone} →</span>
        </span>
      </a>
    </div>
  );
}
