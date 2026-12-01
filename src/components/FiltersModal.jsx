import { useState, useMemo, useEffect } from "react";
import { ChevronDown, Calendar } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import DateFilterModal from "@/components/DateFilterModal";
import { BEACHES, CONDITIONS } from "@/lib/constants";
import { fetchForecastAll } from "@/lib/api";
import { getToday, parseDateLabel } from "@/lib/dates";
import { getCachedList } from "@/lib/listCache";
import {
  getLocationTree,
  matchesLocation,
  regionLabel,
  EMPTY_FILTERS,
  DEFAULT_COUNTRY,
} from "@/lib/locations";

// Valor do item "Todos/Todas" no RadioGroup (o Radix não aceita null).
const ALL = "__all__";

// Previsão do dia escolhido no rascunho, para contar praias por condição.
// O dia que a Home já carregou vem pronto; outro dia sai do cache ou da API.
// Lista incompleta (a API ainda não tinha todas as praias) vale como "sem número":
// contar só uma parte travaria o botão em "Ver 0 praias" sem motivo.
const complete = (beaches) => (beaches?.length >= BEACHES.length ? beaches : null);

function useDayForecast(day, loadedDay, loadedBeaches) {
  const [other, setOther] = useState({ day: null, beaches: null });

  const cached = day === loadedDay ? null : getCachedList(day);
  const needsFetch = day !== loadedDay && !cached;

  useEffect(() => {
    if (!needsFetch) return;
    const controller = new AbortController();
    fetchForecastAll(day, controller.signal)
      .then(({ beaches }) => setOther({ day, beaches: complete(beaches) }))
      .catch(() => {});
    return () => controller.abort();
  }, [day, needsFetch]);

  if (day === loadedDay) return complete(loadedBeaches);
  return cached ?? (other.day === day ? other.beaches : null);
}

/**
 * Filtros da Home: data, condição e local, aplicados juntos em "Ver N praias".
 * - Data: campo que abre o calendário (DateFilterModal) num modal por cima.
 * - Condição: chips de seleção múltipla; nenhum ligado = todas.
 * - Local: país → estado → cidade, um de cada, em cascata. Trocar um nível limpa
 *   os de baixo, então não existe combinação impossível.
 *
 * @param {object} value - filtros aplicados ({ day, conds, country, region, city })
 * @param {string} loadedDay - dia cuja previsão a Home já tem
 * @param {Array} loadedBeaches - previsão desse dia ([{ beach, cond }])
 * @param {function} onApply - recebe os filtros novos
 * @param {React.ReactNode} trigger - elemento que abre o modal
 */
