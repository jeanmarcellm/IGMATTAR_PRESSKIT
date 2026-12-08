import Image from "next/image";

export function Residencies() {
  return (
    <section id="residencias" className="relative overflow-hidden border-t border-line">
      <div className="absolute top-0 right-0 h-full w-[min(55%,760px)]">
        <Image
          src="/images/igor-decks.png"
          alt=""
          fill
          sizes="(max-width: 1380px) 55vw, 760px"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b0a0d_45%,rgba(11,10,13,.2)_100%)]" />

      <div className="site-container section-y relative flex flex-col gap-12">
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
