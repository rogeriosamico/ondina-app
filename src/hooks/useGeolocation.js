import { useState, useEffect, useCallback } from "react";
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
        saveCoords(coords);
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

const GEO_TS_KEY = "geo_ts";
const REFRESH_AFTER_MS = 6 * 60 * 60 * 1000;

function saveCoords(coords) {
  localStorage.setItem(GEO_COORDS_KEY, JSON.stringify(coords));
  localStorage.setItem(GEO_TS_KEY, String(Date.now()));
}

function isStale() {
  const ts = Number(localStorage.getItem(GEO_TS_KEY));
  return !ts || Date.now() - ts > REFRESH_AFTER_MS;
}

function clearCache() {
  localStorage.removeItem(GEO_COORDS_KEY);
  localStorage.removeItem(GEO_LABEL_KEY);
  localStorage.removeItem(GEO_TS_KEY);
}

// Com posição salva, não chama a API ao abrir: no PWA o navegador pergunta de novo
// a cada abertura. Só atualiza em segundo plano se a permissão já estiver concedida
// (sem modal); fora isso, usa a última posição. A pessoa pode atualizar com refresh().
export function useGeolocation() {
  const [coords, setCoords] = useState(() => readCache());
  const [cityLabel, setCityLabel] = useState(() => localStorage.getItem(GEO_LABEL_KEY));
  const [status, setStatus] = useState(() => readCache() ? "granted" : "pending");

  const fetchPosition = useCallback(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        const newCoords = { lat, lng };
        setCoords(newCoords);
        saveCoords(newCoords);
        setStatus("granted");

        const label = await reverseGeocode(lat, lng);
        setCityLabel(label);
        if (label) localStorage.setItem(GEO_LABEL_KEY, label);
      },
      (err) => {
        // Falha passageira: segue com a última posição. Só esquece quando negada.
        if (locationErrorKind(err) !== "blocked" && readCache()) return;
        clearCache();
        setCoords(null);
        setCityLabel(null);
        setStatus("denied");
      },
    );
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) {
      if (!readCache()) setStatus("denied");
      return;
    }
    if (!readCache()) { fetchPosition(); return; }

    // Tem cache: só mexe se a permissão for conhecida.
    if (!navigator.permissions?.query) return;
    navigator.permissions.query({ name: "geolocation" }).then((s) => {
      if (s.state === "denied") {
        clearCache();
        setCoords(null);
        setCityLabel(null);
        setStatus("denied");
      } else if (s.state === "granted" && isStale()) {
        fetchPosition();
      }
    }).catch(() => {});
  }, [fetchPosition]);

  return { status, coords, cityLabel, refresh: fetchPosition };
}
