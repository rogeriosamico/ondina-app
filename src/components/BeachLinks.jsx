import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { nearbyBeaches, hubsOfBeach, hubLinkLabel } from "@/lib/nearby";
import { beachPlaceShort } from "@/lib/seo";

const ROW = "flex items-center justify-between gap-[var(--spacing-sm)] min-h-[var(--touch-target)] py-[var(--spacing-md)] border-b border-[var(--border-primary)] text-token-input-label text-[var(--text-primary)]";
// A próxima página começa do topo, não do fim, onde estava o link.
const toTop = () => window.scrollTo(0, 0);

function Row({ to, title, subtitle }) {
  return (
    <li>
      <Link to={to} onClick={toTop} className={ROW}>
        <span className="flex flex-col">
          <span className="font-token-bold">{title}</span>
          {subtitle && <span className="text-token-body text-[var(--text-secondary)]">{subtitle}</span>}
        </span>
        <ChevronRight aria-hidden className="w-5 h-5 shrink-0" />
      </Link>
    </li>
  );
}

export default function BeachLinks({ beach }) {
  const nearby = nearbyBeaches(beach);
  const hubs = hubsOfBeach(beach);
  if (!nearby.length && !hubs.length) return null;

  return (
    <nav aria-label="Outras praias" style={{ margin: "40px 16px 0" }}>
      {nearby.length > 0 && (
        <>
          <h2 className="text-token-title-sm text-[var(--text-primary)] mb-[var(--spacing-sm)]">Praias perto</h2>
          <ul>
            {nearby.map(({ name, meta }) => (
              <Row key={name} to={`/praia/${meta.slug}`} title={name} subtitle={beachPlaceShort(name)} />
            ))}
          </ul>
        </>
      )}
      {hubs.length > 0 && (
        <ul>
          {hubs.map((hub) => <Row key={hub.path} to={hub.path} title={hubLinkLabel(hub)} />)}
        </ul>
      )}
    </nav>
  );
}
