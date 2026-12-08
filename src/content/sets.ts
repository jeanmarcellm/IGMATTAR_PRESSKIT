export type Platform = "soundcloud" | "spotify";

export type DJSet = {
  id: string;
  title: string;
  venue: string;
  platform: Platform;
  duration: string;
  /**
   * SoundCloud: URL pública do track/set (ex.: https://soundcloud.com/igor/set-name).
   * Spotify: URL do track/álbum/playlist (ex.: https://open.spotify.com/playlist/<ID>).
   * Vazio = mostra o placeholder do player.
   */
  url: string;
  /** Capa opcional em /public (ex.: /images/igor-decks.png). */
  cover?: string;
};

// Títulos e URLs ainda são placeholders — substituir pelos sets reais.
export const sets: DJSet[] = [
  {
    id: "set-01",
    title: "[Nome do set 01]",
    venue: "[Café del Mar Malta · Sunset session]",
    platform: "soundcloud",
    duration: "1:58:00",
    url: "",
  },
  {
    id: "set-02",
    title: "[Nome do set 02]",
    venue: "[Miracles · Beach club]",
    platform: "soundcloud",
    duration: "2:10:00",
    url: "",
  },
  {
    id: "od-release",
    title: "[Organic Disco · Release]",
    venue: "[EP / single autoral]",
    platform: "spotify",
    duration: "6:42",
    url: "",
  },
  {
    id: "set-03",
    title: "[Nome do set 03]",
    venue: "[Local · Data]",
    platform: "soundcloud",
    duration: "1:30:00",
    url: "",
  },
  {
    id: "od-playlist",
    title: "[Organic Disco · Playlist]",
    venue: "[Curadoria do label]",
    platform: "spotify",
    duration: "24 faixas",
    url: "",
  },
];

export const platformLabel = (p: Platform) =>
  p === "spotify" ? "SPOTIFY" : "SOUNDCLOUD";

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
