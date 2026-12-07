import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUp, ArrowDown, Wind, Timer, Sun, Moon, Cloud, CloudMoon, CloudRain, CloudMoonRain,
  CloudLightning, ChevronDown,
} from "lucide-react";
import Header from "@/components/Header";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import InfoBlock from "@/components/InfoBlock";
import SwellPowerBar from "@/components/SwellPowerBar";
import TideChart from "@/components/TideChart";
import TimeSlider from "@/components/TimeSlider";
import { Badge } from "@/components/ui/badge";
import { CONDITIONS, COND_DESCS, SW_LABELS } from "@/lib/constants";
import {
  VerdictLadderGraphic, SwellsGraphic, SizeGraphic, PeriodGraphic, WindGraphic,
  CompassGraphic, TidePhasesGraphic, WalkthroughGraphic,
} from "@/components/HowItWorksGraphics";

// Página escondida (sem link no app) que explica como o veredito é calculado.
// Também é a fonte do PDF: docs/como-funciona-o-veredito.pdf é a impressão desta página.
// Regras e números precisam bater com ondina-api/services/forecast.js — ver ALGORITHM.md.

const CSS = `
.hiw { font-family: var(--font-family); color: var(--text-primary); }
.hiw p, .hiw li, .hiw dd { font-size: 15px; line-height: 1.6; color: var(--text-primary); }
.hiw p + p { margin-top: 10px; }
.hiw .muted { color: var(--text-secondary); }
.hiw-section { padding: 40px 0 8px; scroll-margin-top: 16px; }
.hiw-kicker { font-size: var(--font-size-subtitle); font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--text-secondary); margin-bottom: 6px; }
.hiw-h2 { font-size: var(--font-size-title-sm); font-weight: 700; line-height: 1.2; margin-bottom: 14px; }
.hiw-h3 { font-size: var(--font-size-headline); font-weight: 700; line-height: 1.3; margin: 24px 0 8px; }
.hiw-card { background: var(--surface-primary); border: 1px solid var(--border-primary); border-radius: var(--radius-minimal); padding: 16px; break-inside: avoid; }
.hiw-soft { background: var(--surface-terciary); border-radius: var(--radius-minimal); padding: 16px; break-inside: avoid; }
.hiw-stack > * + * { margin-top: 8px; }
.hiw .hiw-list { list-style: disc; padding-left: 20px; }
.hiw .hiw-list li + li { margin-top: 6px; }
.hiw-step { display: grid; grid-template-columns: 32px 1fr; gap: 12px; break-inside: avoid; }
.hiw-step-n { width: 32px; height: 32px; border-radius: 50%; background: var(--surface-secondary); color: var(--text-invert); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; }
.hiw-figure { margin: 12px 0 4px; break-inside: avoid; }
.hiw-arrow { display: flex; justify-content: center; width: 32px; color: var(--text-secondary); margin: 2px 0; }
.hiw-toggle { display: flex; align-items: center; gap: 6px; width: 100%; text-align: left; font-weight: 700; font-size: var(--font-size-button); min-height: var(--touch-target); }
.hiw-curious-body[data-open="false"] { display: none; }
.hiw table { width: 100%; border-collapse: collapse; font-size: 13px; }
.hiw th { text-align: left; font-size: var(--font-size-subtitle); text-transform: uppercase; letter-spacing: .06em; color: var(--text-secondary); font-weight: 700; padding: 8px 6px; border-bottom: 1px solid var(--border-primary); }
.hiw td { padding: 8px 6px; border-bottom: 1px solid var(--border-primary); vertical-align: top; line-height: 1.4; }
.hiw tr { break-inside: avoid; }
.hiw-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.hiw-icon-row { display: grid; grid-template-columns: 44px 1fr; gap: 12px; align-items: start; break-inside: avoid; }
.hiw-icon-box { width: 44px; height: 44px; border-radius: var(--radius-minimal); border: 1px solid var(--border-primary); display: flex; align-items: center; justify-content: center; gap: 2px; font-weight: 700; font-size: 11px; }
.hiw dl dt { font-weight: 700; font-size: 15px; margin-top: 14px; }
.hiw dl dd { margin: 2px 0 0; }
.hiw-toc a { text-decoration: none; color: var(--text-primary); }
.hiw-toc li { padding: 6px 0; border-bottom: 1px solid var(--border-primary); font-size: 15px; display: flex; gap: 10px; }
.hiw-toc li span:first-child { color: var(--text-secondary); width: 22px; flex-shrink: 0; }
.hiw-only-print { display: none; }

@media print {
  @page { size: A4; margin: 16mm 14mm; }
  * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  html, body, main { background: #fff !important; }
  .hiw-noprint, .hiw-toggle { display: none !important; }
  .hiw-only-print { display: block; }
  .hiw-curious-body { display: block !important; }
  .hiw-page { max-width: none !important; padding: 0 !important; }
  .hiw-cover { min-height: 250mm; display: flex; flex-direction: column; justify-content: center; break-after: page; }
  .hiw-section { padding-top: 24px; }
  .hiw-section.hiw-break { break-before: page; padding-top: 0; }
  .hiw-h2, .hiw-h3 { break-after: avoid; }
  .hiw p, .hiw li, .hiw dd { font-size: 12.5px; }
  .hiw table { font-size: 11px; }
}
`;

