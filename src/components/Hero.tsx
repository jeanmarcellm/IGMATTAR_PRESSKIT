import Image from "next/image";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[min(92vh,920px)] items-end overflow-hidden max-md:min-h-[min(100svh,820px)]"
    >
      {/* Desktop: a caixa segue a proporção da foto (460×680, ~18% de corte embaixo)
          para mostrar cabeça e ombros inteiros, ancorada à direita.
          Mobile (< 760px): foto em 100% da largura × 72% da altura, no topo. */}
      <div className="absolute top-0 right-0 aspect-[460/560] h-full max-w-[min(62%,900px)] max-md:aspect-auto max-md:h-[72%] max-md:w-full max-md:max-w-none">
        <Image
          src="/images/igor-portrait.png"
          alt="Igor Mattar"
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 759px) 100vw, (max-width: 1450px) 50vw, 760px"
          className="object-cover object-top"
        />
        {/* funde a borda esquerda da foto com o fundo (só desktop) */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b0a0d_0%,rgba(11,10,13,0)_40%)] max-md:hidden" />
      </div>
      <div className="hero-overlay absolute inset-0" />

      <div className="site-container relative flex w-full flex-col gap-5 py-[clamp(48px,8vw,112px)]">
        <p className="font-mono text-[clamp(12px,1.2vw,15px)] tracking-[.14em] text-accent">
          ORGANIC / PROGRESSIVE HOUSE · MALTA · PORTUGAL
        </p>
        <h1 className="font-display text-[clamp(96px,16vw,248px)] leading-[.82] font-black uppercase">
          Igor
          <br />
          Mattar
        </h1>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="#sets"
            className="rounded-full bg-accent px-7 py-4 text-[15px] font-bold text-bg hover:bg-fg"
          >
            Ouvir sets
          </a>
          <a
            href="#booking"
            className="rounded-full border border-muted px-7 py-4 text-[15px] font-bold text-fg hover:border-accent hover:text-accent"
          >
            Booking
          </a>
        </div>
      </div>
    </section>
  );
}
