# Especificação Completa do Projeto — Transparênc.IA

> Documento gerado a partir da extração completa dos arquivos do Figma:
> - **FigJam (Arquitetura da Informação & Benchmarking):** `W6o3gmlsSsaV75embF0xoj`
> - **Figma Design (Identidade Visual, Wireframes, Lo-fi, High-fi e Componentes):** `A1kwOeq4xRkmF5nuSO9mfj`

---

## 1. Visão Geral do Produto

- **Nome:** **Transparênc.IA**
- **Proposta de valor:** Portal de transparência sobre modelos de Inteligência Artificial — *"Informação clara sobre IA. Por um futuro mais transparente."*
- **Objetivo:** Permitir que cidadãos, gestores, pesquisadores e desenvolvedores descubram, analisem e comparem modelos de IA sob múltiplas dimensões (impacto ambiental, social, governança, dados, desempenho, privacidade, ODS), além de consultar dados globais do ecossistema de IA e fontes científicas verificadas.
- **Diretrizes extraídas do Benchmarking (FigJam `0:1`):**
  - **Aproximar (referências positivas):** `portaldatransparencia.gov.br` — identidade visual consistente, dados bem explícitos, gráficos didáticos e de fácil entendimento, separação eficiente de seções.
  - **Meio termo:** `ia.tcu.gov.br`, `oecd.org`, Stanford CRFM (`Foundation Model Transparency Index` — `crfm.stanford.edu`). Evitar bagagem teórica forte com UX/UI pobre, excesso de foco jornalístico ou arquitetura da informação fraca.
  - **Regra explícita de UX (Wireframes `68:6` e comentário `2018479766`):** **NÃO colocar barra de pesquisa na Navbar / Header.** A busca fica dentro das páginas de catálogo (`/modelos` e `/fontes`).

---

## 2. Arquitetura da Informação e Fluxos (FigJam `5:2`)

### 2.1. Mapa de Navegação (Rotas / Telas)

| # | Tela | Rota sugerida | Status no Figma |
|---|---|---|---|
| 1 | **Home** | `/` | High-fi validado 1440px (`103:7397`) + 1280px (`100:4978`) |
| 2 | **Sobre a iniciativa** | `/sobre` (`/#sobre`) | High-fi validado 1440px (`223:245`) + 1280px (`100:5377`) |
| 3 | **Modelos (Catálogo)** | `/modelos` (`/#modelos`) | High-fi 1280px (`100:5607` agrupado e `100:6825` lista) |
| 4 | **Modelo aberto (Detalhe)** | `/modelos/:id` | Definido na IA (`33:1174`) e Wireframes (`62:7`) |
| 5 | **Comparar modelos** | `/comparar` (`/#comparar`) | High-fi 1280px (`100:6566`) + fluxo IA (`56:816`) |
| 6 | **Fontes de pesquisa** | `/fontes` (`/#fontes`) | High-fi 1280px (`100:6326` e `100:7165`) |
| 7 | **Dados globais** | `/dados` (`/#dados`) | High-fi validado 1440px (`243:1139`) + 1280px (`100:5927`) |

### 2.2. As 9 "Grandes Áreas" (Big Areas)

Presentes na Home (atalho com pré-filtro para Modelos), no detalhe de cada Modelo, na Comparação de Modelos e em Dados Globais:

1. **Impacto ambiental e sustentabilidade** *(submétricas: Consumo hídrico, Consumo de energia, Emissão de poluentes)*
2. **Impacto social e humano**
3. **Dados e propriedade intelectual**
4. **Recursos e infraestrutura**
5. **Desenvolvimento e funcionamento**
6. **Privacidade, segurança e governança**
7. **Resultados e desempenho**
8. **Acesso, distribuição e benefícios**
9. **ODS que a IA se alinha** *(subcategorias: Sociais, Tecnológicos, Ambientais, Políticos)*

> **Regra de fluxo (IA `31:849` → `31:1047`):** Clicar em uma Grande Área na Home abre a tela de **Modelos** já com o filtro daquela Grande Área declarada aplicado.

### 2.3. Fluxo do Catálogo de Modelos (`/modelos`)
- **Busca:** campo "Pesquisar por assunto" (dentro da página, fora do Header).
- **Filtros (IA `44:909` + High-fi `100:5607`):**
  - Na UI High-fi: `Setor`, `Transparência`, Ordenação (`Mais recentes`).
  - Na IA completa: Área de aplicação, Fornecedor, Tamanho (parâmetros), Tipo de modelo, País, Idioma, Licença, Documentação, Transparência, Data de lançamento.
- **Card de Modelo (`44:922`):**
  - Imagem/ícone
  - Nome do modelo
  - Data de lançamento (ex.: `Lançado em 12/12/2022`)
  - Chip de setor/área (ex.: `Saúde`)
  - Badge de status de transparência (ex.: `Muito transparente`)
  - País de origem (previsto na IA)
  - Ação `→` para abrir o detalhe do modelo
