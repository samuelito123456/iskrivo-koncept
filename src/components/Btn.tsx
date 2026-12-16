import Link from "next/link";
import { ArrowRight, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "dark";
  icon?: "arrow" | "phone" | LucideIcon;
  size?: "md" | "sm";
  full?: boolean;
  shine?: boolean;
  className?: string;
  onClick?: () => void;
};

export default function Btn({
  href,
  children,
  variant = "primary",
  icon = "arrow",
  size = "md",
  full = false,
  shine = false,
  className = "",
  onClick,
}: BtnProps) {
  const Icon = icon === "arrow" ? ArrowRight : icon === "phone" ? Phone : icon;
  const cls = [
    "btn",
    variant === "primary" ? "btn-primary" : "btn-dark",
    size === "sm" ? "btn-sm" : "",
    full ? "w-full" : "",
    shine ? "btn-shine" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      <span>{children}</span>
      <span className="btn-ring" aria-hidden="true">
        <Icon size={17} strokeWidth={1.5} className={icon === "arrow" ? "arrow" : ""} />
      </span>
    </>
  );

  const isExternal = /^(tel:|mailto:|https?:)/.test(href);
  if (isExternal) {
    return (
      <a href={href} className={cls} onClick={onClick}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} onClick={onClick}>
      {inner}
    </Link>
  );
}
