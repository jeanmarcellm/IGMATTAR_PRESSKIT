export const links = {
  soundcloud: "https://soundcloud.com/user-380147873",
  mixcloud: "https://www.mixcloud.com/igorcesarcardosomattar/",
  /** Perfil de artista no Spotify. Vazio = botão não aparece na seção de sets. */
  spotify: "",
  /** Playlist / lançamentos do label ORGANIC DISCO (URL pública do Spotify). Vazio = placeholder. */
  organicDiscoSpotify: "",
  instagram: "https://www.instagram.com/igormattar9/",
  pressKit: "/press-kit.pdf",
};

export const contacts: { label: string; href: string }[] = [
  { label: "igormattar9@yahoo.com.br", href: "mailto:igormattar9@yahoo.com.br" },
  { label: "+55 41 99717-7795", href: "https://wa.me/5541997177795" },
  { label: "@igormattar9", href: links.instagram },
  { label: "SoundCloud", href: links.soundcloud },
  { label: "Mixcloud", href: links.mixcloud },
];