- **Agrupamento & Paginação:** Seções `Recentes` e `Antigos` (ou lista contínua) + paginação numérica (`‹ 1 2 3 ›`).

### 2.4. Fluxo de Detalhe do Modelo (`/modelos/:id` — "Modelo aberto")
Estruturado em 5 blocos principais (IA `33:1174`):
1. **Descrição geral:** Descrição, Processo de funcionamento, Usuários anuais.
2. **Quem é o dono da IA:** Criação, Fundadores, Atividades atuais.
3. **Medidas que a empresa está tomando:** Redução de pegada ecológica, Consumo hídrico.
4. **Seletor temporal ("Ver estatística por data"):** Permite alternar as estatísticas exibidas para um período específico do tempo.
5. **Grandes áreas (9 dimensões):** Expansíveis com métricas declaradas ou "Não declarado".
6. **Ações contextuais:**
   - **Comparar modelo:** leva para `/comparar` já com o modelo pré-selecionado.
   - **Ver fontes:** redireciona para ambiente externo / referências verificadas.

### 2.5. Fluxo de Comparação de Modelos (`/comparar`)
- **Seleção:** 2 seletores lado a lado (`Modelo 1` vs `Modelo 2`).
- **Card de Diagnóstico / Veredito geral:** Resumo comparativo automático (ex.: *"Modelo 1 é mais sustentável · Modelo 2 gasta menos recursos"* / *"Modelo y mais transparente"*).
- **Comparação de transparência:** Barra/indicador de métricas declaradas (ex.: `5/12 métricas declaradas` vs `1/12 métricas declaradas`).
- **Comparação de dados por Grande Área (Acordeões expansíveis):**
  - Ex.: `Impacto ambiental e sustentabilidade social`, `Governança e responsabilidade`, `Privacidade e proteção de dados`, `Segurança e robustez`, `Equidade e inclusão`, `Eficiência energética` (e demais Grandes Áreas).
  - Dentro de cada acordeão aberto:
    - Veredito da área (ex.: *"Modelo 1 é superior em 8 de 9 critérios"*)
    - Tabela comparativa com colunas: `Critério` | `Modelo 1` | `Modelo 2` | `Resultado` (ex.: `Gasto hídrico: 1m litros vs Não declarado → Mais transparente`; `Gasto com hardware: R$ 4m vs R$ 1m → Menos gastos`).

### 2.6. Fluxo de Dados Globais (`/dados`)
Exibe os dados das Grandes Áreas em contexto global (High-fi validado `243:1139` + `100:5927`):
1. **Introdução + 3 KPIs (Componente `Grande número`):**
   - Custo de operação e manutenção
   - Custo de hardware e infraestrutura
   - Custo de treinamento
2. **Investimento (`Gráfico de seta` / evolução temporal 2022–2026)**
3. **Comparativos ambientais (`3x Gráfico pizza`):**
   - Liberação de carbono no planeta (`Modelos de IA` vs `Humano` vs `Veículos terrestres` vs `Veículos aéreos`)
   - Consumo de energia (mesmas categorias)
   - Consumo de água (mesmas categorias)
4. **Consumo hídrico dos maiores modelos (`Gráfico de barra`)**
5. **Mapa de calor / Mapeamento de Data Centers:** Mapa mundial interativo com escala de concentração (`Alta`, `Média`, `Baixa concentração`) e seletor `Data centers`.
6. **Investimentos globais (em reais):** Comparativo setorial em cards/barras (`I.A.`, `Educação`, `Const. Civil`, `Servidores públ.`, `Automóveis`, `Crypto`).

### 2.7. Fluxo de Fontes de Pesquisa (`/fontes`)
- Busca ("Pesquisar por assunto") + filtros (`Tema`, `Tipo`, ordenação `Mais recentes`).
- Agrupamento por `Recentes` e `Artigos` (artigos científicos e relatórios com fundamento).
- Cards com título, data de publicação (`Publicado em: DD/MM/AAAA`) e ícone de link externo `↗` (abre em ambiente externo).
- Paginação (`‹ 1 2 3 ›`).

### 2.8. Fluxo de Sobre a Iniciativa (`/sobre`)
1. **Manifesto / Sobre a iniciativa:** Apresentação completa da plataforma Transparênc.IA.
2. **Valores (Cards `Valores`):** Transparência, Responsabilidade, Privacidade, Equidade, Segurança, Colaboração.
3. **História:** Linha do tempo / origem do projeto.
4. **Impacto (6 KPIs `Grande número`):**
   - Modelos analisados
   - Fontes verificadas
   - Dados publicados
   - Pessoas alcançadas
   - Parceiros ativos
   - Países mapeados
