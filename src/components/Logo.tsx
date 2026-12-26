import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  dark?: boolean;
  className?: string;
};

const Logo = ({ dark = false, className = "" }: LogoProps) => {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="AI Chat Exporter home"
    >
      <Image
        src="/logo-mark.png"
        alt=""
        width={36}
        height={36}
        priority
        className="h-9 w-9 shrink-0 object-contain transition-transform duration-200 group-hover:-translate-y-0.5"
      />
      <span
        className={`font-display text-[17px] leading-none tracking-[-0.015em] [word-spacing:0.1em] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        AI Chat Exporter
      </span>
    </Link>
  );
};

export default Logo;
