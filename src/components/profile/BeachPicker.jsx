import { useMemo, useState } from "react";
import { Search, Check, X, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import StateMessage from "@/components/StateMessage";
import { SkeletonPulse } from "@/components/Skeleton";
import { BEACHES, BEACHES_META } from "@/lib/constants";
import { normalize, matchesBeach } from "@/lib/search";
import { haversineKm } from "@/lib/geo";
import { getCachedCoords, requestLocation } from "@/hooks/useGeolocation";

const byName = (a, b) => a.localeCompare(b, "pt-BR");

function BeachRow({ name, selected, onToggle }) {
  const meta = BEACHES_META[name];
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      onClick={() => onToggle(name)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--spacing-sm)",
        minHeight: "var(--touch-target)",
        width: "100%",
        padding: "var(--spacing-sm) 0",
        background: "none",
        border: "none",
        borderBottom: "1px solid var(--border-primary)",
        color: "var(--text-primary)",
        textAlign: "left",
        cursor: "pointer",
      }}
    >
      <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
        <span className="text-token-body-bold">{name}</span>
        <span className="text-token-subtitle" style={{ color: "var(--text-secondary)" }}>
          {meta?.state}, {meta?.country}
        </span>
      </span>
      {selected && <Check size={20} aria-hidden="true" style={{ flexShrink: 0 }} />}
    </button>
  );
}

function GroupLabel({ children }) {
  return (
    <div
      className="text-token-subtitle-bold"
      style={{ color: "var(--text-secondary)", padding: "var(--spacing-md) 0 var(--spacing-xs)" }}
    >
      {children}
    </div>
  );
}

const NEARBY_COUNT = 5;

// Busca + seleção múltipla de praias. Sem busca: as mais próximas em destaque (se a
// localização já foi liberada) ou ordem alfabética por estado.
// allowLocationRequest=false esconde o botão de localização (o onboarding tem um passo próprio).
export default function BeachPicker({ selected, onToggle, loading = false, listMaxHeight, onLocationResult, allowLocationRequest = true }) {
  const [query, setQuery] = useState("");
  const [coords, setCoords] = useState(() => getCachedCoords());
  // idle | asking | denied
  const [geoState, setGeoState] = useState("idle");
  const canAskLocation = allowLocationRequest && !coords && typeof navigator !== "undefined" && "geolocation" in navigator;

  async function askLocation() {
    setGeoState("asking");
    try {
      setCoords(await requestLocation());
      setGeoState("idle");
      onLocationResult?.(true);
    } catch {
      setGeoState("denied");
      onLocationResult?.(false);
    }
  }
  const q = normalize(query.trim());

  const groups = useMemo(() => {
    if (q) {
      return [{ label: null, names: BEACHES.filter((n) => matchesBeach(n, q)).sort(byName) }];
    }
    if (coords) {
      const dist = (n) => haversineKm(coords.lat, coords.lng, BEACHES_META[n].lat, BEACHES_META[n].lng);
      const byDist = [...BEACHES].sort((a, b) => dist(a) - dist(b));
      return [
        { label: "Perto de você", names: byDist.slice(0, NEARBY_COUNT) },
        { label: "Todas as praias", names: byDist.slice(NEARBY_COUNT) },
      ];
    }
    const byState = {};
    for (const n of BEACHES) (byState[BEACHES_META[n].state] ??= []).push(n);
    return Object.keys(byState)
      .sort(byName)
      .map((state) => ({ label: state, names: byState[state].sort(byName) }));
  }, [q, coords]);

  const selectedNames = [...selected].sort(byName);
  const empty = groups.every((g) => g.names.length === 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
      <div style={{ position: "relative" }}>
        <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)", zIndex: 1 }} />
        <Input
          type="text"
          placeholder="Buscar praia..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Buscar praia"
          className="pl-11 h-12"
        />
        {query && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setQuery("")}
            aria-label="Limpar busca"
            style={{ position: "absolute", right: 4, top: "50%", transform: "translateY(-50%)" }}
          >
            ×
          </Button>
        )}
      </div>

      {canAskLocation && (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-xs)" }}>
          <Button
            type="button"
            variant="outline"
            onClick={askLocation}
            disabled={geoState === "asking"}
            className="h-[var(--touch-target)] self-start text-[var(--text-primary)]"
          >
            <MapPin size={16} aria-hidden="true" />
            {geoState === "asking" ? "Buscando localização…" : "Usar minha localização"}
          </Button>
          {geoState === "denied" ? (
            <p role="alert" className="text-token-body" style={{ color: "var(--text-secondary)", margin: 0 }}>
              Sem acesso à localização. Dá pra liberar nas configurações do navegador.
            </p>
          ) : (
            <p className="text-token-body" style={{ color: "var(--text-secondary)", margin: 0 }}>
              Mostra as praias mais perto de você, aqui e na home.
            </p>
          )}
        </div>
      )}

      {selectedNames.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-sm)" }}>
          {selectedNames.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => onToggle(name)}
              aria-label={`Remover ${name}`}
              className="text-token-body-bold"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--spacing-xs)",
                minHeight: 36,
                padding: "0 var(--spacing-sm) 0 12px",
                borderRadius: "var(--radius-full)",
                border: "1px solid var(--text-primary)",
                background: "var(--surface-primary)",
                color: "var(--text-primary)",
                cursor: "pointer",
              }}
            >
              {name}
              <X size={16} aria-hidden="true" />
            </button>
          ))}
        </div>
      )}

      <div style={listMaxHeight ? { maxHeight: listMaxHeight, overflowY: "auto" } : undefined}>
        {loading ? (
          Array.from({ length: 6 }, (_, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-xs)", padding: "var(--spacing-sm) 0" }}>
              <SkeletonPulse width="45%" height={14} />
              <SkeletonPulse width="20%" height={10} />
            </div>
          ))
        ) : empty ? (
          <StateMessage icon={Search} description="Nenhuma praia encontrada." compact />
        ) : (
          groups.map((g) => (
            <div key={g.label ?? "results"}>
              {g.label && <GroupLabel>{g.label}</GroupLabel>}
              {g.names.map((name) => (
                <BeachRow key={name} name={name} selected={selected.has(name)} onToggle={onToggle} />
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