5. **Parceiros:** Grade de logos de instituições parceiras.

### 2.9. Estrutura da Home (`/`)
1. **Header fixo (`1440×67px`):** Logo `Transparênc.IA` + Links (`Home`, `Sobre`, `Modelos`, `Dados`, `Fontes`) + Seletor de idioma (`iconoir:language`) + Botão CTA `Comparar modelos` *(sem barra de busca!)*.
2. **Hero:** Título `Transparênc.IA`, subtítulo, 2 CTAs (`Comparar modelos` e `Ver todos os modelos`) + ilustração/animação interativa (`Animação hero` / `Logo animado`).
3. **Grandes Áreas:** Grid/carrossel de cards `Grande área` (clicáveis para filtrar `/modelos`).
4. **Dados globais (Preview):** Carrossel/grid de grandes números + gráfico resumo + link `Ver todos os dados →`.
5. **Fontes (Preview):** 1 card `Fonte (Destaque)` + 2 cards `Fonte (Secundário)` + link `Ver todas as fontes →`.
6. **A iniciativa (Preview):** Resumo do manifesto + `Saber mais →` + cards de **Valores** (6 valores).
7. **De onde vêm os dados? / Critérios de curadoria:** Fluxo visual em 4 etapas (`Origem › Atualidade › Relevância › Verificação`).
8. **Widget de Avaliação (Review):** *"Como foi sua experiência com esta tela?"* com 5 estrelas interativas (presente em Home, Sobre e Dados).
9. **Footer (`1440×637px`, fundo `#030024`):** Logo, descrição institucional, links (`Home`, `Sobre`, `Modelos`, `Fontes`), copyright `© 2026, Todos os direitos reservados.`

---

## 3. Design System & Tokens (Figma `A1kwOeq4xRkmF5nuSO9mfj`)

### 3.1. Tokens Semânticos de Cor (Collection `Cores` — Light & Dark Mode)

| Token | Light Mode | Dark Mode |
|---|---|---|
| `--surface` (`Superfíce`) | `#F1F1F1` (`Gray-05`) | `#1B1B1B` (`Gray-80`) |
| `--card` (`Card`) | `#D6D5E8` (`CTA-05`) | `#2B2B2B` (`Gray-70`) |
| `--header` (`Header`) | `#09006B` (`CTA-70 Primária`) | `#434343` (`Gray-60`) |
| `--text-dark` (`Texto e elementos escuros`) | `#030024` (`CTA-90`) | `#D6D5E8` (`CTA-05`) |
| `--text-light` (`Textos e elementos claros`) | `#D6D5E8` (`CTA-05`) | `#D6D5E8` (`CTA-05`) |
| `--text-muted` (`Baixo contraste`) | `#6A64AC` (`CTA-30`) | `#6C6C6C` (`Gray-50`) |
| `--elevation-1` (`Elevação 1`) | `#000000` @ 10% (`0 10px 10px 0`) | `#FFFFFF` @ 10% (`0 10px 10px 0`) |

### 3.2. Paleta Base (Collection `Color Styles` — 42 cores)

- **Primária — Indigo / CTA:**
  - `CTA-05`: `#D6D5E8` | `CTA-10`: `#C1BEDD` | `CTA-20`: `#9D99C8` | `CTA-30`: `#6A64AC` | `CTA-40`: `#3F388C`
  - `CTA-50`: `#251D7D` | `CTA-60`: `#181072` | **`CTA-70 (Primária)`: `#09006B`** | `CTA-80`: `#070051` | `CTA-90`: `#030024`
- **Secundária — Amarelo / Yellow:**
  - `Yellow-05`: `#E9E0BF` | `Yellow-10`: `#DBC677` | **`Yellow-20 (Secundária)`: `#DEB932`** | `Yellow-30`: `#AB8C19` | `Yellow-40`: `#856C10`
  - `Yellow-50`: `#655108` | `Yellow-60`: `#4F3F04` | `Yellow-70`: `#2F2604` | `Yellow-80`: `#1D1701` | `Yellow-90`: `#130F00`
- **Terciária — Laranja / Orange:**
  - `Orange-05`: `#F4E9DD` | `Orange-10`: `#E7D0B5` | `Orange-20`: `#EAC193` | `Orange-30`: `#E1A661` | `Orange-40`: `#ECA34F`
  - **`Orange-50 (Terceária)`: `#DE8E32`** | `Orange-60`: `#CA7A1E` | `Orange-70`: `#9B5A10` | `Orange-80`: `#6B3B04` | `Orange-90`: `#281500`
