import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import BeachCard from "@/components/BeachCard";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { HomeCardSkeleton } from "@/components/Skeleton";
import { ErrorState } from "@/components/StateMessage";
import NotFound from "@/pages/NotFound";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { hubJsonLd } from "@/lib/jsonLd";
import { fetchForecastAll } from "@/lib/api";
import { getStaleList, saveCachedList } from "@/lib/listCache";
import { getToday } from "@/lib/dates";
import { BEACHES_META, CONDITIONS } from "@/lib/constants";
import { getHub, rankHub, hubHeading, hubTitle, hubDescription, hubCanonical } from "@/lib/hubs";

export default function HubPage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const hub = getHub(pathname);
  const today = getToday();
  const [list, setList] = useState(() => getStaleList(today));
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  useDocumentMeta(hub
    ? { title: hubTitle(hub), description: hubDescription(hub), canonical: hubCanonical(hub), jsonLd: hubJsonLd(hub) }
    : {});

  useEffect(() => {
    const controller = new AbortController();
    fetchForecastAll(today, controller.signal)
      .then(({ beaches, total, loaded }) => {
        setList(beaches);
        setError(false);
        saveCachedList(today, beaches, { complete: loaded === total });
      })
      .catch((err) => { if (err.name !== "AbortError") setError(true); });
    return () => controller.abort();
  }, [today, retry]);

  if (!hub) return <NotFound />;

  const { rows, stats } = rankHub(hub, Object.fromEntries((list ?? []).map((b) => [b.beach, b])));
  const state = hub.parent ?? hub;

  return (
    <div style={{ width: "100%", maxWidth: 680, margin: "0 auto", padding: "0 0 80px" }}>
      <Header variant="beach" title={hub.name} titleAs="p" onBack={() => navigate(hub.parent?.path ?? "/")} />

      <div className="flex flex-col gap-[var(--spacing-md)] p-[var(--spacing-md)] text-[var(--text-primary)]">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild><Link to="/">Brasil</Link></BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            {hub.parent && (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild><Link to={state.path}>{state.name}</Link></BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            )}
            <BreadcrumbItem>
              <BreadcrumbPage>{hub.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Card className="p-[var(--spacing-md)] border-[var(--border-primary)] bg-[var(--surface-primary)] shadow-none">
          <h1 className="text-token-headline">{hubHeading(hub)}</h1>
          {stats && (
            <>
              {/* items-baseline: número, texto e etiqueta na mesma linha de base */}
              <p className="mt-[var(--spacing-sm)] flex flex-wrap items-baseline gap-x-[6px]">
                <span className="text-token-input-label font-token-bold">{stats.good}</span>
                <span className="text-token-input-label text-[var(--text-secondary)]">de {stats.total} praias com veredito</span>
                <Badge variant="bom">{CONDITIONS.bom.label}</Badge>
              </p>
              {stats.best && (
                <p className="mt-[var(--spacing-md)] pt-[var(--spacing-md)] border-t border-[var(--border-primary)] text-token-body text-[var(--text-secondary)]">
                  Janela boa mais longa:{" "}
                  <Link to={`/praia/${BEACHES_META[stats.best].slug}`} className="font-token-bold text-[var(--text-primary)] underline">
                    {stats.best}
                  </Link>
                </p>
              )}
            </>
          )}
        </Card>

        {hub.cities.length > 0 && (
          <section>
            <h2 className="text-token-headline mb-[var(--spacing-sm)]">Cidades</h2>
            <div className="flex flex-wrap gap-[var(--spacing-sm)]">
              {hub.cities.map((city) => (
                <Link
                  key={city.path}
                  to={city.path}
                  className="inline-flex items-center min-h-[var(--touch-target)] px-[var(--spacing-md)] border border-[var(--border-primary)] rounded-[var(--radius-minimal)] text-token-body"
                >
                  {city.name}
                </Link>
              ))}
            </div>
          </section>
        )}

        {!list && error ? (
          <ErrorState onRetry={() => { setError(false); setRetry((c) => c + 1); }} />
        ) : !list ? (
          hub.beaches.slice(0, 4).map((beach) => <HomeCardSkeleton key={beach} />)
        ) : (
          <div className="flex flex-col gap-[var(--spacing-sm)]">
            <h2 className="text-token-headline mt-[var(--spacing-sm)]">Veja as condições das praias</h2>
            {rows.map(({ beach, forecast }) => {
              const meta = BEACHES_META[beach];
              return (
                <Link key={beach} to={`/praia/${meta.slug}`}>
                  <BeachCard
                    name={beach}
                    city={meta.city}
                    state={meta.state}
                    condition={forecast?.cond}
                    label={CONDITIONS[forecast?.cond]?.label ?? "—"}
                  />
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
