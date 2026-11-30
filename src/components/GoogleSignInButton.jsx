import { useEffect, useRef, useState } from "react";
import { usePostHog } from "@posthog/react";
import { initGoogle } from "@/lib/googleIdentity";
import { isIosStandalone } from "@/lib/displayMode";

// Botão "Entrar com Google".
// Usa o botão oficial do Google (GIS): o login acontece pelo ondina.surf e o Google mostra
// "ondina.surf" em vez do endereço do Supabase. O Supabase só recebe o token no fim.
// Mostra `children` (o nosso botão, que faz o login por redirect) quando:
// - o script do Google ainda não carregou ou não carrega (bloqueador, offline);
// - é o app instalado no iPhone, onde o popup do Google pode não voltar para o app
//   (lá o nosso botão usa signInWithGoogleSmart: balão do Google e, se falhar, redirect).
const MAX_WIDTH = 400; // limite do botão do Google

export default function GoogleSignInButton({ children, onError }) {
  const posthog = usePostHog();
  const wrapperRef = useRef(null);
  const gisRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (isIosStandalone()) return;
    let cancelled = false;

    (async () => {
      // Fecha o balão do One Tap, se estiver aberto: o Google só guarda uma configuração por vez.
      window.google?.accounts?.id?.cancel();
      const ok = await initGoogle({
        useFedcmButton: true,
        onResult: ({ error }) => {
          posthog?.capture("google_button_login", { success: !error });
          if (error) onError?.();
        },
      });
      if (!ok || cancelled || !gisRef.current) return;
      const width = Math.min(MAX_WIDTH, wrapperRef.current?.offsetWidth || MAX_WIDTH);
      window.google.accounts.id.renderButton(gisRef.current, {
        type: "standard",
        theme: "outline",
        size: "large",
        shape: "pill",
        text: "continue_with",
        logo_alignment: "center",
        locale: "pt-BR",
        width,
      });
      setReady(true);
    })();

    return () => { cancelled = true; };
  }, []);

  return (
    <div ref={wrapperRef} style={{ width: "100%" }}>
      <div ref={gisRef} style={{ display: ready ? "flex" : "none", justifyContent: "center", minHeight: 44 }} />
      {!ready && children}
    </div>
  );
}
