import { links } from "@/content/site";
import { spotifyEmbedUrl } from "@/content/sets";

export function Label() {
  const embed = links.organicDiscoSpotify ? spotifyEmbedUrl(links.organicDiscoSpotify) : null;
  const spotifyHref = links.organicDiscoSpotify || links.spotify;

  return (
    <section id="label" className="bg-label text-bg">
      <div className="site-container auto-grid items-end py-[clamp(160px,18vw,260px)]">
        <div className="flex flex-col gap-6">
          <p className="eyebrow">Own label</p>
          <h2 className="font-display text-[clamp(80px,12vw,200px)] leading-[.82] font-black uppercase">
            Organic
            <br />
            Disco
          </h2>
          <p className="max-w-[520px] text-[clamp(18px,1.6vw,24px)] leading-[1.4] font-medium">
            Showcasing the best in organic and progressive house.
          </p>
        </div>

        <div className="flex min-h-[280px] flex-col justify-between gap-3.5 rounded-xl border border-dashed border-bg p-6">
          {embed ? (
            <iframe
              title="ORGANIC DISCO no Spotify"
              src={embed}
              width="100%"
              height={352}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-xl border-0"
            />
          ) : (
            <>
              <p className="font-mono text-xs tracking-[.12em]">
                EMBED SPOTIFY · PLAYLIST / LANÇAMENTOS DO LABEL
              </p>
              <div className="flex flex-col gap-2.5" aria-hidden>
                {["100%", "85%", "70%", "78%"].map((w) => (
                  <div key={w} className="h-3.5 rounded-[2px] bg-bg opacity-[.18]" style={{ width: w }} />
                ))}
              </div>
            </>
          )}
          {/* aparece quando houver link do Spotify (label ou perfil) em content/site.ts */}
          {spotifyHref && (
            <a
              href={spotifyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start rounded-full bg-bg px-6 py-3.5 text-[15px] font-bold text-fg hover:bg-line-2"
            >
              Ouvir no Spotify ↗
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