- **Neutros — Gray & Pure:**
  - `Pure-00`: `#FFFFFF` | `Gray-05`: `#F1F1F1` | `Gray-10`: `#C8C8C8` | `Gray-20`: `#CBCBCB` | `Gray-30`: `#AFAFAF` | `Gray-40`: `#8B8B8B`
  - `Gray-50`: `#6C6C6C` | `Gray-60`: `#434343` | `Gray-70`: `#2B2B2B` | `Gray-80`: `#1B1B1B` | `Gray-90`: `#0D0D0D` | `Pure-90`: `#000000`

### 3.3. Tipografia (Família `Inter` — Collection `Textos`)

| Nível | Desktop | Mobile | Pesos disponíveis |
|---|---|---|---|
| `h1` | `64px` | `70px` | Regular (400), Medium (500), Semi Bold (600), Bold (700) |
| `h2` | `48px` | `50px` | Regular, Medium, Semi Bold, Bold |
| `h3` | `52px` | `54px` | Regular, Medium, Semi Bold, Bold |
| `h4` | `40px` | `44px` | Regular, Medium, Semi Bold, Bold |
| `h5` | `32px` | `36px` | Regular, Medium, Semi Bold, Bold |
| `h6` | `24px` | `26px` | Regular, Medium, Semi Bold, Bold |
| `p` | `20px` | `22px` | Regular, Medium, Semi Bold, Bold |
| `small` | `16px` | `16px` | Regular, Medium, Semi Bold, Bold |
| `body-sm` | `14px` | `14px` | Regular |

> **Observação:** Em `Tamanhos`, `h3` (52px) está maior que `h2` (48px) na tabela de variáveis do Figma — recomenda-se padronizar `h2 = 48px` e `h3 = 40px` (ou seguir exatamente o uso visual das telas validadas).

### 3.4. Inventário de Componentes UI

- **Navegação (`73:16`):** `Header` (1440×67px), `Footer` (1440×637px), `Navegação para seções` (indicador lateral de seção).
- **Botões (`70:4`):**
  - `CTA` (`border-radius: 12px`, `padding: 10px 20px`, ícone seta opcional `24×24px`): variantes `Preenchido (Claro)`, `Preenchido (Escuro)`, `Contornado (Claro)`, `Contornado (Escuro)`, `Texto`.
  - `Página` (link de navegação).
  - `Button-arrow` (botão circular `48×48px` para carrosséis/navegação).
- **Cards (`70:5`):**
  - `Grande área` (`~257×249px`)
  - `Fonte` (variantes `Destaque` `~735×475px` e `Secundário` `~540×220px`)
  - `Grande número` (KPI card, variantes `Padrão` e `Variante 2`)
  - `Valores` (card horizontal com ícone + título + descrição curta)
- **Gráficos (`73:14`):**
  - `Gráfico pizza` (comparativo ambiental)
  - `Gráfico de seta` (evolução de investimento)
  - `Gráfico de barra` (consumo hídrico dos maiores modelos)
  - `Investimentos globais` (barras/cards comparativos por setor)
  - `Mapa de calor` (distribuição geográfica de data centers)
- **Feedback (`Review`):** Componente `Star` (`40×40px`, estados `Padrão` e `Variante 2` preenchida) para avaliação de 1 a 5 estrelas.
- **Motion:** `Logo animado` (`171:9603`, `hasMotion="true"`) e `Animação hero` (`197:30490` / `200:269`) com `motion/react`.

---

## 4. Pendências & Decisões Necessárias antes/durante a Implementação

1. **Conteúdo real (Copy e Dataset):** As telas validadas em 1440px ainda contêm textos *Lorem Ipsum* e KPIs placeholder (`000000`, `7.2bi`). É necessário definir o dataset real (ou mock realista baseado em relatórios públicos como Stanford FMTI / relatórios de transparência de modelos como GPT, Claude, Gemini, Llama, DeepSeek, Mistral, Sabiá, etc.) para popular Modelos, Dados Globais e Fontes.
2. **Paridade 1440px das telas restantes:** Na seção `Validação` (`269:573`), apenas `Home`, `Sobre` e `Dados globais` estão em 1440px com tokens finais. As telas `Modelos`, `Modelo aberto`, `Comparar modelos` e `Fontes` devem herdar o mesmo Design System (cores, tipografia Inter, Header/Footer 1440px) a partir das estruturas dos protótipos 1280px (`100:*`) e da Arquitetura da Informação (`5:2`).
3. **Stack técnica:** O workspace atual (`Transparênc.IA`) está vazio. Sugestão natural alinhada ao código gerado pelo Figma: **React + TypeScript + Vite + Tailwind CSS + Motion (`motion/react`) + Recharts/ECharts (para os gráficos e mapa)**, com suporte nativo a Light/Dark mode e i18n (PT-BR / EN).
4. **Comentário aberto no Figma (`2027958589`):** Miguel comentou no frame `Dados globais` (`243:1139`, y=3373 — seção Mapa de calor / Data centers): *"Preciso deste componente da página 3"*.
