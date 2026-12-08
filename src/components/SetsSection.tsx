"use client";

import Image from "next/image";
import { useState } from "react";
import { links } from "@/content/site";
import {
  type DJSet,
  type Platform,
  platformLabel,
  platformName,
  sets,
  toEmbedUrl,
} from "@/content/sets";

type Filter = "all" | Platform;

// "Todos" + só as plataformas que têm sets cadastrados
const platforms = [...new Set(sets.map((s) => s.platform))];
const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "Todos" },
  ...platforms.map((p) => ({ key: p, label: platformName(p) })),
];

const profiles = [
  { href: links.soundcloud, label: "SOUNDCLOUD ↗" },
  { href: links.mixcloud, label: "MIXCLOUD ↗" },
  { href: links.spotify, label: "SPOTIFY ↗" },
].filter((p) => p.href);

export function SetsSection() {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeId, setActiveId] = useState<string>(sets[0].id);

  const active = sets.find((s) => s.id === activeId) ?? sets[0];
  const visible = sets.filter((s) => filter === "all" || s.platform === filter);

  return (
    <section id="sets" className="bg-sets">
      <div className="site-container section-y flex flex-col gap-12">
        {/* Cabeçalho + filtro */}
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex flex-col gap-3">
            <p className="eyebrow text-accent">Sets autorais</p>
            <h2 className="font-display text-[clamp(56px,8vw,120px)] leading-[.85] font-black uppercase">
              Listen
            </h2>
          </div>
          <div
            role="group"
            aria-label="Filtrar por plataforma"
            className="flex gap-1.5 rounded-full border border-line-2 p-1.5"
          >
            {filters.map((f) => {
              const on = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(f.key)}
                  className={`cursor-pointer rounded-full px-[18px] py-2.5 font-mono text-xs tracking-[.12em] uppercase ${
                    on ? "bg-accent text-bg" : "bg-transparent text-fg-2 hover:text-fg"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Player em destaque */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] overflow-hidden rounded-[20px] bg-surface">
          <div className="relative min-h-[380px] overflow-hidden bg-surface max-md:min-h-[240px]">
            <Image
              src={active.cover ?? "/images/igor-decks.png"}
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className={`object-cover opacity-50 ${active.cover ? "object-center" : "object-[50%_30%]"}`}
            />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,#120f16_10%,rgba(18,15,22,.1)_70%)]" />
            <span className="absolute top-6 left-7 rounded-full bg-accent px-2.5 py-1 font-mono text-xs tracking-[.14em] text-bg">
              TOCANDO AGORA
            </span>
          </div>
          <div className="flex flex-col justify-between gap-8 bg-surface p-[clamp(24px,3vw,44px)]">
            <div className="flex flex-col gap-2.5">
              <p className="font-mono text-xs tracking-[.14em] text-fg-3">
                {platformLabel(active.platform)} · {active.duration}
              </p>
              <h3 className="font-display text-[clamp(40px,4.4vw,64px)] leading-[.9] font-black uppercase">
                {active.title}
              </h3>
              <p className="text-base text-fg-2">{active.venue}</p>
            </div>
            <Embed set={active} />
          </div>
        </div>

        {/* Lista de sets */}
        <ul className="flex flex-col">
          {visible.map((s, i) => {
            const isActive = s.id === active.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => setActiveId(s.id)}
                  className={`grid w-full cursor-pointer grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-x-5 gap-y-2 border-b max-md:grid-cols-[32px_minmax(0,1fr)] border-line px-1 py-[22px] text-left hover:bg-surface ${
                    isActive ? "text-accent" : "text-fg"
                  }`}
                >
                  <span className="font-mono text-[13px] text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="font-display text-[clamp(22px,2.4vw,32px)] leading-none font-bold tracking-[.01em] uppercase">
                      {s.title}
                    </span>
                    <span className="text-sm text-fg-3">{s.venue}</span>
                  </span>
                  <span className="flex items-center gap-4 font-mono text-xs tracking-[.1em] text-fg-3 max-md:col-start-2">
                    <span className="rounded-full border border-line-3 px-2.5 py-1">
                      {platformLabel(s.platform)}
                    </span>
                    <span>{s.duration}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap gap-3">
          {profiles.map((p) => (
            <ProfileLink key={p.href} href={p.href}>
              {p.label}
            </ProfileLink>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProfileLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-full border border-line-3 px-[22px] py-3.5 font-mono text-[13px] tracking-[.12em] text-fg hover:border-accent hover:text-accent"
    >
      {children}
    </a>
  );
}

/** Embed oficial; só o set ativo carrega iframe. Sem URL → placeholder do protótipo. */
function Embed({ set }: { set: DJSet }) {
  const src = toEmbedUrl(set);

  if (!src) {
    return (
      <div className="flex flex-col gap-3.5 rounded-xl border border-dashed border-line-3 p-5">
        <div className="flex items-center gap-4">
          <div className="flex size-[52px] flex-none items-center justify-center rounded-full bg-accent">
            <div className="ml-1 h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-bg" />
          </div>
          <div className="h-11 flex-1 rounded-[2px] bg-[repeating-linear-gradient(90deg,#5c5566_0_2px,transparent_2px_5px)] opacity-70" />
        </div>
        <p className="font-mono text-[11px] tracking-[.08em] text-fg-4">
          EMBED {platformLabel(set.platform)} · iframe oficial do player
        </p>
      </div>
    );
  }

  if (set.platform === "spotify") {
    return (
      <iframe
        key={src}
        title={`${set.title} no Spotify`}
        src={src}
        width="100%"
        height={152}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        className="rounded-xl border-0"
      />
    );
  }

  if (set.platform === "mixcloud") {
    return (
      <iframe
        key={src}
        title={`${set.title} no Mixcloud`}
        src={src}
        width="100%"
        height={120}
        allow="autoplay"
        loading="lazy"
        className="border-0"
      />
    );
  }

  return (
    <iframe
      key={src}
      title={`${set.title} no SoundCloud`}
      src={src}
      width="100%"
      height={166}
      scrolling="no"
      allow="autoplay"
      loading="lazy"
      className="border-0"
    />
  );
}