const SECTIONS = [
  ["vereditos", "Os quatro vereditos"],
  ["dados", "De onde vêm os dados"],
  ["hora", "Como chegamos no veredito de cada hora"],
  ["dia", "Como chegamos no veredito do dia"],
  ["melhores-horas", "Como marcamos as melhores horas"],
  ["tela", "Entendendo a tela, item por item"],
  ["praias", "Cada praia tem sua personalidade"],
  ["limites", "O que o Ondina não vê"],
  ["faq", "Perguntas frequentes"],
  ["glossario", "Glossário"],
];

const EXAMPLE_TIDES = [
  { hour: "02:41", level: 0.4 },
  { hour: "08:55", level: 2.2 },
  { hour: "15:02", level: 0.3 },
  { hour: "21:16", level: 2.1 },
];
const EXAMPLE_BEST = [{ start: 6, end: 10 }];

const SIZE_ROWS = [
  ["flat", "Flat", "abaixo de 0,55 m", "abaixo de 0,3 m"],
  ["marola", "Marola", "0,55 a 0,75 m", "0,3 a 0,7 m"],
  ["bom", "Bom", "0,75 a 1,8 m", "0,7 a 4 m"],
  ["storm", "Storm", "1,8 m ou mais", "4 m ou mais"],
];

function Section({ id, n, title, children, breakBefore = true }) {
  return (
    <section id={id} className={`hiw-section${breakBefore ? " hiw-break" : ""}`}>
      {n && <div className="hiw-kicker">{String(n).padStart(2, "0")}</div>}
      <h2 className="hiw-h2">{title}</h2>
      {children}
    </section>
  );
}

function Curious({ title = "Para os curiosos", children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="hiw-soft" style={{ marginTop: 20 }}>
      <button type="button" className="hiw-toggle" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <ChevronDown size={16} style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .15s" }} />
        {title}
      </button>
      <div className="hiw-only-print hiw-kicker" style={{ marginBottom: 8 }}>{title}</div>
      <div className="hiw-curious-body hiw-stack" data-open={String(open)} style={{ paddingTop: 4 }}>
        {children}
      </div>
    </div>
  );
}

function CondDot({ cond }) {
  return <span className="hiw-dot" style={{ background: CONDITIONS[cond].color }} />;
}

function Step({ n, title, children, last }) {
  return (
    <div>
      <div className="hiw-step">
        <div className="hiw-step-n">{n}</div>
        <div>
          <div className="text-token-headline" style={{ lineHeight: "32px" }}>{title}</div>
          <div className="hiw-stack" style={{ marginTop: 4 }}>{children}</div>
        </div>
      </div>
      {!last && <div className="hiw-arrow"><ArrowDown size={16} /></div>}
    </div>
  );
}

function IconRow({ icon, title, children }) {
  return (
    <div className="hiw-icon-row">
      <div className="hiw-icon-box">{icon}</div>
      <div>
        <div style={{ fontWeight: 700, fontSize: 15 }}>{title}</div>
        <div className="hiw-stack" style={{ marginTop: 2 }}>{children}</div>
      </div>
    </div>
  );
}

