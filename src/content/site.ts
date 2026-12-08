// Links e contatos — valores entre [colchetes] são placeholders para o cliente preencher.
export const links = {
  soundcloud: "#", // ex.: https://soundcloud.com/<perfil>
  spotify: "#", // ex.: https://open.spotify.com/artist/<ID>
  /** Playlist / lançamentos do label ORGANIC DISCO (URL pública do Spotify). Vazio = placeholder. */
  organicDiscoSpotify: "",
  pressKit: "/press-kit.pdf",
};

export const contacts: { label: string; href: string }[] = [
  { label: "[email de booking]", href: "mailto:booking@example.com" },
  { label: "[telefone / WhatsApp]", href: "https://wa.me/0000000000000" },
  { label: "[@instagram]", href: "https://instagram.com/" },
  { label: "[soundcloud]", href: links.soundcloud },
];