export default function FiltersModal({ value, loadedDay, loadedBeaches, onApply, trigger }) {
  const tree = useMemo(getLocationTree, []);
  const initialDraft = (v) =>
    v.country ? v : { ...v, ...EMPTY_FILTERS, country: tree.some(c => c.name === DEFAULT_COUNTRY) ? DEFAULT_COUNTRY : null };

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(() => initialDraft(value));
  // O país padrão só ajuda a abrir o estado; se a pessoa não mexer no local,
  // ele não vira filtro (quem filtra só por condição não perde as praias de fora).
  const [locationTouched, setLocationTouched] = useState(false);

  const handleOpenChange = (next) => {
    if (next) {
      setDraft(initialDraft(value));
      setLocationTouched(false);
    }
    setOpen(next);
  };

  const effective = !value.country && !locationTouched ? { ...draft, ...EMPTY_FILTERS } : draft;

  const country = tree.find(c => c.name === draft.country);
  const region = country?.regions.find(r => r.code === draft.region);

  const editLocation = (fn) => {
    setLocationTouched(true);
    setDraft(fn);
  };
  const setCountry = (name) => editLocation(d => ({ ...d, country: name, region: null, city: null }));
  const setRegion = (code) => editLocation(d => ({ ...d, region: code === ALL ? null : code, city: null }));
  const setCity = (name) => editLocation(d => ({ ...d, city: name === ALL ? null : name }));
  const setDay = (day) => setDraft(d => ({ ...d, day }));
  const toggleCond = (key) =>
    setDraft(d => ({ ...d, conds: d.conds.includes(key) ? d.conds.filter(c => c !== key) : [...d.conds, key] }));

  // Contagem: praias do local escolhido, no dia escolhido. Enquanto a previsão
  // de outro dia carrega, o botão fica sem número.
  const dayBeaches = useDayForecast(draft.day, loadedDay, loadedBeaches);
  const inLocation = dayBeaches?.filter(b => matchesLocation(b.beach, effective)) ?? null;
  const condCount = (key) => inLocation?.filter(b => b.cond === key).length;
  const resultCount = inLocation
    ? inLocation.filter(b => !draft.conds.length || draft.conds.includes(b.cond)).length
    : null;

  const label = regionLabel(draft.country);

  const apply = () => {
    onApply(effective);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        className="max-w-[420px] p-6 gap-0 max-h-[100dvh] overflow-y-auto"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <DialogHeader className="mb-6">
          <DialogTitle className="text-token-headline">Filtros</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-6">
          <Field label="Data">
            <DateFilterModal
              key={draft.day}
              initialDate={draft.day}
              onApply={setDay}
              trigger={
                <Button
                  variant="outline"
                  size="xl"
                  aria-label={`Data: ${parseDateLabel(draft.day)}`}
                  className="w-full justify-between px-4 text-[var(--text-primary)] font-normal"
                >
                  <span className="truncate">{parseDateLabel(draft.day)}</span>
                  <Calendar className="w-4 h-4 shrink-0" />
                </Button>
              }
            />
          </Field>

          <Field label="Condição">
            <div className="flex flex-wrap gap-2">
              {Object.entries(CONDITIONS).map(([key, c]) => {
                const on = draft.conds.includes(key);
                const n = condCount(key);
                return (
                  <Button
                    key={key}
                    variant={on ? "default" : "outline"}
                    aria-pressed={on}
                    onClick={() => toggleCond(key)}
                    className={`h-11 px-3 rounded-[var(--radius-rounded)] font-normal ${on ? "" : "text-[var(--text-primary)]"}`}
                  >
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: c.color, flexShrink: 0 }} />
                    {c.label}
                    {n != null && (
                      <span style={{ color: on ? "inherit" : "var(--text-secondary)", opacity: on ? 0.7 : 1 }}>{n}</span>
                    )}
                  </Button>
                );
              })}
            </div>
          </Field>

          <div className="flex flex-col gap-4">
            <Select
              label="País"
              value={draft.country}
              placeholder="Escolhe um país"
              options={tree.map(c => ({ value: c.name, name: c.name, count: c.count }))}
              onChange={setCountry}
            />

            <Select
              label={label}
              value={draft.region ?? ALL}
              disabled={!country}
              allLabel="Todos"
              options={(country?.regions ?? []).map(r => ({ value: r.code, name: r.name, count: r.count }))}
              onChange={setRegion}
            />

            <Select
              label="Cidade"
              value={draft.city ?? ALL}
              disabled={!region}
              placeholder={!region ? `Escolhe ${label === "Província" || label === "Região" ? "uma" : "um"} ${label.toLowerCase()} antes` : undefined}
              allLabel="Todas"
              options={(region?.cities ?? []).map(x => ({ value: x.name, name: x.name, count: x.count }))}
              onChange={setCity}
            />
          </div>
        </div>

        <div className="flex gap-3 pt-6">
          <Button
            variant="outline"
            size="xl"
            onClick={() => editLocation({ ...EMPTY_FILTERS, day: getToday(), conds: [] })}
            className="text-[var(--text-primary)]"
          >
            Limpar
          </Button>
          <Button size="xl" onClick={apply} disabled={resultCount === 0} className="flex-1">
            {resultCount == null ? "Ver praias" : resultCount === 1 ? "Ver 1 praia" : `Ver ${resultCount} praias`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-token-body-bold" style={{ color: "var(--text-primary)" }}>{label}</span>
      {children}
    </div>
  );
}

// Dropdown de seleção única com label em cima.
// Com `allLabel`, a primeira opção é "Todos/Todas" (valor ALL). Desabilitado mostra o placeholder.
function Select({ label, value, options, onChange, allLabel, placeholder, disabled = false }) {
  const current =
    value === ALL ? allLabel
      : options.find(o => o.value === value)?.name;
  const shown = disabled ? (placeholder ?? allLabel) : (current ?? placeholder);
  const muted = disabled || !current || value === ALL;

  return (
    <div className="flex flex-col gap-2">
      <span className="text-token-body-bold" style={{ color: "var(--text-primary)" }}>{label}</span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild disabled={disabled}>
          <Button
            variant="outline"
            size="xl"
            aria-label={`${label}: ${shown}`}
            className="w-full justify-between px-4 text-[var(--text-primary)] font-normal"
          >
            <span className="truncate" style={{ color: muted ? "var(--text-secondary)" : "var(--text-primary)" }}>
              {shown}
            </span>
            <ChevronDown className="w-4 h-4 shrink-0" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="w-[var(--radix-dropdown-menu-trigger-width)] max-h-[min(50dvh,var(--radix-dropdown-menu-content-available-height))] overflow-y-auto"
        >
          <DropdownMenuRadioGroup value={value ?? ""} onValueChange={onChange}>
            {allLabel && <DropdownMenuRadioItem value={ALL}>{allLabel}</DropdownMenuRadioItem>}
            {options.map(o => (
              <DropdownMenuRadioItem key={o.value} value={o.value}>
                <span>
                  {o.name}
                  <span style={{ color: "var(--text-secondary)", marginLeft: 6 }}>{o.count}</span>
                </span>
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
