import type { Metadata } from "next";
import { Big_Shoulders, Hanken_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

// "Big Shoulders Display" hoje é publicada no Google Fonts como "Big Shoulders"
// (variável, com eixo de tamanho óptico — títulos grandes usam o corte display).
const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  axes: ["opsz"],
  adjustFontFallback: false,
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: "400",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Igor Mattar — DJ · Organic & Progressive House",
  description:
    "Igor Mattar — DJ de organic e progressive house desde 1991. Resident DJ no Café del Mar Malta e Miracles, fundador do label ORGANIC DISCO. Sets, bio e booking.",
  openGraph: {
    title: "Igor Mattar — DJ · Organic & Progressive House",
    description:
      "Organic / progressive house · Malta · Portugal. Sets autorais, residências e booking.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${bigShoulders.variable} ${spaceMono.variable} ${hanken.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
