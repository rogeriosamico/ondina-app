// Baixa um pedaço do app (import dinâmico). O site é republicado todo dia e cada publicação
// troca os nomes dos arquivos: quem está com a aba aberta de antes pede um arquivo que não
// existe mais. Nesse caso recarrega a página uma vez, já na versão nova e na mesma URL.
// Se falhar de novo logo depois (30s), não recarrega: o erro sobe, para não entrar em loop.
const KEY = "ondina|chunk-reload";
const LOOP_GUARD_MS = 30 * 1000;

export function loadChunk(loader) {
  return loader().catch((err) => {
    let last = 0;
    try { last = Number(sessionStorage.getItem(KEY)) || 0; } catch { /* sem sessionStorage */ }
    // Sem rede o arquivo não sumiu; recarregar só trocaria o app pela tela de offline.
    if (navigator.onLine && Date.now() - last > LOOP_GUARD_MS) {
      try { sessionStorage.setItem(KEY, String(Date.now())); } catch { /* segue sem trava */ }
      window.location.reload();
      return new Promise(() => {}); // a página vai recarregar; não renderiza erro no meio
    }
    throw err;
  });
}
