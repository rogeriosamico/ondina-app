import { splashCss } from "@/lib/splash";

const CSS = splashCss(".page-loading");

// Enquanto o código de uma página baixa (navegação dentro do app), mostra a mesma capa
// da abertura do site, em vez de uma tela em branco.
export default function PageLoading() {
  return (
    <>
      <style>{CSS}</style>
      <div className="page-loading" role="status" aria-label="Carregando">
        <i />
      </div>
    </>
  );
}
