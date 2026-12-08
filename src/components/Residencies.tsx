import Image from "next/image";

export function Residencies() {
  return (
    <section id="residencias" className="relative overflow-hidden">
      {/* Desktop: foto à direita, altura total. Mobile: 100% largura × 560px no topo. */}
      <div className="absolute top-0 right-0 h-full w-[min(55%,760px)] max-md:h-[560px] max-md:w-full">
        <Image
          src="/images/igor-decks.png"
          alt=""
          fill
          sizes="(max-width: 759px) 100vw, (max-width: 1380px) 55vw, 760px"
          className="object-cover object-[50%_25%]"
        />
      </div>
      <div className="res-overlay absolute inset-0 max-md:bottom-auto max-md:h-[560px]" />

      <div className="site-container relative flex flex-col gap-[clamp(28px,4vw,48px)] pt-[clamp(64px,9vw,128px)] pb-[clamp(64px,9vw,128px)] max-md:pt-[380px]">
        <p className="eyebrow text-accent">RESIDENT DJ · MALTA · SINCE 2022</p>
        <Image
          src="/images/cafe-del-mar-white.png"
          alt="Café del Mar Malta"
          width={1576}
          height={680}
          sizes="520px"
          className="h-auto w-[min(520px,80%)]"
        />
        <p className="font-display text-[clamp(56px,8vw,128px)] leading-[.85] font-black uppercase">
          + Miracles
        </p>
        <p className="max-w-[560px] text-[clamp(17px,1.4vw,20px)] leading-[1.65] text-pretty text-fg-2">
          Since 2022, Igor has been based in Portugal and Malta, hosting residencies in some of the
          best beach clubs on the island, including Miracles and Cafe Del Mar.
        </p>
      </div>
    </section>
  );
}
