import { contacts, links } from "@/content/site";

export function Booking() {
  return (
    <section id="booking" className="border-t border-line">
      <div className="site-container section-y auto-grid">
        <div className="flex flex-col gap-8">
          <h2 className="font-display text-[clamp(80px,12vw,200px)] leading-[.85] font-black uppercase">
            Book
            <br />
            <span className="text-accent">Igor</span>
          </h2>
          <a
            href={links.pressKit}
            download
            className="self-start rounded-full border border-muted px-7 py-4 text-[15px] font-bold text-fg hover:border-accent hover:text-accent"
          >
            Baixar press kit (PDF)
          </a>
        </div>

        <ul className="flex flex-col justify-end font-mono text-[clamp(16px,1.6vw,22px)] text-fg-2">
          {contacts.map((c, i) => (
            <li
              key={c.label}
              className={`border-t border-line-3 ${i === contacts.length - 1 ? "border-b" : ""}`}
            >
              <a
                href={c.href}
                target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="flex justify-between gap-4 py-[22px] text-fg-2 hover:text-accent"
              >
                <span className="min-w-0 break-words">{c.label}</span>
                <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
