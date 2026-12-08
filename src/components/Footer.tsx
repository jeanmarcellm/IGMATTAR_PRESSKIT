import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="site-container flex flex-wrap items-center justify-between gap-6 py-8 font-mono text-xs tracking-[.1em] text-fg-4">
        <Image
          src="/images/igmatt-logo-white.png"
          alt="IGMATT"
          width={1420}
          height={610}
          className="h-[22px] w-auto opacity-70"
        />
        <span>© 2026 IGOR MATTAR · ORGANIC DISCO</span>
      </div>
    </footer>
  );
}
