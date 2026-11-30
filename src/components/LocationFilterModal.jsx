import { useState, useMemo } from "react";
import { ChevronDown } from "lucide-react";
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
import { BEACHES } from "@/lib/constants";
import {
  getLocationTree,
  matchesLocation,
  regionLabel,
  EMPTY_FILTERS,
  DEFAULT_COUNTRY,
} from "@/lib/locations";

// Valor do item "Todos/Todas" no RadioGroup (o Radix não aceita null).
const ALL = "__all__";

/**
 * Filtro de local da Home: país → estado → cidade, um de cada, em cascata.
 * O estado só abre com país escolhido e a cidade só com estado escolhido.
 * Trocar um nível limpa os de baixo, então não existe combinação impossível.
 * A seleção só vale ao tocar em "Ver N praias".
 *
 * @param {object} value - filtro aplicado ({ country, region, city })
 * @param {function} onApply - recebe o filtro novo
 * @param {React.ReactNode} trigger - elemento que abre o modal
 */
export default function LocationFilterModal({ value, onApply, trigger }) {
  const tree = useMemo(getLocationTree, []);
  const initialDraft = (v) =>
    v.country ? v : { ...EMPTY_FILTERS, country: tree.some(c => c.name === DEFAULT_COUNTRY) ? DEFAULT_COUNTRY : null };

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(() => initialDraft(value));

  const handleOpenChange = (next) => {
    if (next) setDraft(initialDraft(value));
    setOpen(next);
  };

  const country = tree.find(c => c.name === draft.country);
  const region = country?.regions.find(r => r.code === draft.region);

  const setCountry = (name) => setDraft({ country: name, region: null, city: null });
  const setRegion = (code) => setDraft(d => ({ ...d, region: code === ALL ? null : code, city: null }));
  const setCity = (name) => setDraft(d => ({ ...d, city: name === ALL ? null : name }));

  const resultCount = BEACHES.filter(b => matchesLocation(b, draft)).length;
  const label = regionLabel(draft.country);

  const apply = () => {
    onApply(draft);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        className="max-w-[420px] p-6 gap-0"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <DialogHeader className="mb-6">
          <DialogTitle className="text-token-headline">Filtrar por local</DialogTitle>
        </DialogHeader>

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

        <div className="flex gap-3 pt-6">
          <Button
            variant="outline"
            size="xl"
            onClick={() => setDraft(EMPTY_FILTERS)}
            className="text-[var(--text-primary)]"
          >
            Limpar
          </Button>
          <Button size="xl" onClick={apply} disabled={resultCount === 0} className="flex-1">
            {resultCount === 1 ? "Ver 1 praia" : `Ver ${resultCount} praias`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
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
