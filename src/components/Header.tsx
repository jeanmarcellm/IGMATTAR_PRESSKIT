import Image from "next/image";

const nav = [
  { href: "#sets", label: "Sets" },
  { href: "#bio", label: "Bio" },
  { href: "#residencias", label: "Residências" },
  { href: "#label", label: "Label" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/88 backdrop-blur-[10px]">
      <div className="site-container flex flex-wrap items-center justify-between gap-6 py-[18px]">
        <a href="#top" className="flex" aria-label="Igor Mattar — início">
          <Image
            src="/images/igmatt-logo-white.png"
            alt="IGMATT"
            width={1420}
            height={610}
            className="h-7 w-auto"
            loading="eager"
          />
        </a>
        <nav className="flex flex-wrap items-center gap-[clamp(16px,2.4vw,36px)] font-mono text-[13px] tracking-[.12em] uppercase">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-fg-2 hover:text-accent">
              {item.label}
            </a>
          ))}
          <a
            href="#booking"
            className="rounded-full bg-accent px-3.5 py-1.5 text-bg hover:bg-fg"
          >
            Booking
          </a>
        </nav>
      </div>
    </header>
  );
}
