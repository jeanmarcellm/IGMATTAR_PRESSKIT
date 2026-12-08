export type Platform = "soundcloud" | "mixcloud" | "spotify";

export type DJSet = {
  id: string;
  title: string;
  venue: string;
  platform: Platform;
  duration: string;
  /**
   * URL pública do set, sem parâmetros de rastreamento:
   * - SoundCloud: https://soundcloud.com/<perfil>/<set>
   * - Mixcloud: https://www.mixcloud.com/<perfil>/<set>/
   * - Spotify: https://open.spotify.com/<track|album|playlist>/<ID>
   * Vazio = mostra o placeholder do player.
   */
  url: string;
  /** Capa opcional (local em /public ou remota liberada em next.config.ts). */
  cover?: string;
};

// Mais recente primeiro: o primeiro set abre no player em destaque.
// Títulos, durações e capas vêm dos próprios sets no SoundCloud/Mixcloud.
export const sets: DJSet[] = [
  {
    id: "2026-session-i",
    title: "2026 Session I",
    venue: "Session · Fevereiro 2026",
    platform: "mixcloud",
    duration: "53:43",
    url: "https://www.mixcloud.com/igorcesarcardosomattar/2026-session-i/",
    cover:
      "https://thumbnailer.mixcloud.com/unsafe/600x600/profile/6/4/b/9/7b9b-964e-422f-a193-c1a1d124b2a1",
  },
  {
    id: "tora-manta-spring-2025",
    title: "Live from Tora / Manta",
    venue: "Malta · Spring 2025",
    platform: "soundcloud",
    duration: "1:06:24",
    url: "https://soundcloud.com/user-380147873/live-from-toramanta-malta-spring-2025",
    cover: "https://i1.sndcdn.com/artworks-GjVzYNGXJSYbiP92-Y145NQ-t500x500.jpg",
  },
  {
    id: "sexy-vibes-loa",
    title: "Sexy Vibes",
    venue: "Live from LOA · Malta · Março 2025",
    platform: "soundcloud",
    duration: "59:11",
    url: "https://soundcloud.com/user-380147873/igor-mattar-sexy-vibes-live-from-loa-malta",
    cover: "https://i1.sndcdn.com/artworks-3dTijzdki8n4SSro-kT8dAw-t500x500.jpg",
  },
  {
    id: "manta-summer-24",
    title: "Poolside Classics",
    venue: "Live at Manta by the Sea · Malta · Summer 24",
    platform: "mixcloud",
    duration: "2:59:00",
    url: "https://www.mixcloud.com/igorcesarcardosomattar/igor-mattar-live-at-manta-by-the-sea-malta-summer-24-poolside-afternoon/",
    cover:
      "https://thumbnailer.mixcloud.com/unsafe/600x600/extaudio/6/0/5/7/1a0a-6316-4710-8f90-75decc30246d",
  },
];

const labels: Record<Platform, { short: string; name: string }> = {
  soundcloud: { short: "SOUNDCLOUD", name: "SoundCloud" },
  mixcloud: { short: "MIXCLOUD", name: "Mixcloud" },
  spotify: { short: "SPOTIFY", name: "Spotify" },
};

export const platformLabel = (p: Platform) => labels[p].short;
export const platformName = (p: Platform) => labels[p].name;

/** Converte a URL pública do Spotify (open.spotify.com/<tipo>/<id>) em URL de embed. */
export function spotifyEmbedUrl(url: string): string | null {
  const m = url.match(
    /open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?(track|album|playlist|episode|show|artist)\/([A-Za-z0-9]+)/,
  );
  if (!m) return null;
  return `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0`;
}

/** Gera a URL do iframe oficial por plataforma. */
export function toEmbedUrl(set: DJSet): string | null {
  if (!set.url) return null;

  if (set.platform === "spotify") return spotifyEmbedUrl(set.url);

  if (set.platform === "mixcloud") {
    // O widget recebe o caminho do set (/<perfil>/<set>/) no parâmetro feed.
    const path = new URL(set.url).pathname;
    const params = new URLSearchParams({ hide_cover: "1", feed: path });
    return `https://player-widget.mixcloud.com/widget/iframe/?${params.toString()}`;
  }

  const params = new URLSearchParams({
    url: set.url,
    color: "#c58cff",
    auto_play: "false",
    hide_related: "true",
    show_comments: "false",
    show_user: "true",
    show_reposts: "false",
    visual: "false",
  });
  return `https://w.soundcloud.com/player/?${params.toString()}`;
}
