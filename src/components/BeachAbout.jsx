import { ChevronDown, Waves, ArrowUpDown, Timer, Wind, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { beachAbout } from "@/lib/beachAbout";

const ICONS = { swell: Waves, tide: ArrowUpDown, period: Timer, wind: Wind };

export default function BeachAbout({ beach, todayCond }) {
  const content = beachAbout(beach, todayCond);
  if (!content) return null;

  return (
    <div>
      <section className="flex flex-col gap-[var(--spacing-md)] text-token-body text-[var(--text-primary)]">
        <h2 className="text-token-headline">Sobre a praia</h2>
        {content.photo && (
          <figure className="m-0 flex flex-col gap-[var(--spacing-xs)]">
            <img
              src={content.photo.file} width={content.photo.width} height={content.photo.height}
              alt={content.photo.alt} loading="lazy" style={content.photo.focus ? { objectPosition: content.photo.focus } : undefined} className="w-full h-auto aspect-[2/1] object-cover rounded-[var(--radius-minimal)]"
            />
            <figcaption className="text-token-subtitle text-[var(--text-secondary)] opacity-70">
              Foto: {content.photo.author}, <a href={content.photo.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">{content.photo.license}</a>, via{" "}
              <a href={content.photo.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">Wikimedia Commons</a>
            </figcaption>
          </figure>
        )}
        {content.note && <p>{content.note}</p>}
        <p>{content.about}</p>
        <ul className="list-none m-0 p-0 grid grid-cols-2 gap-x-[var(--spacing-md)] gap-y-[var(--spacing-md)] mt-[var(--spacing-sm)]">
          {content.conditions.map(({ icon, label, value }) => {
            const Icon = ICONS[icon];
            return (
              <li key={icon} className="flex items-start gap-[var(--spacing-sm)]">
                <Icon aria-hidden className="w-5 h-5 shrink-0" />
                <span><strong>{label}:</strong> {value}</span>
              </li>
            );
          })}
        </ul>
        {content.facts.length > 0 && (
          <dl className="m-0 flex flex-col gap-[var(--spacing-md)] mt-[var(--spacing-sm)]">
            {content.facts.map(({ label, value }) => (
              <div key={label}><dt className="inline font-token-bold">{label}: </dt><dd className="inline m-0">{value}</dd></div>
            ))}
          </dl>
        )}
        {content.trivia && <p>{content.trivia}</p>}
        <Button asChild variant="outline" className="self-start mt-[var(--spacing-sm)]">
          <a href={content.mapUrl} target="_blank" rel="noopener noreferrer">
            <MapPin aria-hidden /> Abrir no Google Maps
          </a>
        </Button>
      </section>

      <section className="mt-[var(--spacing-lg)] pt-[var(--spacing-lg)] border-t border-[var(--border-primary)] text-[var(--text-primary)]">
        <h2 className="text-token-headline mb-[var(--spacing-sm)]">Perguntas frequentes</h2>
        {/* <details> mantém a resposta no HTML mesmo fechada. */}
        {content.faq.map(({ q, a }) => (
          <details key={`${beach}|${q}`} className="group border-b border-[var(--border-primary)]">
            <summary className="flex items-center justify-between gap-[var(--spacing-sm)] min-h-[var(--touch-target)] py-[var(--spacing-md)] cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <h3 className="text-token-body font-token-bold">{q}</h3>
              <ChevronDown aria-hidden className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-[var(--spacing-md)] text-token-body">{a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
