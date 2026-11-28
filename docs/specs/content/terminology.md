# Terminologia

## Condições do mar

Labels e descrições imutáveis — não variar por contexto:

| Condição | Label na UI | Descrição na legenda |
|---|---|---|
| `storm` | Storm | Cuidado |
| `bom` | Bom | Vai surfar! |
| `marola` | Marola | Vai depender |
| `flat` | Flat | Não vale a pena |

**No meio de um texto**, o veredito vai em **negrito** (mesma cor do texto ao redor): "…quando o dia seguinte estiver **Bom**." Sem cor e sem badge no meio da frase. Não se aplica a botões, títulos, toasts e assunto de e-mail (já são negrito ou não aceitam formatação).

## Labels de seção e dados

| Elemento | Label fixo |
|---|---|
| InfoBlock 1 | `"Altura total"` |
| InfoBlock 2 | `"Vento"` |
| InfoBlock 3 | `"Período"` |
| SwellPowerBar | `"Força do swell"` |
| Seção de maré | `"Maré"` |
| Melhor horário | `"Melhor hora"` |
| Cabeçalho de dado horário | `"Condições às [hora]"` |
| Tab 1 (BeachPage) | `"Dia"` |
| Tab 2 (BeachPage) | `"Semana"` |

Não usar variações como "Gráfico de Maré", "Tábua de Maré", "Dados de Vento", etc.

## Níveis de energia do swell

Em ordem crescente (usados no SwellPowerBar):

1. Fraco
2. Médio
3. Bom
4. Forte
5. Muito forte

## Favoritas e recentes

Dois conceitos, um nome cada. Não usar "salvar", "guardar", "Suas praias" nem "Favoritos" para falar de praias.

Na home, cada conceito é uma **galeria** com nome fixo, nesta ordem: `"Favoritas"`, `"Vistas recentemente"`, `"Todas as praias"`.

| Conceito | Termo na UI | O que é |
|---|---|---|
| Ação | `"Favoritar praia"` (♥) | Único lugar para favoritar: o botão da página da praia. Sem conta, leva ao login. |
| Estado | `"Praia favoritada"` | O botão depois de favoritar. |
| Lista | `"Favoritas"` | As praias favoritadas (galeria da home e item "Favoritas" do menu). |
| Lembrança automática | `"Vistas recentemente"` | Últimas praias abertas, guardadas no navegador. A pessoa não faz nada. Não repete as favoritas. |
| Galeria vazia (visitante) | `"As praias que você favoritar aparecem aqui."` + `"Entrar ou cadastrar"` | Favoritas sem nenhuma praia. |
| Galeria vazia (logado) | `"Abre uma praia e toca em ♥ Favoritar pra ela aparecer aqui."` | Favoritas sem nenhuma praia. |
| Apoio na 2ª abertura | `"Abriu {Praia} de novo? Favorita pra ela aparecer em Favoritas, na home."` | Texto embaixo do botão, sem CTA próprio. |
| Convite ao login | `"Pra favoritar, entra ou cria sua conta. É grátis."` | Mesmo texto em todos os convites de favoritar. |

Modelo mental: o app lembra o que você viu (Vistas recentemente) e você escolhe o que fica (Favoritas).

## Itens do menu

Nome da página, sem verbo nem possessivo: `"Favoritas"`, `"Alertas"`, `"Perfil"`. Não usar "Ver favoritas", "Meus alertas", "Meu perfil" etc. Dentro das telas, o app fala com a pessoa: "Seu perfil tá 40% completo", "Complete seu perfil". Favoritas e Alertas aparecem para todo mundo; sem login, abrem o aviso "Pra ver suas favoritas / seus alertas, entra ou cria sua conta. É grátis." e levam à página depois de entrar.

