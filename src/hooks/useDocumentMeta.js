import { useEffect } from "react";
import { serializeJsonLd } from "@/lib/jsonLd";

// Atualiza title, description, canonical, dados estruturados e robots ao navegar dentro da SPA.
// O HTML inicial de cada página já vem com essas tags do build (scripts/prerender.js);
// aqui elas acompanham as trocas de rota. Ao sair da página, volta o que estava antes.
function upsert(selector, create) {
  let el = document.head.querySelector(selector);
  const existed = Boolean(el);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return { el, existed };
}

function setAttr({ el, existed }, attr, value, cleanups) {
  const prev = el.getAttribute(attr);
  el.setAttribute(attr, value);
  cleanups.push(() => {
    if (existed) {
      if (prev == null) el.removeAttribute(attr);
      else el.setAttribute(attr, prev);
    } else {
      el.remove();
    }
  });
}

export function useDocumentMeta({ title, description, canonical, jsonLd, noindex = false }) {
  const jsonLdText = jsonLd ? serializeJsonLd(jsonLd) : null;

  useEffect(() => {
    const cleanups = [];
    // O bloco que veio no HTML do build é da página de entrada: sai em qualquer troca de rota.
    document.getElementById("jsonld")?.remove();
    if (jsonLdText) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "jsonld";
      script.textContent = jsonLdText;
      document.head.appendChild(script);
      cleanups.push(() => script.remove());
    }
    if (title) {
      const prev = document.title;
      document.title = title;
      cleanups.push(() => { document.title = prev; });
    }
    if (description) {
      const tag = upsert('meta[name="description"]', () => {
        const m = document.createElement("meta");
        m.name = "description";
        return m;
      });
      setAttr(tag, "content", description, cleanups);
    }
    if (canonical && !noindex) {
      const tag = upsert('link[rel="canonical"]', () => {
        const l = document.createElement("link");
        l.rel = "canonical";
        return l;
      });
      setAttr(tag, "href", canonical, cleanups);
    }
    if (noindex) {
      // Página fora do índice não aponta canonical para outra.
      const canon = document.head.querySelector('link[rel="canonical"]');
      if (canon) {
        canon.remove();
        cleanups.push(() => document.head.appendChild(canon));
      }
      const tag = upsert('meta[name="robots"]', () => {
        const m = document.createElement("meta");
        m.name = "robots";
        return m;
      });
      setAttr(tag, "content", "noindex, nofollow", cleanups);
    }
    return () => cleanups.reverse().forEach((fn) => fn());
  }, [title, description, canonical, jsonLdText, noindex]);
}