export default function HowItWorksPage() {
  const navigate = useNavigate();
  const [scrub, setScrub] = useState(8);

  useDocumentMeta({ title: "Como o Ondina lê o mar", noindex: true });

  return (
    <div className="hiw">
      <style>{CSS}</style>

      <div className="hiw-noprint">
        <Header variant="beach" title="Como funciona" onBack={() => navigate("/")} />
      </div>

      <div className="hiw-page" style={{ width: "100%", maxWidth: 680, margin: "0 auto", padding: "0 16px 80px" }}>

        {/* ── Capa ───────────────────────────────────────────── */}
        <header className="hiw-cover" style={{ paddingTop: 32 }}>
          <div className="hiw-kicker">Ondina · Guia do veredito</div>
          <h1 className="text-token-title" style={{ lineHeight: 1.1, marginBottom: 16 }}>
            Como o Ondina lê o mar
          </h1>
          <p className="muted" style={{ fontSize: 17 }}>
            Tudo o que acontece entre a previsão do tempo e aquele Flat, Marola, Bom ou Storm que aparece na tela.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "24px 0" }}>
            {["flat", "marola", "bom", "storm"].map(c => (
              <Badge key={c} variant={c}>{CONDITIONS[c].label}</Badge>
            ))}
          </div>
          <p>
            O Ondina existe pra responder uma pergunta só: <strong>vale a pena ir surfar?</strong> Por trás da resposta
            tem bastante coisa — tamanho e organização das ondas, vento, maré e o jeito de cada praia. Este guia explica
            tudo isso sem precisar de fórmula. Quem gosta de números encontra os detalhes nos quadros
            "Para os curiosos".
          </p>

          <nav className="hiw-toc" style={{ marginTop: 28 }}>
            <div className="hiw-kicker">Neste guia</div>
            <ol>
              {SECTIONS.map(([id, label], i) => (
                <li key={id}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ol>
          </nav>
        </header>

        {/* ── 1. Vereditos ───────────────────────────────────── */}
        <Section id="vereditos" n={1} title="Os quatro vereditos">
          <p>
            Cada praia, em cada dia e em cada hora, recebe um de quatro vereditos. A cor acompanha o veredito em todo o
            app — no resto, a interface é preto e branco de propósito, pra cor sempre significar condição do mar.
          </p>
          <div className="hiw-stack" style={{ marginTop: 16 }}>
            {[
              ["flat", "Mar parado ou quase. Não tem onda com tamanho pra surfar."],
              ["marola", "Tem onda, mas pequena, bagunçada ou que não se sustenta. Dá pra brincar, principalmente de longboard, mas vá sem grandes expectativas."],
              ["bom", "Onda com tamanho e organização pra uma boa sessão. É o veredito que a gente torce pra ver."],
              ["storm", "O mar passou do tamanho que aquela praia segura: tende a fechar e ficar pesado, e pode ser perigoso. Storm não é \"melhor que Bom\" — é um aviso. Só pra quem tem experiência, e mesmo assim com cuidado."],
            ].map(([c, text]) => (
              <div key={c} className="hiw-card" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <Badge variant={c} style={{ minWidth: 74, justifyContent: "center" }}>{CONDITIONS[c].label}</Badge>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{COND_DESCS[c]}</div>
                  <p className="muted" style={{ marginTop: 2 }}>{text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="hiw-soft" style={{ marginTop: 20 }}>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Feito pensando no longboard</div>
            <p>
              Hoje o Ondina é calibrado pra quem surfa de longboard. Por isso uma onda pequena, mas bem organizada e com
              vento a favor, já pode aparecer como <strong>Bom</strong>. Se você surfa de pranchinha, leia o Bom como
              "tem onda boa pra pegar" e dê uma olhada nos detalhes da hora (período e força do swell) pra ver se é o seu tipo de mar.
            </p>
          </div>
        </Section>

        {/* ── 2. Dados ───────────────────────────────────────── */}
        <Section id="dados" n={2} title="De onde vêm os dados" breakBefore={false}>
          <p>
            O Ondina não inventa a previsão: ele <strong>interpreta</strong> previsões abertas e confiáveis e traduz pra
            linguagem de surfista. Pra cada praia, buscamos hora a hora:
          </p>
          <ul className="hiw-list" style={{ marginTop: 10 }}>
            <li><strong>Ondas</strong> — até duas ondulações chegando ao mesmo tempo, cada uma com tamanho, período e direção (via Open-Meteo, modelo de previsão marinha).</li>
            <li><strong>Vento</strong> — velocidade e direção de onde ele sopra.</li>
            <li><strong>Clima</strong> — temperatura e tipo de tempo (sol, nuvem, chuva, trovoada).</li>
            <li><strong>Sol</strong> — horário do nascer e do pôr do sol, pra saber quais horas contam pro veredito do dia.</li>
            <li><strong>Maré</strong> — nas praias do Brasil, a tábua de marés oficial da Marinha. Fora do Brasil, a maré prevista pelo próprio modelo marinho.</li>
          </ul>
          <p style={{ marginTop: 12 }}>
            A previsão vai de hoje até 7 dias pra frente e é renovada algumas vezes por dia. Como toda previsão, ela fica
            mais certeira quanto mais perto o dia está.
          </p>
        </Section>

        {/* ── 3. Veredito da hora ────────────────────────────── */}
        <Section id="hora" n={3} title="Como chegamos no veredito de cada hora" breakBefore={false}>
          <p>
            Imagine dois surfistas experientes olhando a previsão e conversando: "a ondulação tá de que tamanho? tá
            organizada? e o vento? essa praia funciona com isso?". O Ondina faz essa mesma conversa, só que pra todas as
            24 horas do dia, sempre na mesma ordem:
          </p>

          <div className="hiw-card" style={{ marginTop: 16 }}>
            <VerdictLadderGraphic />
          </div>

          <div className="hiw-card" style={{ marginTop: 16, breakInside: "auto" }}>
            <Step n={1} title="Qual ondulação manda?">
              <p>
                Quase sempre chegam duas ondulações ao mesmo tempo, de direções diferentes. A gente compara a
                <strong> energia</strong> de cada uma — uma conta que mistura tamanho e período — e a mais forte vira a
                protagonista. É ela que define tamanho, período e direção nas próximas perguntas.
              </p>
              <p>
                Se a segunda ondulação também for forte e organizada, ela soma e o mar fica um pouco maior. Se for só
                aquele mar picado de vento, a gente ignora: ele não melhora a onda.
              </p>
              <SwellsGraphic />
            </Step>
            <Step n={2} title="Qual o tamanho?">
              <p>
                O tamanho é o ponto de partida. Muito pequena: <strong>Flat</strong>. Pequena: <strong>Marola</strong>.
                Média: <strong>Bom</strong>. Maior do que a praia segura: <strong>Storm</strong>. O que é pequeno ou grande
                muda de praia pra praia. Daqui pra frente, as outras perguntas sobem ou
                descem esse veredito um degrau de cada vez.
              </p>
              <SizeGraphic />
            </Step>
            <Step n={3} title="Ela vem organizada?">
              <p>
                Aqui entra o <strong>período</strong>, o tempo entre uma onda e outra. Período longo significa ondulação
                que viajou de longe, chega em linhas bonitas e com força. Período curto é mar picado, formado pelo vento ali perto.
              </p>
              <p>
                Uma onda pequena com período longo <strong>sobe para Bom</strong> — é o mar perfeito pro longboard. Uma onda
                de bom tamanho, mas picada, <strong>cai para Marola</strong>.
              </p>
              <PeriodGraphic />
            </Step>
            <Step n={4} title="Como tá o vento?">
              <p>
                Cada praia está virada pra um lado, então o mesmo vento ajuda numa e atrapalha na outra. Vento{" "}
                <strong>terral</strong> (soprando da terra pro mar, naquela praia) segura a parede da onda e deixa o mar liso:
                sobe um degrau, até Bom, mesmo com o mar de período curto. Vento <strong>maral</strong> (soprando do mar pra
                praia) bagunça tudo: desce um degrau, ou dois se estiver forte. Vento <strong> lateral</strong> não mexe no
                veredito.
              </p>
              <p>
                Um detalhe pensado pro longboard: maral fraquinho tira um degrau, mas nunca deixa abaixo de Marola.
              </p>
              <WindGraphic />
            </Step>
            <Step n={5} title="Essa praia gosta dessa ondulação?">
              <p>
                Cada praia tem um <strong>perfil</strong>. Ele diz de quais direções a ondulação entra bem ali, qual período
                mínimo ela precisa pra funcionar e de quais direções ela não chega. Ondulação da direção certa, com
                período suficiente, sobe um degrau. Da direção errada, desce um.
              </p>
              <CompassGraphic />
            </Step>
            <Step n={6} title="E a maré?" last>
              <p>
                Cada praia também tem sua <strong>maré ideal</strong> e sua <strong>maré ruim</strong>. Uma bancada de pedra
                pode precisar de pouca água pra onda quebrar; um banco de areia pode ficar mole na maré cheia. Maré ideal
                sobe um degrau; maré ruim desce um.
              </p>
              <TidePhasesGraphic />
            </Step>
          </div>

          <h3 className="hiw-h3">Duas regras de bom senso</h3>
          <ul className="hiw-list">
            <li><strong>Nenhum ajuste cria Storm.</strong> Vento bom, praia certa e maré ideal podem levar no máximo até Bom. Storm só aparece quando o mar está realmente grande.</li>
            <li><strong>Mar picado não ganha bônus.</strong> Se a ondulação que manda é picada, a direção certa e a maré ideal não salvam o veredito. Elas só podem piorar.</li>
          </ul>

          <h3 className="hiw-h3">Na prática: um dia no Paiva</h3>
          <p>
            Mesma ondulação o dia todo: de sudeste, pequena, com período longo. De manhã, vento fraco terral e meia maré.
            À tarde, o vento vira pra maral forte e a maré enche. Veja o veredito andar na escada a cada pergunta:
          </p>
          <div style={{ marginTop: 12 }}>
            <WalkthroughGraphic />
          </div>
          <p className="muted" style={{ marginTop: 10 }}>
            De manhã, depois que o período leva a onda pra Bom, vento, praia e maré só confirmam: Bom é o teto dos
            ajustes. À tarde, o maral forte derruba dois degraus, a direção certa devolve um e a maré cheia, que o
            Paiva não gosta, tira de novo. Mesma praia e mesma ondulação, vereditos opostos.
          </p>

          <Curious>
            <p><strong>Energia da ondulação:</strong> altura² × período × 100, em kJ. A que tiver mais energia é a dominante.</p>
            <p><strong>Segunda ondulação:</strong> é ignorada se o período for menor que 6s (mar picado) ou se a dominante tiver pelo menos o dobro de energia. Caso contrário, as alturas são combinadas numa média ponderada pela energia — e só contam se aumentarem a altura.</p>
            <p><strong>Tamanho:</strong> cada praia tem os seus limites. Dois exemplos:</p>
            <table>
              <thead><tr><th>Ponto de partida</th><th>Madeiro (RN)</th><th>Itacoatiara (RJ)</th></tr></thead>
              <tbody>
                {SIZE_ROWS.map(([cond, label, ...cells]) => (
                  <tr key={cond}><td><CondDot cond={cond} /> {label}</td>{cells.map((c, i) => <td key={i}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
            <p><strong>Período:</strong> 8s ou mais transforma Marola em Bom. Abaixo de 6s, Bom vira Marola.</p>
            <p><strong>Vento:</strong> cada praia tem a sua direção de terral. Terral é o vento a menos de 45° dela; maral, a mais de 135°; lateral entre os dois. O terral sobe o degrau mesmo com período curto.</p>
            <table>
              <thead><tr><th>Vento</th><th>Efeito</th></tr></thead>
              <tbody>
                <tr><td>Maral até 18 km/h</td><td>−1 degrau, mínimo Marola</td></tr>
                <tr><td>Maral de 18 a 25 km/h</td><td>−1 degrau</td></tr>
                <tr><td>Maral acima de 25 km/h</td><td>−2 degraus</td></tr>
                <tr><td>Terral abaixo de 30 km/h</td><td>+1 degrau, máximo Bom</td></tr>
                <tr><td>Lateral</td><td>sem efeito</td></tr>
              </tbody>
            </table>
            <p><strong>Maré:</strong> o nível de cada hora é comparado com a menor e a maior maré do dia. No quarto de baixo é "seca", no quarto de cima é "cheia", no meio é "meia".</p>
          </Curious>
        </Section>

        {/* ── 4. Veredito do dia ─────────────────────────────── */}
        <Section id="dia" n={4} title="Como chegamos no veredito do dia" breakBefore={false}>
          <p>
            O veredito que aparece na lista de praias, no topo da página de cada praia e na aba Semana é o
            <strong> veredito do dia</strong>. Ele nasce dos vereditos de cada hora, mas com dois cuidados:
          </p>
          <ul className="hiw-list" style={{ marginTop: 10 }}>
            <li><strong>Só contam as horas com luz</strong>, do nascer ao pôr do sol. Onda boa às 2 da manhã não ajuda ninguém.</li>
            <li><strong>Precisa de uma janela seguida.</strong> Pra um dia ser Bom, ele precisa de pelo menos duas horas seguidas boas. Uma hora boa solta, no meio de horas fracas, não justifica a viagem: o dia fica Marola.</li>
          </ul>
          <p style={{ marginTop: 12 }}>
            Com o Storm a régua é mais alta: o mar precisa ficar grande por pelo menos três horas seguidas pro dia
            inteiro ganhar o aviso. Se for só um pico curto, o dia fica como Bom. E se a melhor hora do dia foi Marola ou
            Flat, o dia fica com esse veredito.
          </p>
          <h3 className="hiw-h3">E um dia melhor que outro?</h3>
          <p>
            Na aba <strong>Semana</strong> você vê o veredito de cada um dos próximos dias lado a lado, calculado do mesmo
            jeito. Pra desempatar dois dias Bom, toque em cada um e compare a faixa verde no gráfico de maré: quanto mais
            larga, mais horas de mar bom.
          </p>
          <Curious>
            <p>A janela é a maior sequência de horas seguidas com Bom ou Storm, entre o nascer e o pôr do sol. Janela de 2h ou mais: o dia leva o melhor veredito da janela. Storm exige janela de 3h ou mais; com 2h, o dia fica Bom. Sem janela de 2h: o dia fica Marola, mesmo que tenha alguma hora Bom solta.</p>
          </Curious>
        </Section>

        {/* ── 5. Melhores horas ──────────────────────────────── */}
        <Section id="melhores-horas" n={5} title="Como marcamos as melhores horas" breakBefore={false}>
          <p>
            No gráfico de maré, uma <strong>faixa verde</strong> marca as melhores horas pra entrar na água. Entre as horas
            com luz, ela destaca as que têm a melhor condição daquele dia, nesta ordem de preferência:
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "12px 0" }}>
            {["bom", "marola", "storm", "flat"].map((c, i) => (
              <span key={c} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <Badge variant={c}>{CONDITIONS[c].label}</Badge>
                {i < 3 && <span className="muted">›</span>}
              </span>
            ))}
          </div>
          <p>
            A faixa é sempre relativa ao próprio dia: num dia Marola, ela mostra as horas de Marola. Storm fica atrás de
            Marola de propósito, porque a melhor hora pra surfar não é a de mar mais pesado. Se o dia inteiro for Flat,
            não aparece faixa nenhuma.
          </p>
        </Section>

        {/* ── 6. Tela ────────────────────────────────────────── */}
        <Section id="tela" n={6} title="Entendendo a tela, item por item">
          <p>
            Na página de cada praia, o veredito do dia fica no topo. Logo abaixo, "Condições às [hora]" mostra os detalhes
            da hora escolhida no gráfico de maré. Os dados abaixo são só um exemplo — mexa no controle do gráfico pra ver
            a linha andar.
          </p>

          <div className="hiw-card" style={{ marginTop: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <span className="hiw-dot" style={{ width: 14, height: 14, background: CONDITIONS.bom.color }} />
              <span className="text-token-title-sm">Bom</span>
            </div>
            <div className="text-token-headline" style={{ marginBottom: 12 }}>Condições às 8am</div>
            <div className="grid grid-cols-2 gap-[var(--spacing-sm)] mb-[var(--spacing-md)]">
              <InfoBlock label="Altura maré" value="2.1m" icon={<ArrowUp size={20} />} />
              <InfoBlock label="Vento" value="12 km/h" icon={<span className="flex items-center gap-1"><Wind size={18} /><span className="text-token-subtitle-bold">O</span></span>} />
              <InfoBlock label="Período" value="9s" icon={<Timer size={20} />} />
              <InfoBlock label="Clima" value="27°C" icon={<Sun size={20} />} />
            </div>
            <SwellPowerBar value={3} label="1240 Kj" />
            <div className="bg-[var(--surface-primary)] border border-[var(--border-primary)] rounded-[var(--radius-minimal)] p-[var(--spacing-md)] mt-4">
              <span className="text-subtitle font-token-regular text-[var(--text-secondary)] block mb-3">Maré</span>
              <TideChart tides={EXAMPLE_TIDES} currentHour={scrub} bestRanges={EXAMPLE_BEST} />
              <div className="mt-1"><TimeSlider value={scrub} onChange={setScrub} /></div>
            </div>
          </div>

          <h3 className="hiw-h3">Os quatro blocos</h3>
          <div className="hiw-stack" style={{ display: "grid", gap: 16 }}>
            <IconRow icon={<><ArrowUp size={16} /><ArrowDown size={16} /></>} title="Altura maré">
              <p>
                O nível da água naquela hora, em metros. A seta mostra se a maré está <strong>enchendo</strong> (↑) ou
                <strong> secando</strong> (↓). O número é medido a partir do zero da tábua de marés do porto mais
                próximo, não é a profundidade da praia. Por isso, o que importa é comparar com as outras horas do dia.
                Fora do Brasil, o zero é o nível médio do mar, então a maré pode aparecer negativa.
              </p>
            </IconRow>
            <IconRow icon={<><Wind size={16} /><span>NE</span></>} title="Vento">
              <p>
                Velocidade em km/h e a sigla de <strong>onde o vento vem</strong>: N (norte), NE (nordeste), E (leste),
                SE (sudeste), S (sul), SO (sudoeste), O (oeste), NO (noroeste). "NE" quer dizer vento soprando
                <em> do</em> nordeste. Se ele é terral ou maral depende de para onde a praia está virada. O veredito já
                faz essa conta por você.
              </p>
            </IconRow>
            <IconRow icon={<Timer size={20} />} title="Período">
              <p>
                Quantos segundos passam entre uma onda e a próxima da ondulação principal. Regra de bolso: até uns 6
                segundos é mar picado; de 8 pra cima, ondulação organizada; de 10 pra cima, ondulação de longe, com
                bastante força.
              </p>
            </IconRow>
            <IconRow icon={<Sun size={20} />} title="Clima">
              <p>Temperatura do ar e um ícone do tempo naquela hora. <strong>O clima não entra no veredito</strong> — é só pra você se programar.</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8, marginTop: 8 }}>
                {[
                  [<Sun size={18} key="a" />, <Moon size={18} key="b" />, "Céu limpo ou poucas nuvens"],
                  [<Cloud size={18} key="a" />, <CloudMoon size={18} key="b" />, "Nublado ou neblina"],
                  [<CloudRain size={18} key="a" />, <CloudMoonRain size={18} key="b" />, "Chuva ou chuvisco"],
                  [<CloudLightning size={18} key="a" />, null, "Trovoada"],
                ].map(([day, night, label]) => (
                  <div key={label} className="hiw-soft" style={{ display: "flex", alignItems: "center", gap: 8, padding: 10 }}>
                    <span style={{ display: "flex", gap: 4 }}>{day}{night}</span>
                    <span style={{ fontSize: 13 }}>{label}</span>
                  </div>
                ))}
              </div>
              <p className="muted" style={{ fontSize: 13 }}>Durante a noite, o sol vira lua.</p>
            </IconRow>
          </div>

          <h3 className="hiw-h3">Força do swell</h3>
          <p>
            A energia da ondulação que manda naquela hora, em kJ. Quanto mais tracinhos preenchidos, mais força a
            ondulação traz. É uma informação extra: o veredito usa tamanho, período, vento, praia e maré, não os tracinhos.
          </p>
          <div className="hiw-stack" style={{ marginTop: 12 }}>
            {[1, 2, 3, 4, 5].map(v => (
              <div key={v} style={{ display: "grid", gridTemplateColumns: "90px 1fr", gap: 12, alignItems: "center" }}>
                <span style={{ fontWeight: 700, fontSize: 14 }}>{SW_LABELS[v - 1]}</span>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(s => (
                    <div key={s} className="h-2 flex-1 rounded-full" style={{
                      background: s <= v
                        ? { 1: "var(--surface-flat-solid)", 2: "var(--surface-marola-solid)", 3: "var(--surface-bom-solid)", 4: "var(--surface-bom-solid)", 5: "var(--surface-storm-solid)" }[v]
                        : "var(--surface-terciary)",
                    }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Curious>
            <p>Fraco: abaixo de 500 kJ · Médio: 500 a 999 · Bom: 1.000 a 1.999 · Forte: 2.000 a 2.999 · Muito forte: 3.000 ou mais. A energia é altura² × período × 100: dobrar a altura quadruplica a energia, e o período longo multiplica tudo.</p>
          </Curious>

          <h3 className="hiw-h3">Gráfico de maré</h3>
          <div className="hiw-stack" style={{ display: "grid", gap: 12 }}>
            <IconRow icon={<svg width="28" height="16" viewBox="0 0 28 16"><path d="M1 12 C 7 2, 11 2, 14 8 S 21 14, 27 4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>} title="A curva">
              <p>Como a maré sobe e desce ao longo do dia, da meia-noite à meia-noite.</p>
            </IconRow>
            <IconRow icon={<span className="hiw-dot" style={{ background: "var(--text-secondary)" }} />} title="Pontos com horário">
              <p>Os horários de <strong>preamar</strong> (maré cheia, horário em cima do ponto) e de <strong>baixa-mar</strong> (maré seca, horário embaixo do ponto). Normalmente são duas de cada por dia.</p>
            </IconRow>
            <IconRow icon={<svg width="4" height="24" viewBox="0 0 4 24"><line x1="2" y1="0" x2="2" y2="24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" /></svg>} title="Linha tracejada">
              <p>A hora que você está olhando. Os blocos de cima mostram as condições dessa hora.</p>
            </IconRow>
            <IconRow icon={<span style={{ width: 24, height: 24, borderRadius: 4, background: "var(--surface-bom-gradient)", border: "1px solid var(--text-bom)" }} />} title="Faixa verde">
              <p>As melhores horas do dia (veja a seção 5).</p>
            </IconRow>
            <IconRow icon={<svg width="28" height="16" viewBox="0 0 28 16"><line x1="1" y1="8" x2="27" y2="8" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="8" r="5" fill="currentColor" /></svg>} title="Controle de hora">
              <p>Arraste pra escolher a hora, de 1 em 1 hora. Os horários do gráfico usam o formato am/pm (8am = 8h, 3pm = 15h).</p>
            </IconRow>
          </div>

        </Section>

        {/* ── 7. Praias ──────────────────────────────────────── */}
        <Section id="praias" n={7} title="Cada praia tem sua personalidade">
          <p>
            A mesma ondulação pode fazer uma praia funcionar perfeitamente e deixar a vizinha flat. Isso depende de pra
            onde a praia está virada, do fundo (areia, pedra, bancada), de ilhas, pontas e falésias que bloqueiam algumas
            direções, e da maré.
          </p>
          <p>
            Por isso, antes de colocar uma praia no Ondina, a gente pesquisa o que os surfistas indicam como as
            melhores condições dela: guias de surf (como surf-forecast, Waves e Surfguru), relatos de quem surfa lá e a
            geografia do lugar. Disso sai o perfil da praia:
          </p>
          <ul className="hiw-list" style={{ marginTop: 10 }}>
            <li>de quais <strong>direções</strong> a ondulação entra bem;</li>
            <li>qual <strong>período mínimo</strong> ela precisa pra funcionar;</li>
            <li>de quais direções a ondulação <strong>não chega</strong>;</li>
            <li>qual <strong>maré</strong> é a ideal e qual atrapalha.</li>
          </ul>

          <h3 className="hiw-h3">Dois exemplos</h3>
          <div className="hiw-stack">
            <div className="hiw-card">
              <div style={{ fontWeight: 700, fontSize: 15 }}>Madeiro (RN)</div>
              <p className="muted">
                Fica dentro de uma baía aberta pro norte. Ondulação de norte e nordeste entra direto e acende a bancada
                de pedra lá fora, com direitas longas. Mas a bancada só funciona com ondulação de longe, de período
                longo. Ondulação de sul e sudeste fica escondida atrás das falésias e não chega. Prefere maré seca ou
                meia: na cheia, a água cobre a bancada e amortece a onda.
              </p>
            </div>
            <div className="hiw-card">
              <div style={{ fontWeight: 700, fontSize: 15 }}>Paiva (PE)</div>
              <p className="muted">
                Virada pro leste, de frente pro Atlântico. Recebe bem a ondulação típica de sudeste e leste. Fundo de
                areia, que funciona até com período mais curto. Ondulação de norte chega torta. Melhor na maré seca ou
                meia; na cheia, o banco de areia fica coberto demais.
              </p>
            </div>
          </div>
          <p style={{ marginTop: 12 }}>
            Os perfis seguem sendo ajustados com observações reais de quem surfa em cada praia. A meta é que o Ondina
            concorde com os locais em pelo menos 8 de cada 10 dias.
          </p>
        </Section>

        {/* ── 8. Limites ─────────────────────────────────────── */}
        <Section id="limites" n={8} title="O que o Ondina não vê" breakBefore={false}>
          <ul className="hiw-list">
            <li><strong>É previsão, não câmera.</strong> Os dados vêm de modelos que olham o mar aberto, um pouco antes da arrebentação. O que chega na areia pode variar.</li>
            <li><strong>O fundo muda.</strong> Bancos de areia se mexem com as estações e as ressacas. O perfil da praia descreve o comportamento típico.</li>
            <li><strong>Fora do Brasil, a maré é prevista por modelo</strong>, não vem de uma tábua oficial. Serve bem pra ver o desenho do dia, mas os horários podem variar um pouco.</li>
            <li><strong>Ondas gigantes de lugares muito específicos</strong>, como a Nazaré, em Portugal, crescem por causa do fundo do mar ali perto, algo que o modelo não enxerga. Lá, Storm quer dizer "tem energia chegando", não "dá pra surfar".</li>
            <li><strong>Não medimos</strong> crowd, correnteza, qualidade da água nem segurança. Na dúvida, pergunte pros locais e pros salva-vidas.</li>
          </ul>
        </Section>

        {/* ── 9. FAQ ─────────────────────────────────────────── */}
        <Section id="faq" n={9} title="Perguntas frequentes">
          <dl>
            <dt>Tá dando Bom com onda de meio metro. Tá certo isso?</dt>
            <dd>Provavelmente sim. O Ondina é calibrado pro longboard: meio metro bem organizado, com período longo e vento a favor, é uma boa sessão de longboard.</dd>
            <dt>Teve uma hora Bom, mas o dia ficou Marola. Por quê?</dt>
            <dd>Porque o dia só é Bom se tiver pelo menos duas horas boas seguidas, com luz do sol. Uma hora boa solta é fácil de perder.</dd>
            <dt>Storm é melhor que Bom?</dt>
            <dd>Não. Storm é um aviso de mar grande e forte. Pra maioria das pessoas, Bom é o melhor veredito possível.</dd>
            <dt>Chuva piora o veredito?</dt>
            <dd>Não. O clima aparece só pra você se programar. Mas trovoada é motivo pra sair da água, seja qual for o veredito.</dd>
            <dt>A previsão mudou desde hoje de manhã.</dt>
            <dd>Os modelos são atualizados várias vezes por dia, e o Ondina acompanha. Quanto mais perto o dia, mais certeira a previsão.</dd>
            <dt>Por que a altura da maré aparece negativa?</dt>
            <dd>Nas praias fora do Brasil, a maré é medida a partir do nível médio do mar: abaixo dele, o número fica negativo. O que importa é o desenho do dia — quando enche e quando seca.</dd>
            <dt>Meu pico favorito não concorda com o Ondina.</dt>
            <dd>Pode acontecer, principalmente nas praias mais novas no app. Os perfis são ajustados com o tempo, a partir do que os surfistas de cada lugar observam.</dd>
          </dl>
        </Section>

        {/* ── 10. Glossário ──────────────────────────────────── */}
        <Section id="glossario" n={10} title="Glossário" breakBefore={false}>
          <p className="muted">Só as palavras que aparecem no app ou neste guia.</p>

          <h3 className="hiw-h3">No app</h3>
          <dl>
            {[
              ["Flat", "Mar sem onda surfável. \"Não vale a pena.\""],
              ["Marola", "Onda pequena, fraca ou bagunçada. Dá pra brincar, sem grandes expectativas. \"Vai depender.\""],
              ["Bom", "Onda com tamanho e organização pra uma boa sessão. \"Vai surfar!\""],
              ["Storm", "Mar grande e forte, que pode ser perigoso. É um aviso, não um elogio. \"Cuidado.\""],
              ["Swell", "A ondulação: o conjunto de ondas formado por ventos e tempestades longe da praia, que viaja até a costa. Aparece em \"Força do swell\"."],
              ["Kj (quilojoule)", "A unidade da energia do swell. Quanto maior o número, mais força a ondulação traz."],
              ["Período", "Tempo, em segundos, entre uma onda e a próxima. Quanto maior, mais organizada e forte a ondulação."],
              ["Altura maré", "O nível da água naquela hora, medido a partir do zero da tábua de marés. Não é a altura da onda."],
              ["Vento (N, NE, E, SE, S, SO, O, NO)", "A velocidade do vento e a direção de onde ele vem: norte, nordeste, leste, sudeste, sul, sudoeste, oeste e noroeste."],
            ].map(([term, def]) => (
              <div key={term} style={{ breakInside: "avoid" }}>
                <dt>{term}</dt>
                <dd className="muted">{def}</dd>
              </div>
            ))}
          </dl>

          <h3 className="hiw-h3">Neste guia</h3>
          <dl>
            {[
              ["Veredito", "A resposta do Ondina pra \"vale a pena ir surfar?\": Flat, Marola, Bom ou Storm."],
              ["Degrau", "Um nível na escada do veredito (Flat › Marola › Bom › Storm). Os ajustes sobem ou descem um degrau de cada vez."],
              ["Ondulação", "O mesmo que swell. Podem chegar duas ao mesmo tempo, de direções diferentes."],
              ["Energia", "Medida da força da ondulação, que combina tamanho e período. Decide qual ondulação manda."],
              ["Mar picado", "Ondas de período curto, formadas pelo vento perto da praia. Chegam bagunçadas e sem força."],
              ["Terral", "Vento soprando contra a ondulação. Deixa o mar liso e a onda em pé."],
              ["Maral", "Vento soprando junto com a ondulação. Bagunça e derruba a onda."],
              ["Vento lateral", "Vento soprando de lado em relação à ondulação. Não mexe no veredito."],
              ["Preamar", "O ponto mais alto da maré no dia."],
              ["Baixa-mar", "O ponto mais baixo da maré no dia."],
              ["Maré enchendo / secando", "Maré subindo em direção à preamar, ou descendo em direção à baixa-mar."],
              ["Maré seca, meia e cheia", "Em que parte do sobe e desce do dia a maré está: perto da mais baixa, no meio do caminho ou perto da mais alta."],
              ["Perfil da praia", "O que cada praia gosta: direções de ondulação, período mínimo, maré ideal e maré ruim."],
              ["Janela", "Horas seguidas de mar bom, com luz do sol. O dia só é Bom com uma janela de pelo menos duas horas."],
              ["Bancada", "Fundo de pedra ou coral onde a onda quebra. Costuma depender muito da maré."],
              ["Banco de areia", "Fundo de areia que faz a onda quebrar. Muda de lugar com o tempo."],
              ["Arrebentação", "A faixa onde as ondas quebram."],
              ["Longboard", "Prancha longa, a partir de uns 2,7 m, que pega ondas pequenas com facilidade. O Ondina é calibrado pra ela."],
              ["Pranchinha", "Prancha curta, que pede ondas com mais tamanho e força."],
            ].map(([term, def]) => (
              <div key={term} style={{ breakInside: "avoid" }}>
                <dt>{term}</dt>
                <dd className="muted">{def}</dd>
              </div>
            ))}
          </dl>
        </Section>

      </div>
    </div>
  );
}
