const lineup = ["Green Velvet", "Paul Oakenfold", "Jon Carter", "Van Helden", "Bob Sinclar"];

export function Bio() {
  return (
    <section id="bio" className="border-t border-line">
      <div className="site-container section-y auto-grid">
        <div className="flex flex-col justify-between gap-10">
          <h2 className="font-display text-[clamp(72px,10vw,168px)] leading-[.85] font-black uppercase">
            Since
            <br />
            <span className="text-accent">1991</span>
          </h2>
          <p className="font-mono text-sm leading-[1.8] text-fg-3">
            LONDON → CURITIBA
            <br />→ BALNEÁRIO CAMBORIÚ → MARINGÁ
            <br />→ PORTUGAL &amp; MALTA
          </p>
        </div>
        <div className="flex flex-col gap-6 text-[clamp(17px,1.4vw,20px)] leading-[1.65] text-pretty text-fg-2">
          <p>
            Brazilian-born Igor started his career at London&apos;s Bar Sol in Covent Garden (now
            Dirty Martini) in 1991, working first as a manager and then as a DJ while studying civil
            engineering. He witnessed the early stages of the club scene in the UK and the rest of
            Europe.
          </p>
          <p>
            Returning to his home country in 1993, Igor opened his own club, LEGENDS, in Curitiba
            (south of Brazil), which soon became one of the biggest references in the Brazilian club
            scene in the &apos;90s. LEGENDS established a strong mark in house/electronic music in the
            south and across the country.
          </p>
          <p>
            Igor also owned and was the resident DJ of four other clubs: LEGENDS in Balneário
            Camboriú, DVinyl Lounge and Mediterranea in Curitiba, and DVinyl Lounge in the city of
            Maringá (northern Paraná). He maintained guest DJ appearances in some of the best clubs
            around the country and performed at major events such as SKOL BEATS 2000 and 2001,
            playing alongside names like Green Velvet, Paul Oakenfold, Jon Carter, Van Helden, and Bob
            Sinclar, establishing his unmistakable musical brand.
          </p>
        </div>
      </div>

      <div className="site-container flex flex-col gap-5 pb-[clamp(64px,9vw,128px)]">
        <p className="eyebrow text-accent">SKOL BEATS 2000 + 2001 · PLAYING ALONGSIDE</p>
        <p className="font-display text-[clamp(44px,7vw,112px)] leading-[.92] font-black text-balance uppercase">
          {lineup.map((name, i) => {
            const last = i === lineup.length - 1;
            return (
              <span key={name}>
                <span className={last ? "text-accent" : undefined}>{name}</span>
                {!last && <span className="text-muted"> / </span>}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
