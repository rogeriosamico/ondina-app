import { useState, useEffect } from "react";
import { reverseGeocode } from "@/lib/geo";

const GEO_COORDS_KEY = "geo_coords";
const GEO_LABEL_KEY  = "geo_label";

// Coordenadas já obtidas antes, sem pedir permissão de novo.
export function getCachedCoords() {
  return readCache();
}

// Pede a localização sob demanda (ex.: botão no onboarding) e grava no mesmo cache
// que a home usa. Resolve com { lat, lng } ou rejeita se negada/indisponível.
export function requestLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) { reject(new Error("unavailable")); return; }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        localStorage.setItem(GEO_COORDS_KEY, JSON.stringify(coords));
        // O nome da cidade é só para o header da home; não precisa esperar.
        reverseGeocode(coords.lat, coords.lng).then((label) => {
          if (label) localStorage.setItem(GEO_LABEL_KEY, label);
        }).catch(() => {});
        resolve(coords);
      },
      (err) => reject(err),
      { timeout: 15000, maximumAge: 10 * 60 * 1000 },
    );
  });
}

// Traduz o erro do navegador. code 1 = negado/bloqueado para o site, 2 = o aparelho
// não achou a posição (ex.: Serviços de Localização desligados), 3 = demorou demais.
export function locationErrorKind(err) {
  if (err?.code === 1) return "blocked";
  if (err?.code === 3) return "timeout";
  return "unavailable";
}

// Estado atual da permissão sem disparar o pedido. onChange avisa quando o usuário
// muda a permissão pelo cadeado do navegador. Devolve uma função para parar de ouvir.
export function watchLocationPermission(onChange) {
  let status;
  let cancelled = false;
  const handler = () => onChange(status.state);
  navigator.permissions?.query({ name: "geolocation" })
    .then((s) => {
      if (cancelled) return;
      status = s;
      onChange(s.state);
      s.addEventListener("change", handler);
    })
    .catch(() => {});
  return () => {
    cancelled = true;
    status?.removeEventListener("change", handler);
  };
}

function readCache() {
  try {
    const raw = localStorage.getItem(GEO_COORDS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function useGeolocation() {
  const [coords, setCoords] = useState(() => readCache());
  const [cityLabel, setCityLabel] = useState(() => localStorage.getItem(GEO_LABEL_KEY));
  const [status, setStatus] = useState(() => readCache() ? "granted" : "pending");

  useEffect(() => {
    if (!navigator.geolocation) {
      if (!readCache()) setStatus("denied");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const newCoords = { lat, lng };
        setCoords(newCoords);
        localStorage.setItem(GEO_COORDS_KEY, JSON.stringify(newCoords));

        const label = await reverseGeocode(lat, lng);
        setCityLabel(label);
        if (label) localStorage.setItem(GEO_LABEL_KEY, label);

        setStatus("granted");
      },
      (err) => {
        // Falha passageira (aparelho sem sinal, tempo esgotado): segue com a última posição.
        // Só esquece a posição salva quando a pessoa nega a permissão.
        if (locationErrorKind(err) !== "blocked" && readCache()) return;
        localStorage.removeItem(GEO_COORDS_KEY);
        localStorage.removeItem(GEO_LABEL_KEY);
        setCoords(null);
        setCityLabel(null);
        setStatus("denied");
      }
    );
  }, []);

  return { status, coords, cityLabel };
}
