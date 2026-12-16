// Tábua de maré de uma cidade (/mare/{cidade}). O pré-render gera o mesmo conteúdo.
import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import Header from "@/components/Header";
import TideChart from "@/components/TideChartLazy";
import NotFound from "@/pages/NotFound";
import { ErrorState } from "@/components/StateMessage";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fetchTide, fetchForecastAll } from "@/lib/api";
import { usePostHog } from "@posthog/react";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { CONDITIONS } from "@/lib/constants";
import {
  getTidePage, tideHeading, tideTitle, tideDescription, tideCanonical, tideLabel, tideMeters,
  withTideType, bestBeachToday, ESTIMATE_NOTE,
} from "@/lib/tidePages";
import { getToday, addDays, parseDateLabel } from "@/lib/dates";

// Amostra do surf para quem chegou pela maré: a melhor praia da cidade hoje.
function SurfToday({ page }) {
  const posthog = usePostHog();
  const [list, setList] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchForecastAll(getToday(), controller.signal)
      .then((d) => setList(d.beaches))
      .catch(() => {}); // sem previsão, o card some e a maré continua
    return () => controller.abort();
  }, []);

  // Sem previsão, o card fica só com os botões.
  const best = list && bestBeachToday(page, Object.fromEntries(list.map((b) => [b.beach, b])));
  const { cta, stateHub } = page;
  const go = (to) => {
    posthog?.capture("tide_surf_card_clicked", { city: page.city, to });
    window.scrollTo(0, 0);
  };

  return (
    <Card className="p-[var(--spacing-md)] border-[var(--border-primary)] bg-[var(--surface-primary)] shadow-none">
      <h2 className="text-token-headline">Surf {page.surfIn} hoje</h2>
      {best ? (
        <div className="mt-[var(--spacing-sm)] flex items-center justify-between gap-[var(--spacing-sm)] text-token-body">
          <span className="font-token-bold">{best}</span>
          <Badge variant="bom">{CONDITIONS.bom.label}</Badge>
        </div>
      ) : list && (
        <p className="mt-[var(--spacing-sm)] text-token-body">Nenhuma praia está com veredito Bom agora.</p>
      )}
      <Button asChild className="w-full h-auto min-h-12 whitespace-normal text-center mt-[var(--spacing-md)] rounded-[var(--radius-minimal)]">
        <Link to={cta.to} onClick={() => go(cta.to)}>{cta.label}</Link>
      </Button>
      {stateHub && (
        <Link to={stateHub.path} onClick={() => go(stateHub.path)} className="flex items-center justify-center min-h-[var(--touch-target)] mt-[var(--spacing-xs)] text-token-body underline">
          Todas as praias {stateHub.of}
        </Link>
      )}
    </Card>
  );
}

const H2 = "text-token-headline text-[var(--text-primary)] mb-[var(--spacing-sm)]";

function Rows({ day }) {
  return (
    <>
      {day.source !== "marinha" && <p className="text-token-body text-[var(--text-secondary)]">{ESTIMATE_NOTE}</p>}
      <ul>
        {day.tides.map((t) => (
          <li key={t.hour} className="flex items-center justify-between min-h-[var(--touch-target)] border-b border-[var(--border-primary)] text-token-body text-[var(--text-primary)]">
            <span className="w-16 font-token-bold">{t.hour}</span>
            <span className="flex-1">{tideLabel(t)}</span>
            <span>{tideMeters(t.level)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function TidePage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const page = getTidePage(pathname);
  const [days, setDays] = useState(null);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  useDocumentMeta(page
    ? { title: tideTitle(page), description: tideDescription(page), canonical: tideCanonical(page) }
    : {});

  useEffect(() => {
    if (!page) return;
    const today = getToday();
    const controller = new AbortController();
    Promise.all(Array.from({ length: 7 }, (_, i) => addDays(today, i)).map((date) =>
      fetchTide(date, page.beach, controller.signal)
        .then((d) => ({ date, source: d.source, tides: withTideType(d.tides) }))))
      .then(setDays)
      .catch((e) => { if (e.name !== "AbortError") setError(true); });
    return () => controller.abort();
  }, [page, retry]);

  if (!page) return <NotFound />;

  const now = new Date().toTimeString().slice(0, 5);
  const todayNext = days?.[0].tides.find((t) => t.high && t.hour > now);
  const next = todayNext ?? days?.[1].tides.find((t) => t.high);

  return (
    <div style={{ width: "100%", maxWidth: 680, margin: "0 auto", padding: "0 0 80px" }}>
      <Header variant="beach" title={page.city} titleAs="p" onBack={() => navigate("/")} />
      <div className="flex flex-col gap-[var(--spacing-md)] p-[var(--spacing-md)] text-[var(--text-primary)]">
        <Card className="p-[var(--spacing-md)] border-[var(--border-primary)] bg-[var(--surface-primary)] shadow-none">
          <h1 className="text-token-headline">{tideHeading(page)}</h1>
          {next && (
            <p className="mt-[var(--spacing-sm)] text-token-body">
              Próxima maré cheia{todayNext ? "" : " amanhã"}: <strong>{next.hour}</strong> ({tideMeters(next.level)})
            </p>
          )}
          <p className="mt-[var(--spacing-xs)] text-token-body text-[var(--text-secondary)]">Referência: {page.harborName}</p>
        </Card>

        {error ? (
          <>
            <ErrorState onRetry={() => { setError(false); setRetry((c) => c + 1); }} />
            <SurfToday key={page.path} page={page} />
          </>
        ) : !days ? <p className="text-token-body">Carregando…</p> : (
          <>
            <section className="mt-[var(--spacing-sm)]">
              <h2 className={H2}>{parseDateLabel(days[0].date)}</h2>
              <TideChart tides={days[0].tides} currentHour={new Date().getHours()} bestRanges={[]} />
              <div className="[&_li:last-child]:border-b-0">
                <Rows day={days[0]} />
              </div>
            </section>

            <SurfToday key={page.path} page={page} />

            <section className="mt-6 pt-10 border-t border-[var(--border-primary)]">
              <h2 className={H2}>Próximos dias</h2>
              {days.slice(1).map((d) => (
                <details key={d.date} className="group border-b border-[var(--border-primary)]">
                  <summary className="flex items-center justify-between gap-[var(--spacing-sm)] min-h-[var(--touch-target)] py-[var(--spacing-md)] cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <h3 className="text-token-body font-token-bold text-[var(--text-primary)]">{parseDateLabel(d.date)}</h3>
                    <ChevronDown aria-hidden className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <Rows day={d} />
                </details>
              ))}
            </section>
          </>
        )}
      </div>
    </div>
  );
}
