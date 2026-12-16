import { lazy, Suspense } from "react";
import { loadChunk } from "@/lib/loadChunk";

// O gráfico de maré (com a biblioteca de gráficos, ~110 KB comprimido) baixa depois do resto
// da página: as condições aparecem antes. Enquanto baixa, reserva a altura do gráfico (120px,
// ver TideChart.jsx) para nada pular. Sem maré, o gráfico não desenha nada, e a reserva também não.
const TideChart = lazy(() => loadChunk(() => import("@/components/TideChart")));

export default function TideChartLazy(props) {
  const fallback = props.tides?.length ? <div className="h-[120px] w-full" aria-hidden="true" /> : null;
  return (
    <Suspense fallback={fallback}>
      <TideChart {...props} />
    </Suspense>
  );
}
