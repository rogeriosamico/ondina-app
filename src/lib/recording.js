// Gravação de tela e mapas de calor (PostHog e Microsoft Clarity): ligada por padrão, a pessoa
// desliga em /privacidade. A escolha vale só neste aparelho.
// A mesma chave é lida no index.html, antes de carregar o Clarity.
export const NO_RECORDING_KEY = "ondina_no_recording";

export function isRecordingAllowed() {
  try {
    return localStorage.getItem(NO_RECORDING_KEY) !== "1";
  } catch {
    return true;
  }
}

export function setRecordingAllowed(allowed, posthog) {
  try {
    if (allowed) localStorage.removeItem(NO_RECORDING_KEY);
    else localStorage.setItem(NO_RECORDING_KEY, "1");
  } catch {
    // Sem localStorage, vale só até fechar a página.
  }
  posthog?.set_config({ disable_session_recording: !allowed, capture_heatmaps: allowed });
  if (allowed) {
    // O Clarity volta na próxima vez que o app abrir.
    posthog?.startSessionRecording();
  } else {
    posthog?.stopSessionRecording();
    // "stop" é do próprio script do Clarity, fora da documentação: conferir ao atualizar.
    window.clarity?.("stop");
  }
}
