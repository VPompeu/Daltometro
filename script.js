(() => {
  "use strict";

  const app = document.getElementById("app");
  if (!app) {
    return;
  }

  const TYPE_META = {
    normal: {
      id: "normal",
      name: "Visão normal",
      subtitle: "Percepção cromática preservada",
      description:
        "O padrão de respostas ficou dentro do esperado para visão de cores sem alterações relevantes.",
    },
    protanopia: {
      id: "protanopia",
      name: "Protanopia",
      subtitle: "Insensibilidade ao Vermelho",
      description:
        "Há redução importante na percepção de tons vermelhos, com tendência a escurecimento e confusão com verdes e marrons.",
    },
    deuteranopia: {
      id: "deuteranopia",
      name: "Deuteranopia",
      subtitle: "Insensibilidade ao Verde",
      description:
        "Há confusão frequente entre tons verdes e vermelhos, afetando contraste em placas e objetos do dia a dia.",
    },
    tritanopia: {
      id: "tritanopia",
      name: "Tritanopia",
      subtitle: "Insensibilidade ao Azul",
      description:
        "A diferenciação entre azuis e amarelos fica comprometida, alterando parte da leitura cromática do ambiente.",
    },
    achromatopsia: {
      id: "achromatopsia",
      name: "Acromatopsia",
      subtitle: "Ausência de percepção de cor",
      description:
        "A percepção de cor é muito reduzida e dominada por variações de luminosidade, aproximando-se de tons de cinza.",
    },
  };

  const TYPE_FILTERS = {
    protanopia: "cvd-protanopia",
    deuteranopia: "cvd-deuteranopia",
    tritanopia: "cvd-tritanopia",
    achromatopsia: "cvd-achromatopsia",
  };

  const CVD_MATRICES = {
    protanopia: [
      [0.567, 0.433, 0],
      [0.558, 0.442, 0],
      [0, 0.242, 0.758],
    ],
    deuteranopia: [
      [0.625, 0.375, 0],
      [0.7, 0.3, 0],
      [0, 0.3, 0.7],
    ],
    tritanopia: [
      [0.95, 0.05, 0],
      [0, 0.433, 0.567],
      [0, 0.475, 0.525],
    ],
    achromatopsia: [
      [0.299, 0.587, 0.114],
      [0.299, 0.587, 0.114],
      [0.299, 0.587, 0.114],
    ],
  };

  const CATEGORY_CONTEXT_HINTS = {
    Vermelhos: "sinais de alerta e alimentos avermelhados",
    Laranjas: "sinalização de obra e itens de segurança",
    Amarelos: "etiquetas de atenção, post-its e frutas maduras",
    Verdes: "plantas, indicadores de status e embalagens naturais",
    Azuis: "links em telas, jeans e objetos ligados a água/céu",
    Roxos: "cosméticos e itens decorativos",
    Marrons: "madeira, café e superfícies terrosas",
    Rosas: "cosméticos e roupas claras",
    Neutros: "interfaces, fundos e textos",
  };

  const SELECTABLE_TYPES = ["protanopia", "deuteranopia", "tritanopia", "achromatopsia"];

  const COLOR_CATALOG = [
    {
      id: "reds",
      name: "Vermelhos",
      colors: [
        { id: "vermelho", name: "Vermelho", hex: "#D7263D" },
        { id: "carmesim", name: "Carmesim", hex: "#B80F2E" },
        { id: "escarlate", name: "Escarlate", hex: "#E63946" },
        { id: "vinho", name: "Vinho", hex: "#7B1E3A" },
      ],
    },
    {
      id: "oranges",
      name: "Laranjas",
      colors: [
        { id: "laranja", name: "Laranja", hex: "#F18F01" },
        { id: "ambar", name: "Âmbar", hex: "#D17B0F" },
      ],
    },
    {
      id: "yellows",
      name: "Amarelos",
      colors: [
        { id: "amarelo", name: "Amarelo", hex: "#F4D35E" },
        { id: "ocre", name: "Ocre", hex: "#C9A227" },
      ],
    },
    {
      id: "greens",
      name: "Verdes",
      colors: [
        { id: "verde", name: "Verde", hex: "#2A9D8F" },
        { id: "esmeralda", name: "Esmeralda", hex: "#2E8B57" },
        { id: "oliva", name: "Oliva", hex: "#6B8E23" },
        { id: "menta", name: "Menta", hex: "#6CBF84" },
      ],
    },
    {
      id: "blues",
      name: "Azuis",
      colors: [
        { id: "azul", name: "Azul", hex: "#1D4E89" },
        { id: "anil", name: "Anil", hex: "#274690" },
        { id: "ciano", name: "Ciano", hex: "#2A9DCE" },
        { id: "marinho", name: "Marinho", hex: "#1B263B" },
      ],
    },
    {
      id: "purples",
      name: "Roxos",
      colors: [
        { id: "roxo", name: "Roxo", hex: "#6D597A" },
        { id: "violeta", name: "Violeta", hex: "#8D5A97" },
        { id: "lilas", name: "Lilás", hex: "#B497BD" },
      ],
    },
    {
      id: "browns",
      name: "Marrons",
      colors: [
        { id: "marrom", name: "Marrom", hex: "#8B5E3C" },
        { id: "terra", name: "Terra", hex: "#A47148" },
      ],
    },
    {
      id: "pinks",
      name: "Rosas",
      colors: [
        { id: "rosa", name: "Rosa", hex: "#E5989B" },
        { id: "magenta", name: "Magenta", hex: "#C2185B" },
      ],
    },
    {
      id: "neutrals",
      name: "Neutros",
      colors: [
        { id: "branco-gelo", name: "Branco Gelo", hex: "#F7F9FB" },
        { id: "cinza", name: "Cinza", hex: "#A8B0B9" },
        { id: "preto-suave", name: "Preto Suave", hex: "#2F343A" },
      ],
    },
  ];

  const ISHIHARA_PLATES = [
    {
      id: 1,
      correct: "12",
      category: "control",
      axis: "control",
      simulated: { protanopia: "12", deuteranopia: "12", tritanopia: "12" },
      bgColor: [199, 141, 104],
      numberColor: [102, 154, 80],
    },
    {
      id: 2,
      correct: "8",
      category: "red-green",
      axis: "red-green",
      simulated: { protanopia: "3", deuteranopia: "3", tritanopia: "8" },
      bgColor: [207, 117, 95],
      numberColor: [110, 160, 84],
    },
    {
      id: 3,
      correct: "6",
      category: "red-green",
      axis: "red-green",
      simulated: { protanopia: "5", deuteranopia: "5", tritanopia: "6" },
      bgColor: [206, 110, 95],
      numberColor: [105, 163, 92],
    },
    {
      id: 4,
      correct: "29",
      category: "red-green",
      axis: "red-green",
      simulated: { protanopia: "70", deuteranopia: "70", tritanopia: "29" },
      bgColor: [203, 112, 94],
      numberColor: [111, 163, 86],
    },
    {
      id: 5,
      correct: "57",
      category: "red-green",
      axis: "red-green",
      simulated: { protanopia: "35", deuteranopia: "35", tritanopia: "57" },
      bgColor: [205, 116, 97],
      numberColor: [109, 160, 87],
    },
    {
      id: 6,
      correct: "5",
      category: "protan-specific",
      axis: "red-green",
      simulated: { protanopia: null, deuteranopia: "5", tritanopia: "5" },
      bgColor: [202, 122, 95],
      numberColor: [171, 133, 65],
    },
    {
      id: 7,
      correct: "45",
      category: "deutan-specific",
      axis: "red-green",
      simulated: { protanopia: "45", deuteranopia: null, tritanopia: "45" },
      bgColor: [193, 127, 94],
      numberColor: [104, 153, 81],
    },
    {
      id: 8,
      correct: "73",
      category: "red-green",
      axis: "red-green",
      simulated: { protanopia: null, deuteranopia: null, tritanopia: "73" },
      bgColor: [208, 115, 92],
      numberColor: [104, 162, 87],
    },
    {
      id: 9,
      correct: "16",
      category: "blue-yellow",
      axis: "blue-yellow",
      simulated: { protanopia: "16", deuteranopia: "16", tritanopia: null },
      bgColor: [119, 149, 199],
      numberColor: [218, 199, 95],
    },
    {
      id: 10,
      correct: "42",
      category: "deutan-specific",
      axis: "red-green",
      simulated: { protanopia: "42", deuteranopia: "2", tritanopia: "42" },
      bgColor: [202, 119, 93],
      numberColor: [102, 157, 90],
    },
  ];

  const DIGIT_BITMAPS = {
    "0": ["11111", "10001", "10001", "10001", "10001", "10001", "11111"],
    "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
    "2": ["11111", "00001", "00001", "11111", "10000", "10000", "11111"],
    "3": ["11111", "00001", "00001", "01111", "00001", "00001", "11111"],
    "4": ["10001", "10001", "10001", "11111", "00001", "00001", "00001"],
    "5": ["11111", "10000", "10000", "11111", "00001", "00001", "11111"],
    "6": ["11111", "10000", "10000", "11111", "10001", "10001", "11111"],
    "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
    "8": ["11111", "10001", "10001", "11111", "10001", "10001", "11111"],
    "9": ["11111", "10001", "10001", "11111", "00001", "00001", "11111"],
  };

  const FM_TEST_ROUNDS = [
    {
      id: "fm-rg",
      axis: "red-green",
      title: "Farnsworth-Munsell (eixo vermelho-verde)",
      instruction: "Clique nas amostras na ordem em que você percebe a transição de tons.",
      tiles: [
        { id: "rg1", rank: 1, hex: "#C3454A" },
        { id: "rg2", rank: 2, hex: "#C66B3D" },
        { id: "rg3", rank: 3, hex: "#C89A46" },
        { id: "rg4", rank: 4, hex: "#9CB74D" },
        { id: "rg5", rank: 5, hex: "#5FA65A" },
        { id: "rg6", rank: 6, hex: "#2F8B60" },
      ],
    },
    {
      id: "fm-by",
      axis: "blue-yellow",
      title: "Farnsworth-Munsell (eixo azul-amarelo)",
      instruction: "Ordene as amostras do tom mais azulado para o tom mais amarelado.",
      tiles: [
        { id: "by1", rank: 1, hex: "#325C9E" },
        { id: "by2", rank: 2, hex: "#2E7CA9" },
        { id: "by3", rank: 3, hex: "#3A9AAE" },
        { id: "by4", rank: 4, hex: "#62B69A" },
        { id: "by5", rank: 5, hex: "#A0C676" },
        { id: "by6", rank: 6, hex: "#D0C267" },
      ],
    },
  ];

  const HRR_SYMBOLS = {
    circle: "●",
    triangle: "▲",
    cross: "✕",
    square: "■",
  };

  const HRR_OPTIONS = [
    { id: "circle", label: "Círculo" },
    { id: "triangle", label: "Triângulo" },
    { id: "cross", label: "X" },
    { id: "square", label: "Quadrado" },
    { id: "none", label: "Não vejo símbolo" },
  ];

  const HRR_CARDS = [
    {
      id: 1,
      axis: "red-green",
      correct: "triangle",
      bgHex: "#CC8B78",
      fgHex: "#70A366",
      simulated: { protanopia: "none", deuteranopia: "none", tritanopia: "triangle" },
    },
    {
      id: 2,
      axis: "red-green",
      correct: "circle",
      bgHex: "#D08972",
      fgHex: "#77AA63",
      simulated: { protanopia: "none", deuteranopia: "none", tritanopia: "circle" },
    },
    {
      id: 3,
      axis: "blue-yellow",
      correct: "cross",
      bgHex: "#6F8EC8",
      fgHex: "#D8BE5E",
      simulated: { protanopia: "cross", deuteranopia: "cross", tritanopia: "none" },
    },
    {
      id: 4,
      axis: "red-green",
      correct: "square",
      bgHex: "#CE886C",
      fgHex: "#75A160",
      simulated: { protanopia: "square", deuteranopia: "none", tritanopia: "square" },
    },
    {
      id: 5,
      axis: "blue-yellow",
      correct: "triangle",
      bgHex: "#6A88C2",
      fgHex: "#E2C56A",
      simulated: { protanopia: "triangle", deuteranopia: "triangle", tritanopia: "circle" },
    },
    {
      id: 6,
      axis: "control",
      correct: "circle",
      bgHex: "#B0A4CB",
      fgHex: "#5B5B7A",
      simulated: { protanopia: "circle", deuteranopia: "circle", tritanopia: "circle" },
    },
  ];

  const NAGEL_TRIALS = [
    { id: 1, label: "Campo neutro", targetRatio: 50, targetLuminance: 55 },
    { id: 2, label: "Campo claro", targetRatio: 45, targetLuminance: 62 },
    { id: 3, label: "Campo escuro", targetRatio: 56, targetLuminance: 46 },
  ];

  const CAMBRIDGE_TEMPLATE = [
    { axis: "red-green", delta: 30 },
    { axis: "red-green", delta: 24 },
    { axis: "red-green", delta: 18 },
    { axis: "red-green", delta: 14 },
    { axis: "blue-yellow", delta: 30 },
    { axis: "blue-yellow", delta: 24 },
    { axis: "blue-yellow", delta: 18 },
    { axis: "blue-yellow", delta: 14 },
  ];

  const ALL_COLORS = [];
  const COLORS_BY_ID = new Map();
  for (const category of COLOR_CATALOG) {
    for (const color of category.colors) {
      const entry = {
        ...color,
        categoryId: category.id,
        categoryName: category.name,
      };
      ALL_COLORS.push(entry);
      COLORS_BY_ID.set(entry.id, entry);
    }
  }

  const DEFAULT_COLOR_ID = ALL_COLORS.length ? ALL_COLORS[0].id : "";

  const plateCache = new Map();

  const state = {
    screen: "home",
    currentPlate: 0,
    answers: [],
    quizInput: "",
    quizError: "",
    result: null,
    selectedType: "protanopia",
    selectedColorId: DEFAULT_COLOR_ID,
    dashboardOrigin: "selector",
    advanced: createAdvancedState(null),
  };

  app.addEventListener("click", (event) => {
    const actionTarget = event.target.closest("[data-action]");
    if (!actionTarget) {
      return;
    }

    const action = actionTarget.dataset.action;
    switch (action) {
      case "start-quiz":
        startQuiz();
        break;
      case "open-selector":
        state.screen = "selector";
        render();
        break;
      case "go-home":
        state.screen = "home";
        render();
        break;
      case "back-selector":
        state.screen = "home";
        render();
        break;
      case "submit-no-number":
        commitAnswer(null);
        break;
      case "go-learning":
        if (state.result) {
          openDashboard(state.result.type, "result");
        }
        break;
      case "explore-type": {
        const type = actionTarget.dataset.type;
        if (isSelectableType(type)) {
          openDashboard(type, "result");
        }
        break;
      }
      case "pick-type": {
        const type = actionTarget.dataset.type;
        if (isSelectableType(type)) {
          openDashboard(type, "selector");
        }
        break;
      }
      case "pick-color": {
        const colorId = actionTarget.dataset.colorId;
        if (colorId && COLORS_BY_ID.has(colorId)) {
          state.selectedColorId = colorId;
          render();
        }
        break;
      }
      case "back-dashboard":
        if (state.dashboardOrigin === "result" && state.result) {
          state.screen = "result";
        } else {
          state.screen = "selector";
        }
        render();
        break;
      case "retest":
        startQuiz();
        break;
      case "start-advanced-tests":
        if (state.result) {
          state.advanced = createAdvancedState(state.result.type);
          state.screen = "advanced";
          render();
        }
        break;
      case "open-advanced-summary":
        if (state.advanced && state.advanced.report) {
          state.advanced.step = "summary";
          state.screen = "advanced";
          render();
        }
        break;
      case "advanced-back-result":
      case "adv-cancel":
        state.screen = "result";
        render();
        break;
      case "adv-restart":
        if (state.result) {
          state.advanced = createAdvancedState(state.result.type);
          state.screen = "advanced";
          render();
        }
        break;
      case "adv-start-tests":
        if (state.advanced) {
          state.advanced.step = "fm";
          render();
        }
        break;
      case "fm-pick": {
        const tileId = actionTarget.dataset.tileId;
        handleFmTileSelection(tileId);
        break;
      }
      case "fm-reset":
        resetFmRoundSelection();
        break;
      case "fm-next":
        confirmFmRound();
        break;
      case "hrr-answer": {
        const answer = actionTarget.dataset.answer;
        handleHrrAnswer(answer);
        break;
      }
      case "nagel-confirm":
        confirmNagelTrial();
        break;
      case "cambridge-answer": {
        const choice = Number.parseInt(actionTarget.dataset.choice || "", 10);
        handleCambridgeAnswer(choice);
        break;
      }
      case "adv-open-dashboard":
        openDashboardFromAdvancedReport();
        break;
      default:
        break;
    }
  });

  app.addEventListener("submit", (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) {
      return;
    }

    if (form.matches("[data-quiz-form]")) {
      event.preventDefault();
      handleQuizSubmit();
    }
  });

  app.addEventListener("input", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) {
      return;
    }

    if (input.matches("[data-quiz-input]")) {
      const cleanValue = input.value.replace(/\D+/g, "").slice(0, 2);
      if (cleanValue !== input.value) {
        input.value = cleanValue;
      }

      state.quizInput = cleanValue;
      if (state.quizError) {
        state.quizError = "";
        const errorNode = app.querySelector("[data-quiz-error]");
        if (errorNode) {
          errorNode.textContent = "";
        }
      }
      return;
    }

    if (input.matches("[data-nagel-ratio]")) {
      const value = clamp(Number.parseInt(input.value || "0", 10), 0, 100);
      state.advanced.nagel.ratio = value;
      if (state.screen === "advanced" && state.advanced.step === "nagel") {
        render();
      }
      return;
    }

    if (input.matches("[data-nagel-luminance]")) {
      const value = clamp(Number.parseInt(input.value || "0", 10), 0, 100);
      state.advanced.nagel.luminance = value;
      if (state.screen === "advanced" && state.advanced.step === "nagel") {
        render();
      }
    }
  });

  window.addEventListener("resize", () => {
    if (state.screen === "quiz") {
      drawCurrentPlate();
    }
  });

  function render() {
    switch (state.screen) {
      case "home":
        app.innerHTML = renderHome();
        break;
      case "quiz":
        app.innerHTML = renderQuiz();
        drawCurrentPlate();
        requestAnimationFrame(focusQuizInput);
        break;
      case "result":
        app.innerHTML = renderResult();
        break;
      case "selector":
        app.innerHTML = renderSelector();
        break;
      case "dashboard":
        app.innerHTML = renderDashboard();
        break;
      case "advanced":
        app.innerHTML = renderAdvancedProtocol();
        break;
      default:
        state.screen = "home";
        app.innerHTML = renderHome();
        break;
    }
  }

  function renderHome() {
    return `
      <section class="page home-page">
        <div class="home-content">
          <p class="badge">Daltômetro</p>
          <h1 class="headline">
            Veja o que você vê.
            <span class="headline-muted">Entenda o que o mundo nomeia.</span>
          </h1>

          <p class="subtitle">
            Daltômetro é uma ferramenta educacional para triagem inicial de visão de cores.
            Você pode fazer um quiz inspirado em placas de Ishihara e, em seguida,
            aprender como cada cor aparece na sua percepção comparada com a visão padrão.
          </p>

          <div class="actions">
            <button class="btn btn-primary" data-action="start-quiz" type="button">
              Iniciar Teste de Percepção
            </button>
            <button class="btn btn-muted" data-action="open-selector" type="button">
              Já sei meu tipo de Daltonismo
            </button>
          </div>

          <p class="disclaimer">
            Aviso: este sistema não substitui consulta com oftalmologista.
            O resultado serve como apoio educacional e de autoconsciência cromática.
          </p>
        </div>
      </section>
    `;
  }

  function renderQuiz() {
    const plate = ISHIHARA_PLATES[state.currentPlate];
    const total = ISHIHARA_PLATES.length;
    const progress = ((state.currentPlate + 1) / total) * 100;

    return `
      <section class="page quiz-page">
        <div class="top-row">
          <button class="icon-btn" type="button" data-action="go-home">Voltar</button>
          <p class="progress-label">Placa ${state.currentPlate + 1} de ${total}</p>
        </div>

        <div class="progress-wrap">
          <div class="progress-track" role="progressbar" aria-valuemin="1" aria-valuemax="${total}" aria-valuenow="${state.currentPlate + 1}">
            <div class="progress-fill" style="width: ${progress.toFixed(2)}%;"></div>
          </div>
        </div>

        <div class="card quiz-card">
          <div class="plate-stage">
            <div class="plate-shell">
              <canvas
                class="ishihara-canvas"
                data-plate-canvas
                width="260"
                height="260"
                aria-label="Placa Ishihara ${plate.id}. Qual número você identifica?"
              ></canvas>
            </div>
          </div>

          <p class="quiz-prompt">Qual número você enxerga nesta placa?</p>

          <form class="quiz-form stack" data-quiz-form>
            <div class="quiz-controls">
              <label class="sr-only" for="quiz-answer">Digite o número visto</label>
              <input
                id="quiz-answer"
                class="input quiz-input"
                data-quiz-input
                inputmode="numeric"
                maxlength="2"
                autocomplete="off"
                placeholder="Ex: 12"
                value="${escapeHtml(state.quizInput)}"
              />

              <p class="error-text" data-quiz-error>${escapeHtml(state.quizError)}</p>

              <div class="quiz-buttons">
                <button class="btn btn-primary" type="submit">Confirmar</button>
                <button class="btn btn-muted" type="button" data-action="submit-no-number">Não vejo número</button>
              </div>
            </div>
          </form>

          <p class="muted-note">Pressione Enter para confirmar a resposta.</p>
        </div>
      </section>
    `;
  }

  function renderResult() {
    if (!state.result) {
      return `
        <section class="page result-page">
          <div class="card result-card">
            <p>Nenhum resultado disponível ainda.</p>
            <button class="btn btn-primary" type="button" data-action="start-quiz">Iniciar teste</button>
          </div>
        </section>
      `;
    }

    const result = state.result;
    const meta = TYPE_META[result.type] || TYPE_META.normal;
    const advancedReport = state.advanced && state.advanced.report ? state.advanced.report : null;
    const advancedMeta = advancedReport && TYPE_META[advancedReport.type] ? TYPE_META[advancedReport.type] : TYPE_META.normal;

    const actionBlock =
      result.type !== "normal"
        ? `
            <button class="btn btn-primary" type="button" data-action="go-learning">
              Ir para o Painel de Aprendizado
            </button>
          `
        : `
            <p class="result-subtitle">Deseja explorar simulações dos tipos de CVD?</p>
            <button class="result-action-btn" type="button" data-action="explore-type" data-type="protanopia">
              ${TYPE_META.protanopia.name} - ${TYPE_META.protanopia.subtitle}
            </button>
            <button class="result-action-btn" type="button" data-action="explore-type" data-type="deuteranopia">
              ${TYPE_META.deuteranopia.name} - ${TYPE_META.deuteranopia.subtitle}
            </button>
            <button class="result-action-btn" type="button" data-action="explore-type" data-type="tritanopia">
              ${TYPE_META.tritanopia.name} - ${TYPE_META.tritanopia.subtitle}
            </button>
            <button class="result-action-btn" type="button" data-action="explore-type" data-type="achromatopsia">
              ${TYPE_META.achromatopsia.name} - ${TYPE_META.achromatopsia.subtitle}
            </button>
          `;

    const advancedBlock = advancedReport
      ? `
          <article class="advanced-inline-report" aria-label="Laudo complementar">
            <p class="advanced-inline-title">Bateria complementar concluída</p>
            <p class="advanced-inline-text">
              Tipo provável: <strong>${advancedMeta.name}</strong>
              | Grau: <strong>${advancedReport.levelLabel}</strong>
            </p>
            <p class="advanced-inline-text">${advancedReport.summary}</p>
            <button class="btn btn-muted btn-small" type="button" data-action="open-advanced-summary">
              Ver laudo detalhado
            </button>
          </article>
        `
      : `
          <button class="btn btn-muted btn-small" type="button" data-action="start-advanced-tests">
            Executar bateria complementar (FM, HRR, Nagel e Cambridge)
          </button>
          <p class="result-subtitle">
            Etapa opcional para estimar o grau do daltonismo (leve, moderado ou severo).
          </p>
        `;

    const detailsMarkup = result.details
      .map((detail) => {
        const icon = detail.isCorrect ? "&#10003;" : "&#10007;";
        const status = detail.isCorrect ? "Correta" : "Incorreta";

        return `
          <li class="result-item">
            <p class="result-item-title">
              <span class="result-icon" aria-hidden="true">${icon}</span>
              Placa ${detail.plateId} - ${status}
            </p>
            <p class="result-meta">
              Sua resposta: <span class="mono">${escapeHtml(formatAnswer(detail.userAnswer))}</span>
              | Correta: <span class="mono">${escapeHtml(formatAnswer(detail.correctAnswer))}</span>
            </p>
          </li>
        `;
      })
      .join("");

    return `
      <section class="page result-page">
        <div class="top-row result-header">
          <button class="icon-btn" type="button" data-action="go-home">Início</button>
          <button class="icon-btn" type="button" data-action="retest">Refazer teste</button>
        </div>

        <h1>Resultado do Teste</h1>
        <p class="result-score">Você acertou ${result.score} de ${ISHIHARA_PLATES.length} placas.</p>

        <section class="result-main">
          <article class="card result-card">
            <h2>${meta.name}</h2>
            <p class="result-subtitle">${meta.subtitle}</p>
            <p class="result-subtitle">${meta.description}</p>
            <p class="result-subtitle">${result.reasoning}</p>
            <span class="confidence-pill ${confidenceClass(result.confidence)}">
              Confiança: ${formatConfidence(result.confidence)}
            </span>

            <div class="result-actions">
              ${actionBlock}
              ${advancedBlock}
            </div>
          </article>

          <article class="card result-card">
            <h2>Detalhamento das 10 placas</h2>
            <ul class="result-list">
              ${detailsMarkup}
            </ul>
          </article>
        </section>
      </section>
    `;
  }

  function renderSelector() {
    const cards = SELECTABLE_TYPES.map((type, index) => {
      const meta = TYPE_META[type];

      return `
        <button
          class="selector-card"
          type="button"
          data-action="pick-type"
          data-type="${meta.id}"
          style="animation: slide-in 200ms ease-out ${index * 0.05}s both;"
        >
          <p class="selector-title">${meta.name}</p>
          <p class="selector-subtitle">${meta.subtitle}</p>
          <p class="selector-description">${meta.description}</p>
        </button>
      `;
    }).join("");

    return `
      <section class="page selector-page">
        <div class="top-row">
          <button class="icon-btn" type="button" data-action="back-selector">Voltar</button>
        </div>

        <h1>Selecione seu tipo de daltonismo</h1>
        <p class="subtitle">
          Escolha uma opção para abrir o painel de aprendizado e comparar visão padrão com visão filtrada.
        </p>

        <div class="selector-list">
          ${cards}
        </div>
      </section>
    `;
  }

  function renderDashboard() {
    const type = isSelectableType(state.selectedType) ? state.selectedType : "protanopia";
    const typeMeta = TYPE_META[type] || TYPE_META.protanopia;
    const selectedColor = COLORS_BY_ID.get(state.selectedColorId) || ALL_COLORS[0];
    const filterId = TYPE_FILTERS[type] || "";

    const categoriesMarkup = COLOR_CATALOG.map((category) => {
      const colorButtons = category.colors
        .map((color) => {
          const fullColor = COLORS_BY_ID.get(color.id);
          const isSelected = selectedColor && fullColor && selectedColor.id === fullColor.id;

          return `
            <button
              type="button"
              class="color-item ${isSelected ? "is-selected" : ""}"
              data-action="pick-color"
              data-color-id="${color.id}"
            >
              <span class="color-swatch" style="background-color: ${color.hex};"></span>
              <span class="color-meta">
                <p class="color-name">${color.name}</p>
                <p class="color-hex">${color.hex}</p>
              </span>
            </button>
          `;
        })
        .join("");

      return `
        <section class="category-block">
          <p class="category-title">${category.name}</p>
          <div class="color-list">
            ${colorButtons}
          </div>
        </section>
      `;
    }).join("");

    const confusions = findConfusableColors(type, selectedColor, 3);
    const learning = buildColorLearning(type, selectedColor, confusions);

    const practicalCuesMarkup = learning.cues.map((cue) => `<li>${escapeHtml(cue)}</li>`).join("");

    const examplesMarkup = learning.examples
      .map(
        (example) => `
          <li class="scenario-item">
            <p class="scenario-title">${escapeHtml(example.title)}</p>
            <p class="scenario-text">${escapeHtml(example.text)}</p>
          </li>
        `
      )
      .join("");

    const confusionMarkup = confusions.length
      ? confusions
          .map((entry) => {
            const pairTip = buildConfusionCue(type, selectedColor, entry.color);

            return `
              <li class="confusion-item">
                <div class="confusion-row" aria-hidden="true">
                  <span class="confusion-swatch" style="background-color: ${selectedColor.hex};"></span>
                  <span class="confusion-arrow">~</span>
                  <span class="confusion-swatch" style="background-color: ${entry.color.hex};"></span>
                </div>
                <p class="confusion-text">
                  ${escapeHtml(selectedColor.name)} (${escapeHtml(selectedColor.hex)}) pode lembrar
                  ${escapeHtml(entry.color.name)} (${escapeHtml(entry.color.hex)}) na simulação.
                </p>
                <p class="confusion-tip">${escapeHtml(pairTip)}</p>
              </li>
            `;
          })
          .join("")
      : `
          <li class="confusion-item">
            <p class="confusion-text">Sem pares muito próximos para esta cor neste catálogo.</p>
          </li>
        `;

    return `
      <section class="page dashboard-page">
        <header class="dashboard-header">
          <div class="top-row">
            <button class="icon-btn" type="button" data-action="back-dashboard">Voltar</button>
          </div>
          <h1 class="dashboard-title">Painel de Aprendizado</h1>
          <p class="dashboard-subtitle">
            ${typeMeta.name} - ${typeMeta.subtitle}
          </p>
        </header>

        <div class="dashboard-grid">
          <aside class="card catalog-column" aria-label="Catálogo de cores">
            <p class="catalog-heading">Catálogo de Cores</p>
            ${categoriesMarkup}
          </aside>

          <section class="compare-column">
            <article class="card compare-card">
              <div class="compare-grid">
                <div class="vision-card">
                  <p class="vision-label">Visão padrão</p>
                  <div class="vision-swatch" style="background-color: ${selectedColor.hex};"></div>
                </div>

                <div class="vision-card">
                  <p class="vision-label">Sua visão simulada</p>
                  <div
                    class="vision-swatch"
                    style="background-color: ${selectedColor.hex}; ${
      filterId ? `filter: url(#${filterId});` : ""
    }"
                  ></div>
                </div>
              </div>
            </article>

            <article class="card explanation-card">
              <h3>${selectedColor.name} <span class="mono">${selectedColor.hex}</span></h3>
              <p class="learning-summary">${escapeHtml(learning.summary)}</p>
              <p class="learning-anchor"><strong>Como diferenciar no dia a dia:</strong> ${escapeHtml(
                learning.anchor
              )}</p>

              <section class="lesson-block">
                <h4>Pistas práticas</h4>
                <ul class="lesson-list">
                  ${practicalCuesMarkup}
                </ul>
              </section>

              <section class="lesson-block">
                <h4>Exemplos reais</h4>
                <ul class="scenario-list">
                  ${examplesMarkup}
                </ul>
              </section>

              <section class="lesson-block">
                <h4>Cores possivelmente confundíveis</h4>
                <ul class="confusion-list">
                  ${confusionMarkup}
                </ul>
              </section>

              <p class="footer-note">
                Simulação aproximada baseada em matriz de cor SVG. Não substitui avaliação clínica especializada.
              </p>
            </article>
          </section>
        </div>
      </section>
    `;
  }

  function renderAdvancedProtocol() {
    if (!state.advanced) {
      state.advanced = createAdvancedState(state.result ? state.result.type : null);
    }

    switch (state.advanced.step) {
      case "intro":
        return renderAdvancedIntro();
      case "fm":
        return renderFmTest();
      case "hrr":
        return renderHrrTest();
      case "nagel":
        return renderNagelTest();
      case "cambridge":
        return renderCambridgeTest();
      case "summary":
        return renderAdvancedSummary();
      default:
        state.advanced.step = "intro";
        return renderAdvancedIntro();
    }
  }

  function renderAdvancedIntro() {
    const hintedType =
      state.advanced && state.advanced.typeHint && TYPE_META[state.advanced.typeHint]
        ? TYPE_META[state.advanced.typeHint]
        : TYPE_META.normal;

    return `
      <section class="page advanced-page">
        <div class="top-row">
          <button class="icon-btn" type="button" data-action="advanced-back-result">Voltar</button>
        </div>

        <article class="card advanced-card">
          <h1 class="advanced-title">Bateria Complementar de Testes</h1>
          <p class="advanced-subtitle">
            Esta etapa aplica versões computadorizadas de testes clínicos para estimar o grau do daltonismo.
          </p>
          <p class="advanced-subtitle">
            Hipótese inicial pelo Ishihara: <strong>${hintedType.name}</strong>.
          </p>

          <div class="advanced-list">
            <p><strong>1)</strong> Farnsworth-Munsell (ordenação de tons)</p>
            <p><strong>2)</strong> Richmond HRR (reconhecimento de símbolos)</p>
            <p><strong>3)</strong> Anomaloscópio de Nagel (ajuste de mistura)</p>
            <p><strong>4)</strong> Cambridge Color Test (detecção de alvo cromático)</p>
          </div>

          <p class="advanced-note">
            Importante: esta versão é educativa e não substitui exame oftalmológico com equipamento clínico.
          </p>

          <div class="actions">
            <button class="btn btn-primary" type="button" data-action="adv-start-tests">
              Iniciar bateria complementar
            </button>
            <button class="btn btn-muted" type="button" data-action="advanced-back-result">
              Agora não
            </button>
          </div>
        </article>
      </section>
    `;
  }

  function renderFmTest() {
    const fmState = state.advanced.fm;
    const round = fmState.rounds[fmState.roundIndex];

    if (!round) {
      state.advanced.step = "hrr";
      return renderAdvancedProtocol();
    }

    const tileMap = new Map(round.tiles.map((tile) => [tile.id, tile]));
    const maxItems = round.tiles.length;

    const tilesMarkup = round.tiles
      .map((tile) => {
        const selectedPosition = fmState.selected.indexOf(tile.id) + 1;

        return `
          <button
            type="button"
            class="fm-tile ${selectedPosition ? "is-selected" : ""}"
            data-action="fm-pick"
            data-tile-id="${tile.id}"
          >
            <span class="fm-swatch" style="background-color: ${tile.hex};"></span>
            <span class="fm-order-badge">${selectedPosition || ""}</span>
          </button>
        `;
      })
      .join("");

    const orderPreview = fmState.selected
      .map((tileId, index) => {
        const tile = tileMap.get(tileId);
        if (!tile) {
          return "";
        }

        return `
          <span class="fm-preview-chip">
            ${index + 1}
            <span class="fm-preview-dot" style="background-color: ${tile.hex};"></span>
          </span>
        `;
      })
      .join("");

    const nextLabel = fmState.roundIndex < fmState.rounds.length - 1 ? "Confirmar e ir para o próximo eixo" : "Finalizar FM e continuar";

    return `
      <section class="page advanced-page">
        <div class="top-row">
          <button class="icon-btn" type="button" data-action="adv-cancel">Sair da bateria</button>
          <p class="progress-label">Teste 1 de 4</p>
        </div>

        <article class="card advanced-card">
          <h2 class="advanced-step-title">${round.title}</h2>
          <p class="advanced-subtitle">${round.instruction}</p>
          <p class="advanced-subtitle">Rodada ${fmState.roundIndex + 1} de ${fmState.rounds.length}.</p>

          <div class="fm-grid" role="group" aria-label="Amostras de ordenação de cores">
            ${tilesMarkup}
          </div>

          <p class="advanced-subtitle">Ordem selecionada (${fmState.selected.length}/${maxItems}):</p>
          <div class="fm-preview-row">
            ${orderPreview || "<span class=\"advanced-note\">Nenhuma amostra selecionada ainda.</span>"}
          </div>

          <p class="error-text">${escapeHtml(fmState.message || "")}</p>

          <div class="advanced-actions-row">
            <button class="btn btn-muted btn-small" type="button" data-action="fm-reset">Limpar ordem</button>
            <button class="btn btn-primary btn-small" type="button" data-action="fm-next">${nextLabel}</button>
          </div>
        </article>
      </section>
    `;
  }

  function renderHrrTest() {
    const hrrState = state.advanced.hrr;
    const card = HRR_CARDS[hrrState.index];

    if (!card) {
      hrrState.result = evaluateHrrAnswers(hrrState.answers);
      state.advanced.step = "nagel";
      return renderAdvancedProtocol();
    }

    const symbolCharacter = HRR_SYMBOLS[card.correct] || "●";
    const optionsMarkup = HRR_OPTIONS.map(
      (option) => `
        <button type="button" class="choice-btn" data-action="hrr-answer" data-answer="${option.id}">
          ${option.label}
        </button>
      `
    ).join("");

    return `
      <section class="page advanced-page">
        <div class="top-row">
          <button class="icon-btn" type="button" data-action="adv-cancel">Sair da bateria</button>
          <p class="progress-label">Teste 2 de 4</p>
        </div>

        <article class="card advanced-card">
          <h2 class="advanced-step-title">Richmond HRR (digital simplificado)</h2>
          <p class="advanced-subtitle">Informe qual símbolo você enxerga no cartão.</p>
          <p class="advanced-subtitle">Cartão ${hrrState.index + 1} de ${HRR_CARDS.length}.</p>

          <div class="hrr-plate" style="background-color: ${card.bgHex}; color: ${card.fgHex};" aria-label="Cartão pseudoisocromático HRR">
            <span class="hrr-symbol">${symbolCharacter}</span>
          </div>

          <div class="choice-grid" role="group" aria-label="Opções de símbolo">
            ${optionsMarkup}
          </div>
        </article>
      </section>
    `;
  }

  function renderNagelTest() {
    const nagelState = state.advanced.nagel;
    const trial = NAGEL_TRIALS[nagelState.index];

    if (!trial) {
      nagelState.result = evaluateNagelEntries(nagelState.entries);
      state.advanced.step = "cambridge";
      return renderAdvancedProtocol();
    }

    const referenceColor = buildNagelPatchColor(trial.targetRatio, trial.targetLuminance);
    const adjustedColor = buildNagelPatchColor(nagelState.ratio, nagelState.luminance);

    return `
      <section class="page advanced-page">
        <div class="top-row">
          <button class="icon-btn" type="button" data-action="adv-cancel">Sair da bateria</button>
          <p class="progress-label">Teste 3 de 4</p>
        </div>

        <article class="card advanced-card">
          <h2 class="advanced-step-title">Anomaloscópio de Nagel (simulação)</h2>
          <p class="advanced-subtitle">
            Ajuste a mistura vermelho-verde e o brilho até aproximar o campo de referência.
          </p>
          <p class="advanced-subtitle">Condição ${nagelState.index + 1} de ${NAGEL_TRIALS.length}: ${trial.label}.</p>

          <div class="nagel-compare">
            <div class="nagel-patch-card">
              <p class="vision-label">Referência</p>
              <div class="nagel-patch" style="background-color: ${referenceColor};"></div>
            </div>
            <div class="nagel-patch-card">
              <p class="vision-label">Seu ajuste</p>
              <div class="nagel-patch" style="background-color: ${adjustedColor};"></div>
            </div>
          </div>

          <div class="nagel-sliders">
            <label class="slider-label" for="nagel-ratio">Mistura vermelho-verde: ${nagelState.ratio}</label>
            <input id="nagel-ratio" data-nagel-ratio type="range" min="0" max="100" value="${nagelState.ratio}" />

            <label class="slider-label" for="nagel-luminance">Brilho do amarelo: ${nagelState.luminance}</label>
            <input id="nagel-luminance" data-nagel-luminance type="range" min="0" max="100" value="${nagelState.luminance}" />
          </div>

          <div class="advanced-actions-row">
            <button class="btn btn-primary btn-small" type="button" data-action="nagel-confirm">
              Confirmar ajuste
            </button>
          </div>
        </article>
      </section>
    `;
  }

  function renderCambridgeTest() {
    const cambridgeState = state.advanced.cambridge;
    const trial = cambridgeState.trials[cambridgeState.index];

    if (!trial) {
      cambridgeState.result = evaluateCambridgeAnswers(cambridgeState.trials, cambridgeState.answers);
      state.advanced.report = buildComprehensiveReport(state.result, state.advanced);
      state.advanced.step = "summary";
      return renderAdvancedProtocol();
    }

    const axisLabel = trial.axis === "red-green" ? "eixo vermelho-verde" : "eixo azul-amarelo";
    const choicesMarkup = [1, 2, 3]
      .map((choice) => {
        const swatchColor = buildCambridgeChoiceColor(trial, choice);

        return `
          <button type="button" class="cambridge-choice" data-action="cambridge-answer" data-choice="${choice}">
            <span class="cambridge-dot" style="background-color: ${swatchColor};"></span>
            <span class="cambridge-choice-label">Opção ${choice}</span>
          </button>
        `;
      })
      .join("");

    return `
      <section class="page advanced-page">
        <div class="top-row">
          <button class="icon-btn" type="button" data-action="adv-cancel">Sair da bateria</button>
          <p class="progress-label">Teste 4 de 4</p>
        </div>

        <article class="card advanced-card">
          <h2 class="advanced-step-title">Cambridge Color Test (odd-one-out)</h2>
          <p class="advanced-subtitle">
            Selecione a opção que parece diferente das demais.
          </p>
          <p class="advanced-subtitle">Tentativa ${cambridgeState.index + 1} de ${cambridgeState.trials.length} (${axisLabel}).</p>

          <div class="cambridge-grid" role="group" aria-label="Opções do teste Cambridge">
            ${choicesMarkup}
          </div>
        </article>
      </section>
    `;
  }

  function renderAdvancedSummary() {
    const report = state.advanced.report || buildComprehensiveReport(state.result, state.advanced);
    const reportType = TYPE_META[report.type] || TYPE_META.normal;

    return `
      <section class="page advanced-page">
        <div class="top-row">
          <button class="icon-btn" type="button" data-action="advanced-back-result">Voltar</button>
          <button class="icon-btn" type="button" data-action="adv-restart">Refazer bateria</button>
        </div>

        <article class="card advanced-card advanced-summary-hero">
          <h1 class="advanced-title">Laudo Complementar</h1>
          <p class="advanced-subtitle">Tipo provável: <strong>${reportType.name}</strong></p>
          <p class="advanced-subtitle">Grau identificado: <strong>${report.levelLabel}</strong> (${Math.round(
      report.severityScore
    )}/100)</p>
          <p class="advanced-subtitle">${report.summary}</p>
          <p class="advanced-note">${report.recommendation}</p>
        </article>

        <section class="advanced-summary-grid">
          <article class="card advanced-metric-card">
            <h3>Farnsworth-Munsell</h3>
            <p>Erro eixo vermelho-verde: ${report.tests.fm.rgError}</p>
            <p>Erro eixo azul-amarelo: ${report.tests.fm.byError}</p>
          </article>

          <article class="card advanced-metric-card">
            <h3>Richmond HRR</h3>
            <p>Acertos: ${report.tests.hrr.correct} de ${HRR_CARDS.length}</p>
            <p>Padrão mais próximo: ${TYPE_META[report.tests.hrr.bestType].name}</p>
          </article>

          <article class="card advanced-metric-card">
            <h3>Nagel (simulado)</h3>
            <p>Desvio médio de mistura: ${report.tests.nagel.avgRatioDiff.toFixed(1)}</p>
            <p>Consistência dos ajustes: ${report.tests.nagel.consistency.toFixed(1)}</p>
          </article>

          <article class="card advanced-metric-card">
            <h3>Cambridge</h3>
            <p>Acerto geral: ${Math.round(report.tests.cambridge.score)}%</p>
            <p>Erros no eixo azul-amarelo: ${(report.tests.cambridge.byMissRate * 100).toFixed(0)}%</p>
          </article>
        </section>

        <div class="advanced-actions-row advanced-actions-stack">
          <button class="btn btn-primary" type="button" data-action="adv-open-dashboard">
            Ir para o painel de aprendizado
          </button>
          <button class="btn btn-muted" type="button" data-action="advanced-back-result">
            Voltar ao resultado do Ishihara
          </button>
        </div>
      </section>
    `;
  }

  function handleFmTileSelection(tileId) {
    if (!state.advanced || state.advanced.step !== "fm") {
      return;
    }

    const fmState = state.advanced.fm;
    const round = fmState.rounds[fmState.roundIndex];
    if (!round || !tileId || !round.tiles.some((tile) => tile.id === tileId)) {
      return;
    }

    const existingIndex = fmState.selected.indexOf(tileId);
    if (existingIndex >= 0) {
      fmState.selected.splice(existingIndex, 1);
    } else {
      fmState.selected.push(tileId);
    }

    fmState.message = "";
    render();
  }

  function resetFmRoundSelection() {
    if (!state.advanced || state.advanced.step !== "fm") {
      return;
    }

    state.advanced.fm.selected = [];
    state.advanced.fm.message = "";
    render();
  }

  function confirmFmRound() {
    if (!state.advanced || state.advanced.step !== "fm") {
      return;
    }

    const fmState = state.advanced.fm;
    const round = fmState.rounds[fmState.roundIndex];
    if (!round) {
      return;
    }

    if (fmState.selected.length !== round.tiles.length) {
      fmState.message = "Selecione todas as amostras antes de continuar.";
      render();
      return;
    }

    const rankById = new Map(round.tiles.map((tile) => [tile.id, tile.rank]));
    let orderError = 0;
    for (let index = 0; index < fmState.selected.length; index += 1) {
      const selectedId = fmState.selected[index];
      const expectedRank = rankById.get(selectedId) || index + 1;
      orderError += Math.abs(index + 1 - expectedRank);
    }

    fmState.errors[round.axis] = orderError;
    fmState.message = "";

    if (fmState.roundIndex < fmState.rounds.length - 1) {
      fmState.roundIndex += 1;
      fmState.selected = [];
      render();
      return;
    }

    fmState.result = evaluateFmErrors(
      Number(fmState.errors["red-green"] || 0),
      Number(fmState.errors["blue-yellow"] || 0)
    );

    state.advanced.step = "hrr";
    render();
  }

  function handleHrrAnswer(answer) {
    if (!state.advanced || state.advanced.step !== "hrr") {
      return;
    }

    if (!HRR_OPTIONS.some((option) => option.id === answer)) {
      return;
    }

    const hrrState = state.advanced.hrr;
    hrrState.answers.push(answer);

    if (hrrState.index < HRR_CARDS.length - 1) {
      hrrState.index += 1;
      render();
      return;
    }

    hrrState.index = HRR_CARDS.length;
    hrrState.result = evaluateHrrAnswers(hrrState.answers);
    state.advanced.step = "nagel";
    const firstTrial = NAGEL_TRIALS[0];
    if (firstTrial) {
      state.advanced.nagel.ratio = firstTrial.targetRatio;
      state.advanced.nagel.luminance = firstTrial.targetLuminance;
    }
    render();
  }

  function confirmNagelTrial() {
    if (!state.advanced || state.advanced.step !== "nagel") {
      return;
    }

    const nagelState = state.advanced.nagel;
    const trial = NAGEL_TRIALS[nagelState.index];
    if (!trial) {
      return;
    }

    nagelState.entries.push({
      trialId: trial.id,
      ratio: nagelState.ratio,
      luminance: nagelState.luminance,
      targetRatio: trial.targetRatio,
      targetLuminance: trial.targetLuminance,
    });

    if (nagelState.index < NAGEL_TRIALS.length - 1) {
      nagelState.index += 1;
      const nextTrial = NAGEL_TRIALS[nagelState.index];
      nagelState.ratio = nextTrial.targetRatio;
      nagelState.luminance = nextTrial.targetLuminance;
      render();
      return;
    }

    nagelState.index = NAGEL_TRIALS.length;
    nagelState.result = evaluateNagelEntries(nagelState.entries);
    state.advanced.step = "cambridge";
    render();
  }

  function handleCambridgeAnswer(choice) {
    if (!state.advanced || state.advanced.step !== "cambridge") {
      return;
    }

    if (!Number.isInteger(choice) || choice < 1 || choice > 3) {
      return;
    }

    const cambridgeState = state.advanced.cambridge;
    const trial = cambridgeState.trials[cambridgeState.index];
    if (!trial) {
      return;
    }

    cambridgeState.answers.push({
      trialId: trial.id,
      axis: trial.axis,
      choice,
      oddIndex: trial.oddIndex,
      delta: trial.delta,
    });

    if (cambridgeState.index < cambridgeState.trials.length - 1) {
      cambridgeState.index += 1;
      render();
      return;
    }

    cambridgeState.index = cambridgeState.trials.length;
    cambridgeState.result = evaluateCambridgeAnswers(cambridgeState.trials, cambridgeState.answers);
    state.advanced.report = buildComprehensiveReport(state.result, state.advanced);
    state.advanced.step = "summary";
    render();
  }

  function openDashboardFromAdvancedReport() {
    const report = state.advanced && state.advanced.report ? state.advanced.report : null;
    if (!report) {
      return;
    }

    if (isSelectableType(report.type)) {
      openDashboard(report.type, "result");
      return;
    }

    state.screen = "selector";
    render();
  }

  function createAdvancedState(typeHint) {
    const preparedRounds = FM_TEST_ROUNDS.map((round) => ({
      ...round,
      tiles: shuffleArray(round.tiles.map((tile) => ({ ...tile }))),
    }));

    const firstNagelTrial = NAGEL_TRIALS[0] || { targetRatio: 50, targetLuminance: 50 };

    return {
      step: "intro",
      typeHint: TYPE_META[typeHint] ? typeHint : "normal",
      fm: {
        roundIndex: 0,
        rounds: preparedRounds,
        selected: [],
        errors: {},
        result: null,
        message: "",
      },
      hrr: {
        index: 0,
        answers: [],
        result: null,
      },
      nagel: {
        index: 0,
        ratio: firstNagelTrial.targetRatio,
        luminance: firstNagelTrial.targetLuminance,
        entries: [],
        result: null,
      },
      cambridge: {
        index: 0,
        trials: createCambridgeTrials(),
        answers: [],
        result: null,
      },
      report: null,
    };
  }

  function createCambridgeTrials() {
    return CAMBRIDGE_TEMPLATE.map((template, index) => ({
      id: index + 1,
      axis: template.axis,
      delta: template.delta,
      oddIndex: randomInt(1, 3),
      base: randomInt(124, 148),
    }));
  }

  function evaluateFmErrors(rgError, byError) {
    const rgImpact = clamp(rgError * 8.2, 0, 100);
    const byImpact = clamp(byError * 8.2, 0, 100);

    return {
      rgError,
      byError,
      rgImpact,
      byImpact,
      totalImpact: (rgImpact + byImpact) / 2,
      score: clamp(100 - (rgImpact + byImpact) / 2, 0, 100),
    };
  }

  function evaluateHrrAnswers(answers) {
    let correct = 0;
    let errors = 0;
    let axisRedGreenErrors = 0;
    let axisBlueYellowErrors = 0;

    const patternScores = {
      normal: 0,
      protanopia: 0,
      deuteranopia: 0,
      tritanopia: 0,
    };

    for (let index = 0; index < HRR_CARDS.length; index += 1) {
      const card = HRR_CARDS[index];
      const answer = answers[index] || "none";

      if (answer === card.correct) {
        correct += 1;
        patternScores.normal += 1;
      } else {
        errors += 1;
        if (card.axis === "red-green") {
          axisRedGreenErrors += 1;
        } else if (card.axis === "blue-yellow") {
          axisBlueYellowErrors += 1;
        }
      }

      if (answer === card.simulated.protanopia) {
        patternScores.protanopia += 1;
      }

      if (answer === card.simulated.deuteranopia) {
        patternScores.deuteranopia += 1;
      }

      if (answer === card.simulated.tritanopia) {
        patternScores.tritanopia += 1;
      }
    }

    const rankedTypes = ["protanopia", "deuteranopia", "tritanopia"]
      .map((type) => ({ type, score: patternScores[type] }))
      .sort((a, b) => b.score - a.score);

    const bestType =
      patternScores.normal >= rankedTypes[0].score
        ? "normal"
        : rankedTypes[0].type;

    const axisRedGreenErrorRate = axisRedGreenErrors / 3;
    const axisBlueYellowErrorRate = axisBlueYellowErrors / 2;
    const totalErrorRate = errors / HRR_CARDS.length;

    return {
      correct,
      errors,
      bestType,
      axisRedGreenErrorRate,
      axisBlueYellowErrorRate,
      totalErrorRate,
      rgImpact: clamp(axisRedGreenErrorRate * 100, 0, 100),
      byImpact: clamp(axisBlueYellowErrorRate * 100, 0, 100),
      totalImpact: clamp(totalErrorRate * 100, 0, 100),
      score: clamp((correct / HRR_CARDS.length) * 100, 0, 100),
    };
  }

  function evaluateNagelEntries(entries) {
    if (!entries || !entries.length) {
      return {
        avgRatioDiff: 0,
        avgLuminanceDiff: 0,
        consistency: 0,
        rgImpact: 0,
        globalImpact: 0,
        score: 100,
      };
    }

    let ratioDiffSum = 0;
    let luminanceDiffSum = 0;
    const ratioValues = [];

    for (const entry of entries) {
      ratioDiffSum += Math.abs(entry.ratio - entry.targetRatio);
      luminanceDiffSum += Math.abs(entry.luminance - entry.targetLuminance);
      ratioValues.push(entry.ratio);
    }

    const avgRatioDiff = ratioDiffSum / entries.length;
    const avgLuminanceDiff = luminanceDiffSum / entries.length;
    const meanRatio = ratioValues.reduce((sum, value) => sum + value, 0) / ratioValues.length;
    const variance =
      ratioValues.reduce((sum, value) => sum + (value - meanRatio) * (value - meanRatio), 0) /
      ratioValues.length;
    const consistency = Math.sqrt(variance);

    const rgImpact = clamp(avgRatioDiff * 3 + consistency * 2, 0, 100);
    const globalImpact = clamp(avgRatioDiff * 2 + avgLuminanceDiff * 1.5 + consistency * 1.8, 0, 100);

    return {
      avgRatioDiff,
      avgLuminanceDiff,
      consistency,
      rgImpact,
      globalImpact,
      score: clamp(100 - globalImpact, 0, 100),
    };
  }

  function evaluateCambridgeAnswers(trials, answers) {
    const total = trials.length;
    let correct = 0;
    let rgTotal = 0;
    let byTotal = 0;
    let rgMisses = 0;
    let byMisses = 0;

    for (let index = 0; index < trials.length; index += 1) {
      const trial = trials[index];
      const answer = answers[index];
      const isCorrect = answer && answer.choice === trial.oddIndex;

      if (isCorrect) {
        correct += 1;
      }

      if (trial.axis === "red-green") {
        rgTotal += 1;
        if (!isCorrect) {
          rgMisses += 1;
        }
      }

      if (trial.axis === "blue-yellow") {
        byTotal += 1;
        if (!isCorrect) {
          byMisses += 1;
        }
      }
    }

    const rgMissRate = rgTotal ? rgMisses / rgTotal : 0;
    const byMissRate = byTotal ? byMisses / byTotal : 0;
    const totalMissRate = total ? (total - correct) / total : 0;
    const score = total ? (correct / total) * 100 : 0;

    return {
      correct,
      total,
      score,
      rgMissRate,
      byMissRate,
      totalMissRate,
      rgImpact: clamp(rgMissRate * 100, 0, 100),
      byImpact: clamp(byMissRate * 100, 0, 100),
      totalImpact: clamp(totalMissRate * 100, 0, 100),
    };
  }

  function buildComprehensiveReport(baseResult, advancedState) {
    const fallbackType = baseResult && TYPE_META[baseResult.type] ? baseResult.type : "normal";

    const fm = advancedState && advancedState.fm && advancedState.fm.result
      ? advancedState.fm.result
      : evaluateFmErrors(0, 0);

    const hrr = advancedState && advancedState.hrr && advancedState.hrr.result
      ? advancedState.hrr.result
      : evaluateHrrAnswers([]);

    const nagel = advancedState && advancedState.nagel && advancedState.nagel.result
      ? advancedState.nagel.result
      : evaluateNagelEntries([]);

    const cambridge = advancedState && advancedState.cambridge && advancedState.cambridge.result
      ? advancedState.cambridge.result
      : evaluateCambridgeAnswers([], []);

    const baseErrors = baseResult ? Number(baseResult.errors || 0) : 0;
    const typeScores = {
      normal: 0,
      protanopia: 0,
      deuteranopia: 0,
      tritanopia: 0,
      achromatopsia: 0,
    };

    if (fallbackType === "normal") {
      typeScores.normal += 6;
    } else {
      typeScores[fallbackType] += 7;
    }

    if (baseErrors >= 8) {
      typeScores.achromatopsia += 2;
    }

    if (fm.byImpact - fm.rgImpact >= 12) {
      typeScores.tritanopia += 2;
    }

    if (fm.rgImpact - fm.byImpact >= 12) {
      typeScores.protanopia += 1;
      typeScores.deuteranopia += 1;
    }

    if (hrr.bestType !== "normal") {
      typeScores[hrr.bestType] += 2;
    }

    if (hrr.axisBlueYellowErrorRate >= 0.5) {
      typeScores.tritanopia += 1;
    }

    if (hrr.axisRedGreenErrorRate >= 0.5) {
      typeScores.protanopia += 1;
      typeScores.deuteranopia += 1;
    }

    if (nagel.rgImpact >= 45) {
      typeScores.protanopia += 1;
      typeScores.deuteranopia += 1;
    }

    if (cambridge.byImpact - cambridge.rgImpact >= 15) {
      typeScores.tritanopia += 2;
    }

    if (cambridge.rgImpact - cambridge.byImpact >= 15) {
      typeScores.protanopia += 1;
      typeScores.deuteranopia += 1;
    }

    if (cambridge.totalMissRate >= 0.7) {
      typeScores.achromatopsia += 2;
    }

    const rankedTypes = Object.entries(typeScores).sort((a, b) => b[1] - a[1]);
    const topType = rankedTypes[0][0];
    const topScore = rankedTypes[0][1];
    const fallbackScore = typeScores[fallbackType] || 0;

    let finalType = fallbackType;

    if (fallbackType === "normal") {
      if (topType !== "normal" && topScore >= 7) {
        finalType = topType;
      }
    } else if (topType !== fallbackType && topScore - fallbackScore >= 3) {
      finalType = topType;
    }

    const baseImpact =
      fallbackType === "normal"
        ? clamp(baseErrors * 10, 0, 40)
        : clamp(baseErrors * 10 + 20, 0, 100);

    let severityScore;

    if (finalType === "tritanopia") {
      severityScore =
        baseImpact * 0.35 +
        fm.byImpact * 0.25 +
        hrr.byImpact * 0.2 +
        nagel.globalImpact * 0.05 +
        cambridge.byImpact * 0.15;
    } else if (finalType === "protanopia" || finalType === "deuteranopia") {
      severityScore =
        baseImpact * 0.35 +
        fm.rgImpact * 0.2 +
        hrr.rgImpact * 0.15 +
        nagel.rgImpact * 0.15 +
        cambridge.rgImpact * 0.15;
    } else if (finalType === "achromatopsia") {
      const combined = (fm.totalImpact + hrr.totalImpact + nagel.globalImpact + cambridge.totalImpact) / 4;
      severityScore = Math.max(baseImpact, combined, 78);
    } else {
      severityScore =
        baseImpact * 0.2 +
        fm.totalImpact * 0.25 +
        hrr.totalImpact * 0.2 +
        nagel.globalImpact * 0.15 +
        cambridge.totalImpact * 0.2;
      severityScore = Math.min(severityScore, 58);
    }

    severityScore = clamp(severityScore, 0, 100);
    const level = classifySeverityLevel(finalType, severityScore);

    const summary =
      finalType === "normal"
        ? "A bateria complementar não mostrou um padrão forte de deficiência cromática clinicamente relevante."
        : `A convergência entre os testes aponta para ${TYPE_META[finalType].name}, com intensidade ${level.label.toLowerCase()}.`;

    const recommendation =
      level.code === "severo"
        ? "Recomendação: procure avaliação oftalmológica especializada para confirmação e orientações de adaptação no dia a dia."
        : level.code === "moderado"
        ? "Recomendação: considere confirmação clínica e priorize recursos visuais com texto, ícones e contraste."
        : level.code === "leve"
        ? "Recomendação: mantenha monitoramento e use o painel de aprendizado para reforçar nomeação e contexto das cores."
        : "Recomendação: mantenha hábitos de acessibilidade visual preventiva em interfaces e materiais gráficos.";

    return {
      type: finalType,
      severityScore,
      levelCode: level.code,
      levelLabel: level.label,
      summary,
      recommendation,
      tests: {
        fm,
        hrr,
        nagel,
        cambridge,
      },
    };
  }

  function classifySeverityLevel(type, score) {
    if (type === "normal") {
      if (score < 20) {
        return { code: "ausente", label: "Ausente" };
      }

      if (score < 35) {
        return { code: "leve", label: "Traços leves" };
      }

      return { code: "moderado", label: "Suspeita moderada" };
    }

    if (type === "achromatopsia") {
      return { code: "severo", label: "Severo" };
    }

    if (score < 35) {
      return { code: "leve", label: "Leve" };
    }

    if (score < 65) {
      return { code: "moderado", label: "Moderado" };
    }

    return { code: "severo", label: "Severo" };
  }

  function buildNagelPatchColor(ratio, luminance) {
    const ratioFactor = clamp(ratio, 0, 100) / 100;
    const lumFactor = 0.6 + (clamp(luminance, 0, 100) / 100) * 0.8;

    const red = clamp(Math.round((40 + ratioFactor * 195) * lumFactor), 0, 255);
    const green = clamp(Math.round((40 + (1 - ratioFactor) * 195) * lumFactor), 0, 255);
    const blue = clamp(Math.round((45 + (0.25 + ratioFactor * 0.2) * 80) * lumFactor), 0, 255);

    return toRgb([red, green, blue]);
  }

  function buildCambridgeChoiceColor(trial, choice) {
    const isOdd = choice === trial.oddIndex;
    const delta = isOdd ? trial.delta : 0;
    const base = trial.base;

    if (trial.axis === "red-green") {
      return toRgb([
        clamp(base + delta, 0, 255),
        clamp(base - delta, 0, 255),
        clamp(base, 0, 255),
      ]);
    }

    return toRgb([
      clamp(base + delta, 0, 255),
      clamp(base + delta, 0, 255),
      clamp(base - delta, 0, 255),
    ]);
  }

  function startQuiz() {
    state.screen = "quiz";
    state.currentPlate = 0;
    state.answers = [];
    state.quizInput = "";
    state.quizError = "";
    state.result = null;
    state.advanced = createAdvancedState(null);
    render();
  }

  function handleQuizSubmit() {
    const answer = normalizeAnswer(state.quizInput);
    if (answer === null) {
      state.quizError = "Digite um número ou use o botão 'Não vejo número'.";
      render();
      return;
    }

    commitAnswer(answer);
  }

  function commitAnswer(answer) {
    const plate = ISHIHARA_PLATES[state.currentPlate];
    if (!plate) {
      return;
    }

    state.answers.push({
      plateId: plate.id,
      userAnswer: answer,
      expectedAnswer: plate.correct,
    });

    const isLast = state.currentPlate >= ISHIHARA_PLATES.length - 1;
    if (!isLast) {
      state.currentPlate += 1;
      state.quizInput = "";
      state.quizError = "";
      render();
      return;
    }

    const result = classifyAnswers(state.answers);
    state.result = result;
    state.screen = "result";
    render();
  }

  function openDashboard(type, origin) {
    if (!isSelectableType(type)) {
      return;
    }

    state.selectedType = type;
    state.dashboardOrigin = origin;
    if (!state.selectedColorId || !COLORS_BY_ID.has(state.selectedColorId)) {
      state.selectedColorId = DEFAULT_COLOR_ID;
    }
    state.screen = "dashboard";
    render();
  }

  function classifyAnswers(answerEntries) {
    const answerMap = new Map();
    for (const entry of answerEntries) {
      answerMap.set(entry.plateId, normalizeAnswer(entry.userAnswer));
    }

    let errors = 0;
    let errorsBlueYellow = 0;
    let errorsRedGreen = 0;
    let errorsProtanSpecific = 0;
    let errorsDeutanSpecific = 0;

    const details = [];

    for (const plate of ISHIHARA_PLATES) {
      const userAnswer = answerMap.has(plate.id) ? answerMap.get(plate.id) : null;
      const correctAnswer = normalizeAnswer(plate.correct);
      const isCorrect = userAnswer === correctAnswer;

      if (!isCorrect) {
        errors += 1;

        if (plate.axis === "blue-yellow") {
          errorsBlueYellow += 1;
        }

        if (plate.axis === "red-green") {
          errorsRedGreen += 1;
        }

        if (plate.category === "protan-specific") {
          errorsProtanSpecific += 1;
        }

        if (plate.category === "deutan-specific") {
          errorsDeutanSpecific += 1;
        }
      }

      details.push({
        plateId: plate.id,
        userAnswer,
        correctAnswer,
        isCorrect,
      });
    }

    const pattern = calculatePatternScores(answerMap);

    let detectedType = "normal";
    let confidence = "baixa";
    let reasoning = "Resultado inconclusivo.";

    if (errors <= 1) {
      detectedType = "normal";
      confidence = errors === 0 ? "alta" : "media";
      reasoning =
        errors === 0
          ? "Sem erros relevantes no quiz. A percepção cromática ficou dentro do esperado."
          : "Houve poucos erros e o padrão geral permanece compatível com visão normal.";
    } else if (errors >= 8) {
      detectedType = "achromatopsia";
      confidence = errors >= 9 ? "alta" : "media";
      reasoning =
        "A quantidade de erros foi muito alta e distribuiu-se por múltiplas categorias de placa.";
    } else if (errorsBlueYellow >= 1 && errorsRedGreen <= 1) {
      detectedType = "tritanopia";
      confidence = confidenceFromPattern(pattern, "tritanopia");
      reasoning =
        "O padrão mostrou alteração principal no eixo azul-amarelo, com poucos desvios em vermelho-verde.";
    } else if (errorsProtanSpecific > errorsDeutanSpecific) {
      detectedType = "protanopia";
      confidence = confidenceFromPattern(pattern, "protanopia");
      reasoning = "As placas protan-específicas tiveram mais desvios que as deutan-específicas.";
    } else if (errorsDeutanSpecific > errorsProtanSpecific) {
      detectedType = "deuteranopia";
      confidence = confidenceFromPattern(pattern, "deuteranopia");
      reasoning = "As placas deutan-específicas tiveram mais desvios que as protan-específicas.";
    } else {
      detectedType = pattern.bestType;
      confidence = confidenceFromPattern(pattern, detectedType);
      reasoning =
        "Houve empate nos critérios específicos. Foi aplicado desempate por semelhança com padrões esperados.";
    }

    if (!TYPE_META[detectedType]) {
      detectedType = "normal";
      confidence = "baixa";
      reasoning = "Não foi possível identificar um padrão claro para classificação.";
    }

    return {
      type: detectedType,
      confidence,
      score: ISHIHARA_PLATES.length - errors,
      errors,
      details,
      reasoning,
      stats: {
        errorsBlueYellow,
        errorsRedGreen,
        errorsProtanSpecific,
        errorsDeutanSpecific,
      },
    };
  }

  function calculatePatternScores(answerMap) {
    const candidates = ["protanopia", "deuteranopia", "tritanopia"];
    const scoreList = [];

    for (const candidate of candidates) {
      let mismatch = 0;
      let matches = 0;

      for (const plate of ISHIHARA_PLATES) {
        const expected = normalizeAnswer(plate.simulated[candidate]);
        const user = answerMap.has(plate.id) ? answerMap.get(plate.id) : null;

        if (user === expected) {
          matches += 1;
        } else {
          mismatch += 1;
        }
      }

      scoreList.push({
        type: candidate,
        mismatch,
        matches,
      });
    }

    scoreList.sort((a, b) => a.mismatch - b.mismatch || b.matches - a.matches);

    return {
      bestType: scoreList[0].type,
      margin: scoreList[1] ? scoreList[1].mismatch - scoreList[0].mismatch : 0,
      scores: scoreList,
    };
  }

  function confidenceFromPattern(pattern, type) {
    if (!pattern || !pattern.scores) {
      return "baixa";
    }

    const index = pattern.scores.findIndex((item) => item.type === type);
    if (index !== 0) {
      return "baixa";
    }

    const margin = pattern.margin;
    if (margin >= 3) {
      return "alta";
    }

    if (margin >= 1) {
      return "media";
    }

    return "baixa";
  }

  function drawCurrentPlate() {
    const plate = ISHIHARA_PLATES[state.currentPlate];
    const canvas = app.querySelector("[data-plate-canvas]");

    if (!plate || !(canvas instanceof HTMLCanvasElement)) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const cssSize = 260;
    const dpr = Math.max(1, window.devicePixelRatio || 1);

    canvas.width = Math.floor(cssSize * dpr);
    canvas.height = Math.floor(cssSize * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssSize, cssSize);

    const centerX = cssSize / 2;
    const centerY = cssSize / 2;
    const radius = cssSize / 2 - 6;

    ctx.fillStyle = toRgb(plate.bgColor);
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fill();

    const points = getPlatePoints(plate, cssSize, centerX, centerY, radius);
    for (const point of points) {
      ctx.fillStyle = toRgb(point.color);
      ctx.beginPath();
      ctx.arc(point.x, point.y, point.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "rgb(0 0 0 / 0.08)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  function getPlatePoints(plate, size, centerX, centerY, radius) {
    if (plateCache.has(plate.id)) {
      return plateCache.get(plate.id);
    }

    const numberMask = createNumberMask(plate.correct, centerX, centerY, radius);
    const points = [];

    const targetCount = 620;
    const maxAttempts = 26000;
    let attempts = 0;

    while (points.length < targetCount && attempts < maxAttempts) {
      attempts += 1;

      const angle = Math.random() * Math.PI * 2;
      const radial = Math.sqrt(Math.random()) * radius;
      const x = centerX + Math.cos(angle) * radial;
      const y = centerY + Math.sin(angle) * radial;
      const pointRadius = randomBetween(2.7, 6.2);

      if (distance(x, y, centerX, centerY) + pointRadius > radius) {
        continue;
      }

      let overlaps = false;
      for (let i = 0; i < points.length; i += 1) {
        const point = points[i];
        const minDistance = (point.r + pointRadius) * 0.82;
        const dx = point.x - x;
        const dy = point.y - y;

        if (dx * dx + dy * dy < minDistance * minDistance) {
          overlaps = true;
          break;
        }
      }

      if (overlaps) {
        continue;
      }

      const isNumberPoint = numberMask(x, y);
      const baseColor = isNumberPoint ? plate.numberColor : plate.bgColor;
      const pointColor = jitterColor(baseColor, 25);

      points.push({
        x,
        y,
        r: pointRadius,
        color: pointColor,
      });
    }

    // Add a few tiny points for visual texture and slight randomness.
    for (let i = 0; i < 40; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const radial = Math.sqrt(Math.random()) * (radius - 3);
      const x = centerX + Math.cos(angle) * radial;
      const y = centerY + Math.sin(angle) * radial;
      const baseColor = numberMask(x, y) ? plate.numberColor : plate.bgColor;

      points.push({
        x,
        y,
        r: randomBetween(1.4, 2.3),
        color: jitterColor(baseColor, 28),
      });
    }

    plateCache.set(plate.id, points);
    return points;
  }

  function createNumberMask(value, centerX, centerY, radius) {
    const chars = String(value)
      .split("")
      .filter((char) => DIGIT_BITMAPS[char]);

    const charWidth = 5;
    const charHeight = 7;
    const spacing = 1;
    const totalCols = chars.length * charWidth + Math.max(0, chars.length - 1) * spacing;

    const scale = Math.max(
      8,
      Math.floor(Math.min((radius * 1.08) / Math.max(1, totalCols), (radius * 0.9) / charHeight))
    );

    const width = totalCols * scale;
    const height = charHeight * scale;
    const offsetX = centerX - width / 2;
    const offsetY = centerY - height / 2;

    const matrix = Array.from({ length: charHeight }, () => Array(totalCols).fill(false));

    let columnCursor = 0;
    for (let index = 0; index < chars.length; index += 1) {
      const bitmap = DIGIT_BITMAPS[chars[index]];

      for (let row = 0; row < charHeight; row += 1) {
        for (let col = 0; col < charWidth; col += 1) {
          if (bitmap[row][col] === "1") {
            matrix[row][columnCursor + col] = true;
          }
        }
      }

      columnCursor += charWidth;
      if (index < chars.length - 1) {
        columnCursor += spacing;
      }
    }

    return (x, y) => {
      const col = Math.floor((x - offsetX) / scale);
      const row = Math.floor((y - offsetY) / scale);

      if (col < 0 || row < 0 || col >= totalCols || row >= charHeight) {
        return false;
      }

      if (!matrix[row][col]) {
        return false;
      }

      const cellX = (x - offsetX) / scale - col;
      const cellY = (y - offsetY) / scale - row;
      const edge = Math.min(cellX, 1 - cellX, cellY, 1 - cellY);

      if (edge < 0.16 && Math.random() < 0.28) {
        return false;
      }

      return true;
    };
  }

  function buildColorLearning(type, color, confusions) {
    if (!color) {
      return {
        summary: "Selecione uma cor para comparar visão padrão e visão simulada.",
        anchor: "Use nome e código hexadecimal como referência fixa.",
        cues: [
          "Compare lado a lado antes de tomar decisão por cor.",
          "Combine cor com texto, ícone e posição.",
          "Treine em ambientes com iluminação diferente.",
        ],
        examples: [
          {
            title: "Treino inicial",
            text: "Escolha uma cor no catálogo para ativar dicas práticas.",
          },
        ],
      };
    }

    const category = color.categoryName;
    const firstConfusion = confusions && confusions.length ? confusions[0].color : null;

    if (type === "protanopia") {
      return {
        summary:
          category === "Vermelhos" || category === "Rosas"
            ? `${color.name} pertence a uma faixa que costuma perder contraste na protanopia.`
            : `${color.name} pode aproximar-se de tons terrosos quando o eixo vermelho está reduzido.`,
        anchor: "Priorize brilho, contexto e identificadores escritos quando houver dúvida.",
        cues: [
          "Tons de vermelho podem escurecer e ficar próximos de marrom, verde escuro ou cinza.",
          "Em sinalização, nunca dependa apenas da cor: use ícones e posição.",
          "Memorize o nome junto do código hexadecimal para ganhar referência estável.",
          firstConfusion
            ? `${color.name} pode lembrar ${firstConfusion.name} para você em alguns cenários.`
            : "Compare sempre com uma segunda cor de referência no painel.",
        ],
        examples: [
          {
            title: "Trânsito e status",
            text: "No semáforo, use a posição da luz (topo/meio/base) em vez de confiar só no tom.",
          },
          {
            title: "Roupas",
            text: "Vermelho escuro pode parecer marrom. Cheque etiqueta e compare com uma peça branca ao lado.",
          },
          {
            title: "Gráficos e dashboards",
            text: "Se um gráfico usa vermelho/verde, prefira legenda textual e símbolos para evitar ambiguidade.",
          },
        ],
      };
    }

    if (type === "deuteranopia") {
      return {
        summary:
          category === "Verdes" || category === "Vermelhos"
            ? `${color.name} está em uma faixa com alta chance de confusão entre verde e vermelho.`
            : `${color.name} pode sofrer mudança de leitura por causa da compressão no eixo verde-vermelho.`,
        anchor: "Diferencie por contexto de uso e luminosidade antes de nomear a cor.",
        cues: [
          "Vermelhos e verdes podem convergir em tons parecidos no cotidiano.",
          "Em apps, use configurações com labels de texto para status positivo/negativo.",
          "Compare duas superfícies adjacentes para perceber qual é mais clara ou escura.",
          firstConfusion
            ? `${color.name} pode se aproximar visualmente de ${firstConfusion.name} na simulação.`
            : "Use o catálogo para treinar pares semelhantes e reduzir erro.",
        ],
        examples: [
          {
            title: "Interfaces e alertas",
            text: "Botões de erro/sucesso devem ser lidos junto de ícones e texto, não apenas por cor.",
          },
          {
            title: "Alimentos",
            text: "Frutas verdes e maduras podem confundir em certas luzes; use textura e firmeza como apoio.",
          },
          {
            title: "Organização pessoal",
            text: "Em etiquetas coloridas, acrescente siglas escritas (ex: URG, OK, REV) para diferenciar rápido.",
          },
        ],
      };
    }

    if (type === "tritanopia") {
      return {
        summary:
          category === "Azuis" || category === "Amarelos"
            ? `${color.name} está no eixo azul-amarelo, onde a tritanopia costuma gerar mais semelhanças visuais.`
            : `${color.name} pode mudar de aparência porque a referência azul-amarela afeta a leitura global da paleta.`,
        anchor: "Treine primeiro por brilho e contexto do objeto; depois confirme pelo nome da cor.",
        cues: [
          "Azuis e amarelos podem ficar próximos. O matiz isolado nem sempre é suficiente.",
          "Use contraste de luminosidade: amarelos reais tendem a parecer mais claros que azuis profundos.",
          "Em tela, ative legenda/rótulo para não depender só da cor em mapas e gráficos.",
          "Teste a mesma cor em luz natural e luz interna, pois a diferença percebida pode mudar.",
          firstConfusion
            ? `${color.name} pode lembrar ${firstConfusion.name}; valide por contexto antes de decidir.`
            : "Quando duas cores parecerem iguais, confirme por rótulo e posição no ambiente.",
        ],
        examples: [
          {
            title: "Embalagens e rótulos",
            text: "Tampas azuis e amarelas podem parecer muito parecidas. Use nome do produto e posição fixa na prateleira.",
          },
          {
            title: "Roupas no dia a dia",
            text: "Azul marinho pode aproximar de preto/cinza. Compare a peça ao lado de branco para avaliar contraste.",
          },
          {
            title: "Alimentos",
            text: "Em frutas amarelas, combine cor com textura, manchas e firmeza para avaliar maturação.",
          },
        ],
      };
    }

    if (type === "achromatopsia") {
      return {
        summary: `Na simulação, ${color.name} é percebida principalmente por luminosidade, com pouca informação de matiz.`,
        anchor: "Use diferença de claro/escuro, textura e rótulos como referência principal.",
        cues: [
          "Priorize contraste de brilho entre objetos para separar elementos visuais.",
          "Evite depender de paletas coloridas sem apoio textual.",
          "Sempre que possível, configure apps com ícones e nomes visíveis.",
          "Organize itens por formato e posição fixa para reduzir ambiguidades.",
        ],
        examples: [
          {
            title: "Documentos e gráficos",
            text: "Prefira estilos com padrões (tracejado, pontos) além de cores para separar informações.",
          },
          {
            title: "Roupa e objetos",
            text: "Separe por etiquetas e categorias escritas para facilitar escolha rápida no dia a dia.",
          },
          {
            title: "Sinalização",
            text: "Use símbolos e formato da placa como sinal principal, não o tom da cor.",
          },
        ],
      };
    }

    return {
      summary: `Comparação de referência para a cor ${color.name}.`,
      anchor: "Associe a cor ao nome, código hexadecimal e contexto de uso.",
      cues: [
        "Use o painel para comparar cores lado a lado.",
        "Evite decidir por cor sem apoio textual.",
        "Treine em diferentes iluminações para fixar repertório.",
      ],
      examples: [
        {
          title: "Treino de nomenclatura",
          text: "Leia o nome da cor e repita comparando com a simulação para fixar a associação.",
        },
        {
          title: "Organização pessoal",
          text: "Use etiquetas escritas em objetos e cabos com cores próximas.",
        },
        {
          title: "Aplicativos",
          text: "Ative opções de acessibilidade que adicionam ícones e texto a estados de cor.",
        },
      ],
    };
  }

  function findConfusableColors(type, color, limit) {
    if (!color || type === "normal") {
      return [];
    }

    const matrix = CVD_MATRICES[type];
    if (!matrix) {
      return [];
    }

    const sourceRgb = hexToRgb(color.hex);
    if (!sourceRgb) {
      return [];
    }

    const sourceSimulated = applyCvdMatrix(sourceRgb, matrix);
    const rankedPairs = [];

    for (const candidate of ALL_COLORS) {
      if (candidate.id === color.id) {
        continue;
      }

      const candidateRgb = hexToRgb(candidate.hex);
      if (!candidateRgb) {
        continue;
      }

      const candidateSimulated = applyCvdMatrix(candidateRgb, matrix);

      rankedPairs.push({
        color: candidate,
        simulatedDistance: rgbDistance(sourceSimulated, candidateSimulated),
        realDistance: rgbDistance(sourceRgb, candidateRgb),
      });
    }

    rankedPairs.sort(
      (a, b) => a.simulatedDistance - b.simulatedDistance || b.realDistance - a.realDistance
    );

    return rankedPairs.slice(0, Math.max(1, Number(limit) || 3));
  }

  function buildConfusionCue(type, sourceColor, candidateColor) {
    const sourceRgb = hexToRgb(sourceColor.hex);
    const candidateRgb = hexToRgb(candidateColor.hex);

    if (!sourceRgb || !candidateRgb) {
      return "Use rótulo e contexto para confirmar a diferença entre as cores.";
    }

    const sourceLuminance = relativeLuminance(sourceRgb);
    const candidateLuminance = relativeLuminance(candidateRgb);
    const luminanceDelta = Math.abs(sourceLuminance - candidateLuminance);

    if (luminanceDelta >= 0.2) {
      const brighterColor = sourceLuminance > candidateLuminance ? sourceColor.name : candidateColor.name;
      return `${brighterColor} tende a parecer mais clara; use brilho e sombra para diferenciar.`;
    }

    if (sourceColor.categoryName !== candidateColor.categoryName) {
      const sourceHint = contextHintForCategory(sourceColor.categoryName);
      const candidateHint = contextHintForCategory(candidateColor.categoryName);
      return `Use contexto de uso: ${sourceColor.name} aparece mais em ${sourceHint}, enquanto ${candidateColor.name} aparece em ${candidateHint}.`;
    }

    if (type === "tritanopia") {
      return "Na tritanopia, compare em luz natural e luz interna: o eixo azul-amarelo muda bastante com a iluminação.";
    }

    return "Quando parecerem iguais, confirme por legenda, ícone ou código hexadecimal.";
  }

  function contextHintForCategory(categoryName) {
    if (!categoryName) {
      return "objetos com referência textual";
    }

    return CATEGORY_CONTEXT_HINTS[categoryName] || "objetos com referência textual";
  }

  function hexToRgb(hex) {
    if (typeof hex !== "string") {
      return null;
    }

    const normalized = hex.replace("#", "").trim();
    if (!/^[\da-fA-F]{6}$/.test(normalized)) {
      return null;
    }

    return [
      Number.parseInt(normalized.slice(0, 2), 16),
      Number.parseInt(normalized.slice(2, 4), 16),
      Number.parseInt(normalized.slice(4, 6), 16),
    ];
  }

  function applyCvdMatrix(rgb, matrix) {
    const red = rgb[0];
    const green = rgb[1];
    const blue = rgb[2];

    return [
      clamp(Math.round(matrix[0][0] * red + matrix[0][1] * green + matrix[0][2] * blue), 0, 255),
      clamp(Math.round(matrix[1][0] * red + matrix[1][1] * green + matrix[1][2] * blue), 0, 255),
      clamp(Math.round(matrix[2][0] * red + matrix[2][1] * green + matrix[2][2] * blue), 0, 255),
    ];
  }

  function rgbDistance(a, b) {
    const dr = a[0] - b[0];
    const dg = a[1] - b[1];
    const db = a[2] - b[2];

    return Math.sqrt(dr * dr + dg * dg + db * db);
  }

  function relativeLuminance(rgb) {
    const linearRgb = rgb.map((channel) => {
      const normalized = channel / 255;
      if (normalized <= 0.03928) {
        return normalized / 12.92;
      }

      return Math.pow((normalized + 0.055) / 1.055, 2.4);
    });

    return linearRgb[0] * 0.2126 + linearRgb[1] * 0.7152 + linearRgb[2] * 0.0722;
  }

  function focusQuizInput() {
    const input = app.querySelector("[data-quiz-input]");
    if (input instanceof HTMLInputElement) {
      input.focus();
    }
  }

  function isSelectableType(type) {
    return typeof type === "string" && SELECTABLE_TYPES.includes(type);
  }

  function confidenceClass(confidence) {
    if (confidence === "alta") {
      return "high";
    }

    if (confidence === "media") {
      return "medium";
    }

    return "low";
  }

  function formatConfidence(confidence) {
    if (confidence === "alta") {
      return "ALTA";
    }

    if (confidence === "media") {
      return "MÉDIA";
    }

    return "BAIXA";
  }

  function formatAnswer(answer) {
    if (answer === null || answer === undefined || answer === "") {
      return "Não viu número";
    }

    return String(answer);
  }

  function normalizeAnswer(answer) {
    if (answer === null || answer === undefined) {
      return null;
    }

    const value = String(answer).trim();
    if (!value) {
      return null;
    }

    const parsed = Number.parseInt(value, 10);
    if (!Number.isFinite(parsed)) {
      return null;
    }

    return String(parsed);
  }

  function jitterColor(baseColor, amount) {
    return [
      clamp(Math.round(baseColor[0] + randomBetween(-amount, amount)), 0, 255),
      clamp(Math.round(baseColor[1] + randomBetween(-amount, amount)), 0, 255),
      clamp(Math.round(baseColor[2] + randomBetween(-amount, amount)), 0, 255),
    ];
  }

  function toRgb(rgbValues) {
    return `rgb(${rgbValues[0]} ${rgbValues[1]} ${rgbValues[2]})`;
  }

  function randomInt(min, max) {
    const lower = Math.ceil(min);
    const upper = Math.floor(max);
    return Math.floor(Math.random() * (upper - lower + 1)) + lower;
  }

  function shuffleArray(items) {
    const copy = items.slice();
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swapIndex = randomInt(0, index);
      const current = copy[index];
      copy[index] = copy[swapIndex];
      copy[swapIndex] = current;
    }
    return copy;
  }

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function distance(ax, ay, bx, by) {
    const dx = ax - bx;
    const dy = ay - by;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  render();
})();
