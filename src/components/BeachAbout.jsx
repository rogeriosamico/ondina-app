import { ChevronDown } from "lucide-react";
import { beachAbout } from "@/lib/beachAbout";

export default function BeachAbout({ beach, todayCond }) {
  const content = beachAbout(beach, todayCond);
  if (!content) return null;

  return (
    <div style={{ margin: "40px 16px 0", paddingTop: 24, borderTop: "1px solid var(--border-primary)" }}>
      <section className="flex flex-col gap-[var(--spacing-md)] text-token-input-label text-[var(--text-primary)]">
        <h2 className="text-token-title-sm">Sobre a praia</h2>
        {content.note && <p>{content.note}</p>}
        <p>{content.about}</p>
      </section>

      <section style={{ marginTop: 40 }} className="text-[var(--text-primary)]">
        <h2 className="text-token-title-sm mb-[var(--spacing-sm)]">Perguntas frequentes</h2>
        {/* <details> mantém a resposta no HTML mesmo fechada. */}
        {content.faq.map(({ q, a }) => (
          <details key={`${beach}|${q}`} className="group border-b border-[var(--border-primary)]">
            <summary className="flex items-center justify-between gap-[var(--spacing-sm)] min-h-[var(--touch-target)] py-[var(--spacing-md)] cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <h3 className="text-token-input-label font-token-bold">{q}</h3>
              <ChevronDown aria-hidden className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-[var(--spacing-md)] text-token-input-label">{a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
