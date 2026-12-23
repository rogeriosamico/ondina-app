// Texto da página /privacidade. Usado pelo app (PrivacyPage) e pelo pré-render.
// Sem imports com "@/": o script do build roda no Node puro.
// O texto tem que conferir com o que o app faz. Mudou dado coletado, serviço ou prazo?
// Atualizar aqui e em PRIVACY_UPDATED.
import { SITE_URL } from "./seo.js";

export const PRIVACY_PATH = "/privacidade";
export const PRIVACY_URL = `${SITE_URL}${PRIVACY_PATH}`;
export const PRIVACY_TITLE = "Política de privacidade | Ondina";
export const PRIVACY_HEADING = "Política de privacidade";
export const PRIVACY_DESCRIPTION = "Quais dados o Ondina guarda, para que servem, com quais serviços são compartilhados e como pedir a exclusão.";
export const PRIVACY_UPDATED = "23 de dezembro de 2026";
export const PRIVACY_CONTACT = "contato@ondina.surf";

export const PRIVACY_INTRO =
  "Dá pra ver a previsão no Ondina sem criar conta. Aqui a gente explica quais dados o app usa, para quê, por quanto tempo eles ficam guardados e como apagar. A gente não vende seus dados nem mostra anúncios.";

// Cada seção: paragraphs (antes), items (lista, com termo em negrito) e after (depois da lista).
export const PRIVACY_SECTIONS = [
  {
    title: "Quem é o responsável",
    paragraphs: [
      `O Ondina é um projeto de Rogério Samico, responsável pelos dados descritos aqui. Para qualquer assunto de privacidade, escreve para ${PRIVACY_CONTACT}.`,
    ],
  },
  {
    title: "Quais dados a gente usa e para quê",
    items: [
      { term: "Conta", text: "e-mail e senha, para você entrar. A senha é guardada de forma cifrada. Se você entra com Google, a gente recebe seu nome, e-mail e foto da conta Google." },
      { term: "Perfil", text: "nome, foto, pranchas, nível e tempo de surf. Tudo opcional. A foto que você envia fica num endereço público: quem tiver o link consegue abrir." },
      { term: "Favoritas e alertas", text: "as praias que você favoritou e as que têm alerta ligado, para montar sua lista e mandar o e-mail quando der Bom." },
      { term: "Localização", text: "só se você liberar, para mostrar as praias mais perto. A coordenada fica no seu aparelho e é enviada ao OpenStreetMap apenas para descobrir o nome da cidade. A gente não guarda sua coordenada nos nossos servidores." },
      { term: "Uso do app", text: "páginas abertas, cliques, tipo de aparelho e navegador, erros, endereço IP e a região aproximada que ele indica, para entender o que funciona e o que melhorar. Se você entra na conta, esse uso fica ligado a ela." },
      { term: "Gravações de tela", text: "a gente grava como as páginas do Ondina são usadas (toques, rolagem e o que aparece nelas) e gera mapas de calor. Nome, e-mail, foto e o que você digita ficam escondidos. Nada fora do Ondina é gravado." },
    ],
  },
  {
    title: "Como desligar a gravação de tela",
    paragraphs: [
      "A gravação de tela e os mapas de calor ajudam a gente a melhorar o app. Eles se apoiam no legítimo interesse, como prevê a LGPD, e você pode se opor desligando o botão abaixo.",
      "Desligando, o PostHog e o Microsoft Clarity param de gravar neste aparelho. A contagem de páginas abertas e cliques continua. Em outro aparelho ou navegador, ou se você limpar os dados do site, precisa desligar de novo.",
    ],
    toggle: "recording",
  },
  {
    title: "O que fica no seu aparelho",
    paragraphs: [
      "O navegador guarda sua sessão, a localização que você liberou, as praias vistas recentemente e algumas preferências, como filtros. As ferramentas de análise também usam cookies e armazenamento do navegador para reconhecer o mesmo aparelho. Dá pra apagar tudo limpando os dados do site no navegador.",
    ],
  },
  {
    title: "Com quem os dados são compartilhados",
    paragraphs: ["Só com os serviços que fazem o app funcionar, cada um com a parte de que precisa:"],
    items: [
      { term: "Supabase", text: "login, perfil, foto, favoritas e alertas." },
      { term: "Vercel", text: "hospedagem do site. Recebe dados técnicos de acesso, como o endereço IP." },
      { term: "Resend", text: "envio dos e-mails de alerta. Recebe seu e-mail e o conteúdo da mensagem." },
      { term: "PostHog", text: "análise de uso, gravações e mapas de calor." },
      { term: "Microsoft Clarity", text: "gravações e mapas de calor." },
      { term: "Google", text: "login com Google e as fontes do site. Recebe dados técnicos de acesso, mesmo sem login." },
      { term: "OpenStreetMap", text: "recebe a coordenada, se você liberar a localização, e devolve o nome da cidade." },
    ],
    after: ["Alguns desses serviços guardam dados fora do Brasil, como nos Estados Unidos."],
  },
  {
    title: "Por quanto tempo ficam guardados",
    items: [
      { term: "Conta, perfil, favoritas e alertas", text: "enquanto a conta existir." },
      { term: "Uso do app no PostHog", text: "12 meses. A limpeza é mensal, então pode levar até uns dois meses a mais." },
      { term: "Gravações no PostHog", text: "30 dias. Mapas de calor, 90 dias." },
      { term: "Gravações no Microsoft Clarity", text: "30 dias, ou 9 meses se a gente marcar a gravação para rever. Mapas de calor, 9 meses." },
      { term: "Registro dos e-mails de alerta no Resend", text: "30 dias." },
    ],
    after: [
      "Gravações feitas antes de 23 de dezembro de 2026 ainda podem mostrar nome, e-mail e foto. As que não foram marcadas expiram até o fim de janeiro de 2027.",
    ],
  },
  {
    title: "Como excluir sua conta",
    paragraphs: [
      "Em Perfil, no bloco Conta, toca em Excluir conta e confirma. Não dá pra desfazer.",
      "Na hora, a gente apaga login, perfil, foto, favoritas e alertas, e limpa o que o app guardou no aparelho que você está usando. Em outros aparelhos, limpa os dados do site no navegador.",
      "Algumas coisas não somem na hora:",
    ],
    items: [
      { term: "PostHog", text: "a gente pede a exclusão do seu histórico de uso e das gravações logo em seguida, mas os eventos são apagados em lotes e isso pode levar dias ou semanas. Mapas de calor não podem ser apagados por pessoa e expiram no prazo acima." },
      { term: "Microsoft Clarity", text: "não permite apagar os dados de uma pessoa só. As gravações, que não mostram seu nome, e-mail nem foto, expiram nos prazos acima." },
      { term: "Resend", text: "o registro dos e-mails já enviados expira no prazo acima." },
      { term: "Cópias de segurança", text: "os serviços podem manter cópias por mais tempo. No PostHog, até cerca de 12 meses." },
    ],
    after: ["Depois da exclusão fica só um registro anônimo de que uma conta foi excluída, sem ligação com você."],
  },
  {
    title: "Seus direitos",
    paragraphs: [
      "Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir para saber quais dados a gente tem, receber uma cópia, corrigir, apagar, se opor a um uso ou tirar uma permissão que deu.",
      "Nome, foto e o resto do perfil você corrige direto em Perfil. A localização você bloqueia nas permissões do navegador. Os alertas você desliga em Alertas.",
      `Para o resto, escreve para ${PRIVACY_CONTACT}, de preferência pelo e-mail da sua conta. A gente responde em até 15 dias. Se a resposta não resolver, você pode reclamar na Autoridade Nacional de Proteção de Dados (ANPD).`,
    ],
  },
  {
    title: "Mudanças nesta política",
    paragraphs: ["Quando algo mudar no app, a gente atualiza esta página e a data no topo."],
  },
];
