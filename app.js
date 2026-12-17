const STORAGE_KEY = "larosaliacode_progress_v2";
const LEGACY_KEY = "larosaliacode_progress_v1";
const CURRICULUM = window.CURRICULUM || [];
const SIM_BANK = window.SIMULACRO_QUESTIONS || [];
const SUPUESTOS = window.SUPUESTOS_PRACTICOS || [];
const CHEATS = window.CHEATSHEETS || { languages: [], platforms: [], glossary: [] };
const UNBLOCKER = window.LANGUAGE_UNBLOCKER || { siblings: [], symbols: [], rosetta: [] };
const ILLUSTRATIONS = window.LESSON_ILLUSTRATIONS || {};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        currentIndex: parsed.currentIndex < CURRICULUM.length ? parsed.currentIndex : 0,
        completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
        quizPassedIds: Array.isArray(parsed.quizPassedIds) ? parsed.quizPassedIds : [],
        codePassedIds: Array.isArray(parsed.codePassedIds) ? parsed.codePassedIds : [],
        points: Number(parsed.points) || 0,
        bestSimScore: parsed.bestSimScore ?? null
      };
    }
  } catch (_) {}
  return {
    currentIndex: 0,
    completedIds: [],
    quizPassedIds: [],
    codePassedIds: [],
    points: 0,
    bestSimScore: null
  };
}

let state = loadState();
let currentView = "study";
let searchQuery = "";
let typingTimer = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const el = {
  mainLayout: document.getElementById("main-layout"),
  sidebar: document.getElementById("sidebar"),
  lessonList: document.getElementById("lesson-list"),
  lessonSearch: document.getElementById("lesson-search"),
  sidebarSimCta: document.getElementById("sidebar-sim-cta"),
  navUnblockBtn: document.getElementById("nav-unblock-btn"),
  navStudyBtn: document.getElementById("nav-study-btn"),
  navCheatsBtn: document.getElementById("nav-cheats-btn"),
  navSimBtn: document.getElementById("nav-sim-btn"),
  navLessonsPill: document.getElementById("nav-lessons-pill"),
  progressLabel: document.getElementById("progress-label"),
  progressFill: document.getElementById("progress-fill"),
  xpBadge: document.getElementById("xp-badge"),
  resetProgressBtn: document.getElementById("reset-progress-btn"),
  lessonWorkspace: document.getElementById("lesson-workspace"),
  unblockPanel: document.getElementById("unblock-panel"),
  cheatsPanel: document.getElementById("cheats-panel"),
  simPanel: document.getElementById("sim-panel"),
  lessonModule: document.getElementById("lesson-module"),
  lessonLangPill: document.getElementById("lesson-lang-pill"),
  lessonTitle: document.getElementById("lesson-title"),
  lessonAnalogy: document.getElementById("lesson-analogy"),
  lessonIllustration: document.getElementById("lesson-illustration"),
  lessonExplanation: document.getElementById("lesson-explanation"),
  examTermWrap: document.getElementById("exam-term-wrap"),
  examTermBtn: document.getElementById("exam-term-btn"),
  examTermBox: document.getElementById("exam-term-box"),
  exampleBlock: document.getElementById("example-block"),
  exampleFilename: document.getElementById("example-filename"),
  exampleCode: document.getElementById("example-code"),
  translateExampleBtn: document.getElementById("translate-example-btn"),
  exampleTranslation: document.getElementById("example-translation"),
  copyExampleBtn: document.getElementById("copy-example-btn"),
  examTrapsBox: document.getElementById("exam-traps-box"),
  examTrapsList: document.getElementById("exam-traps-list"),
  toggleCompleteBtn: document.getElementById("toggle-complete-btn"),
  toggleCompleteIcon: document.getElementById("toggle-complete-icon"),
  toggleCompleteText: document.getElementById("toggle-complete-text"),
  prevLessonTop: document.getElementById("prev-lesson-top"),
  nextLessonTop: document.getElementById("next-lesson-top"),
  quizStatus: document.getElementById("quiz-status"),
  quizQuestion: document.getElementById("quiz-question"),
  quizOptions: document.getElementById("quiz-options"),
  quizFeedback: document.getElementById("quiz-feedback"),
  codeStatus: document.getElementById("code-status"),
  practicePrompt: document.getElementById("practice-prompt"),
  editorLang: document.getElementById("editor-lang"),
  lineNumbers: document.getElementById("line-numbers"),
  codeEditor: document.getElementById("code-editor"),
  consoleOutput: document.getElementById("console-output"),
  practiceFeedback: document.getElementById("practice-feedback"),
  runBtn: document.getElementById("run-btn"),
  hintBtn: document.getElementById("hint-btn"),
  solveBtn: document.getElementById("solve-btn"),
  resetCodeBtn: document.getElementById("reset-code-btn"),
  prevLessonBtn: document.getElementById("prev-lesson-btn"),
  nextLessonBtn: document.getElementById("next-lesson-btn")
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatRichText(str) {
  const codeSlots = [];
  const escaped = escapeHtml(str).replace(/`([^`]+)`/g, (_, code) => {
    const idx = codeSlots.length;
    codeSlots.push(`<code class="inline-code">${code}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });
  const formatted = escaped
    .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^\w*])\*(?!\s)([^*\n]+?)(?<!\s)\*(?!\*)/g, "$1<em>$2</em>");
  return formatted.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeSlots[Number(idx)]);
}

function highlightCode(raw) {
  const escaped = escapeHtml(raw);
  const tokenRegex =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(@[A-Za-z_]\w*|\[Authorize[^\]]*\]|\[HttpPost\]|\[ValidateAntiForgeryToken\])|\b(import|package|using|namespace|class|struct|interface|enum|record|extends|implements|public|private|protected|internal|static|final|sealed|virtual|override|abstract|void|return|new|delete|malloc|free|sizeof|const|readonly|if|else|switch|case|default|break|continue|for|while|do|try|catch|finally|throw|throws|template|typename|this|super|base|var|await|async|true|false|null|nullptr)\b|\b(int|long|short|byte|float|double|char|boolean|bool|String|string|Object|List|ArrayList|HashSet|HashMap|Dictionary|DbSet|DbContext|HttpServlet|IActionResult|SqlCommand|SqlConnection)\b|\b(\d+(?:\.\d+)?f?)\b/g;

  return escaped.replace(tokenRegex, (match, com, str, ann, kw, type, num) => {
    if (com) return `<span class="tok-com">${com}</span>`;
    if (str) return `<span class="tok-str">${str}</span>`;
    if (ann) return `<span class="tok-ann">${ann}</span>`;
    if (kw) return `<span class="tok-kw">${kw}</span>`;
    if (type) return `<span class="tok-type">${type}</span>`;
    if (num) return `<span class="tok-num">${num}</span>`;
    return match;
  });
}

function updateLineNumbers() {
  const lines = el.codeEditor.value.split("\n").length;
  const nums = [];
  for (let i = 1; i <= lines; i++) nums.push(i);
  el.lineNumbers.textContent = nums.join("\n");
}

function showFeedback(target, type, text) {
  target.className = `feedback ${type}`;
  target.innerHTML = formatRichText(text);
}

function hideFeedback(target) {
  target.className = "feedback hidden";
  target.textContent = "";
}

function recalcPoints() {
  state.points = CURRICULUM.reduce(
    (acc, l) => (state.completedIds.includes(l.id) ? acc + (l.points || 20) : acc),
    0
  );
}

function toggleLessonCheck(lessonId) {
  const idx = state.completedIds.indexOf(lessonId);
  if (idx >= 0) {
    state.completedIds.splice(idx, 1);
  } else {
    state.completedIds.push(lessonId);
  }
  recalcPoints();
  saveState();
  updateStats();
  renderSidebar();
  updateCompleteToggleUI();
}

function updateStats() {
  const total = CURRICULUM.length;
  const done = state.completedIds.length;
  el.progressLabel.textContent = `${done} / ${total} completadas`;
  el.progressFill.style.width = total ? `${Math.round((done / total) * 100)}%` : "0%";
  el.xpBadge.textContent = `${state.points} XP`;
  if (el.navLessonsPill) el.navLessonsPill.textContent = `${done}/${total}`;
}

function explainSingleLine(rawLine) {
  const line = rawLine.trim();
  if (!line) return null;
  if (/^\/\//.test(line) || /^\/\*/.test(line) || /^\*/.test(line)) {
    return "Es una nota escrita para ti (el ordenador se la salta por completo).";
  }
  if (/^[{}]+$/.test(line) || line === "};") {
    return "Cierra la cajita o bloque que abrimos unas líneas arriba.";
  }
  if (/^#include/.test(line)) {
    return "Abre una caja de herramientas ya hecha de C/C++ para poder usar sus piezas aquí.";
  }
  if (/^using\s+namespace\s+std/.test(line)) {
    return "Atajo para no tener que escribir 'std::' delante de cada herramienta estándar de C++.";
  }
  if (/^(import|using)\s+/.test(line)) {
    return "Trae herramientas que ya fabricó otro programador para no empezar de cero.";
  }
  if (/^package\s+/.test(line)) {
    return "Dice en qué carpeta del proyecto vive este archivo Java.";
  }
  if (/^@(WebServlet|Path|Route)|^\[Route/.test(line)) {
    return "Pone un cartel en la puerta con la dirección web (URL) que atiende este código.";
  }
  if (/^@(GET|POST|PUT|DELETE)|^\[Http(Get|Post|Put|Delete)/.test(line)) {
    return "Indica qué acción del cliente activa este código (pedir datos, enviar, borrar...).";
  }
  if (/^@Entity/.test(line)) {
    return "Pegatina mágica: avisa a Java de que esta ficha corresponde a una tabla de la base de datos.";
  }
  if (/^@Id/.test(line)) {
    return "Señala cuál es el DNI único de cada fila (la clave primaria).";
  }
  if (/^@(NotNull|Size|Email|Valid)|^\[(Required|StringLength|EmailAddress)/.test(line)) {
    return "Regla de control en la puerta: comprueba que el dato del usuario cumple el formato.";
  }
  if (/^@(Inject|PersistenceContext)/.test(line)) {
    return "Le dice al servidor: 'tráeme tú esta pieza ya lista, no la fabrico yo a mano'.";
  }
  if (/^@Transactional/.test(line)) {
    return "Modo todo-o-nada: si algo sale mal a mitad, deshace todo como si nada hubiera pasado.";
  }
  if (/^@RolesAllowed|^\[Authorize/.test(line)) {
    return "Portero de seguridad: solo deja pasar a quien tenga el permiso o rol correcto.";
  }
  if (/^\[ApiController\]/.test(line)) {
    return "Activa el modo API web inteligente en C# (revisa errores automáticamente).";
  }
  if (/^\[ValidateAntiForgeryToken\]/.test(line)) {
    return "Pide un ticket secreto para asegurarse de que el formulario vino de tu propia web (frena CSRF).";
  }
  if (/^@Override/.test(line)) {
    return "Avisa de que este hijo está cambiando a su manera un comportamiento heredado del padre.";
  }
  if (/int\s+main\s*\(|static\s+void\s+[Mm]ain\s*\(/.test(line)) {
    return "El botón de encendido: aquí es exactamente donde empieza a correr el programa.";
  }
  if (/^(public\s+|private\s+|protected\s+)?(abstract\s+|final\s+|sealed\s+)?class\s+/.test(line)) {
    return /extends|:/.test(line)
      ? "Crea un molde nuevo (clase) que hereda lo que ya tenía otro molde padre."
      : "Crea un molde (clase) que describe cómo serán los objetos que fabriquemos.";
  }
  if (/^(public\s+)?interface\s+/.test(line)) {
    return "Escribe un contrato con los botones obligatorios que deberá tener quien lo firme.";
  }
  if (/^(typedef\s+)?struct\b/.test(line)) {
    return "Crea una ficha para guardar varios datos juntos bajo un mismo nombre.";
  }
  if (/^template\s*</.test(line)) {
    return "Crea un molde comodín que sirve para cualquier tipo de dato (números, textos...).";
  }
  if (/printf\s*\(|std::cout|System\.out\.print|Console\.Write/.test(line)) {
    return "Saca un mensaje o resultado por la pantalla para que puedas leerlo.";
  }
  if (/malloc\s*\(/.test(line)) {
    return "Pide al ordenador que te alquile un trozo de memoria grande (Heap) en C.";
  }
  if (/\bfree\s*\(/.test(line)) {
    return "Devuelve la memoria que alquilaste con malloc para no dejar basura ocupando espacio.";
  }
  if (/delete(\[\])?\s+/.test(line)) {
    return "En C++: borra el objeto que creaste con 'new' y deja libre su memoria.";
  }
  if (/\bnew\s+\w+/.test(line)) {
    return "Usa el molde para fabricar un objeto de verdad y guardarlo en memoria.";
  }
  if (/^for\s*\(/.test(line)) {
    return "Bucle con cuentavueltas: repite lo de dentro diciendo dónde empieza, cuándo para y cómo avanza.";
  }
  if (/^while\s*\(/.test(line)) {
    return "Repite lo de dentro una y otra vez mientras la condición siga siendo verdad.";
  }
  if (/^do\s*\{?$/.test(line)) {
    return "Haz lo de dentro al menos una vez y luego ya preguntas si repites.";
  }
  if (/^else\s+if\s*\(/.test(line)) {
    return "Si lo anterior no se cumplió, prueba esta otra pregunta.";
  }
  if (/^else\b/.test(line)) {
    return "Plan B: si nada de lo anterior fue verdad, haz esto.";
  }
  if (/^if\s*\(/.test(line)) {
    return "Cruce de caminos: solo entra aquí si la pregunta del paréntesis sale verdadera.";
  }
  if (/^switch\s*\(/.test(line)) {
    return "Mira qué valor tiene la variable y salta directo al cartel ('case') que coincida.";
  }
  if (/^case\s+/.test(line)) {
    return "Si el valor coincide con este cartel, ejecuta las líneas que vienen ahora.";
  }
  if (/^default\s*:/.test(line)) {
    return "Si no coincidió con ningún cartel anterior, entra por aquí.";
  }
  if (/^break\s*;/.test(line)) {
    return "Freno de emergencia: sal de golpe de este bucle o de este switch.";
  }
  if (/^continue\s*;/.test(line)) {
    return "Salta el resto de esta vuelta y pasa directamente a la siguiente.";
  }
  if (/^try\b/.test(line)) {
    return "Zona con red de seguridad: intenta hacer esto vigilando por si algo falla.";
  }
  if (/}\s*catch|^catch\b/.test(line)) {
    return "Si algo falló arriba, la red lo atrapa aquí para que el programa no se cierre de golpe.";
  }
  if (/}\s*finally|^finally\b/.test(line)) {
    return "Se ejecuta SIEMPRE al final (haya salido bien o haya fallado), ideal para cerrar puertas.";
  }
  if (/\.Where\s*\(|\.AsNoTracking\s*\(|\.ToList/.test(line)) {
    return "Filtra y trae datos usando LINQ en C# (como buscar en una lista, pero traducido a SQL).";
  }
  if (/^return\b/.test(line)) {
    return "Termina esta función y entrega el resultado hacia fuera.";
  }
  if (/^\s*const\b|final\s+\w+/.test(line)) {
    return "Crea una caja con candado (constante): guardas un valor y ya nadie podrá cambiarlo.";
  }
  if (/\*\s*\w+\s*=|int\s*\*/.test(line)) {
    return "Trabaja con un puntero (*): usa una dirección de memoria para llegar al dato real.";
  }
  if (/=\s*&/.test(line)) {
    return "Guarda la dirección en memoria (&) de una variable, como apuntar su número de casa.";
  }
  if (/(\+\+|--)/.test(line)) {
    return "Suma 1 (++) o resta 1 (--) al número guardado en esa variable.";
  }
  if (/=/.test(line)) {
    return "Guarda en la caja de la izquierda el resultado que hay a la derecha.";
  }
  if (/──►|->|│/.test(line)) {
    return "Paso visual del recorrido o comparativa rápida para ver la idea de un vistazo.";
  }
  return "Define una pieza o da una orden concreta dentro del programa.";
}

function buildHumanTranslationHtml(code) {
  const rows = code
    .split("\n")
    .map((l) => ({ code: l.trim(), plain: explainSingleLine(l) }))
    .filter((r) => r.code && r.plain);
  return rows
    .map(
      (r) => `<div class="ht-row"><code class="ht-code">${escapeHtml(r.code)}</code><span class="ht-plain">👉 ${escapeHtml(r.plain)}</span></div>`
    )
    .join("");
}

function switchView(view) {
  currentView = view;
  [el.navUnblockBtn, el.navStudyBtn, el.navCheatsBtn, el.navSimBtn].forEach((b) => {
    if (b) b.classList.toggle("active", b.dataset.view === view);
  });

  const isStudy = view === "study";
  el.mainLayout.classList.toggle("full-mode", !isStudy);
  el.sidebar.classList.toggle("hidden", !isStudy);
  el.lessonWorkspace.classList.toggle("hidden", !isStudy);
  el.unblockPanel.classList.toggle("hidden", view !== "unblock");
  el.cheatsPanel.classList.toggle("hidden", view !== "cheats");
  el.simPanel.classList.toggle("hidden", view !== "sim");

  if (view === "unblock") renderUnblocker();
  if (view === "cheats") renderCheatsheets();
  if (view === "sim") renderSimulacro();
}

function renderSidebar() {
  el.lessonList.innerHTML = "";
  const groups = new Map();
  const q = searchQuery.trim().toLowerCase();

  CURRICULUM.forEach((lesson, idx) => {
    if (q) {
      const hay = [
        lesson.title,
        lesson.langLabel,
        lesson.module,
        lesson.explanation,
        ...(lesson.deepDive || [])
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return;
    }
    if (!groups.has(lesson.module)) groups.set(lesson.module, []);
    groups.get(lesson.module).push({ lesson, idx });
  });

  if (!groups.size) {
    el.lessonList.innerHTML = `<p class="subtitle">Sin coincidencias para "${escapeHtml(searchQuery)}".</p>`;
    return;
  }

  const activeModule = CURRICULUM[state.currentIndex]?.module;

  groups.forEach((items, moduleName) => {
    const details = document.createElement("details");
    details.className = "module-group";
    if (q || moduleName === activeModule) details.open = true;

    const doneInModule = items.filter(({ lesson }) => state.completedIds.includes(lesson.id)).length;
    const summary = document.createElement("summary");
    summary.className = "module-header";
    summary.innerHTML = `<span>${escapeHtml(moduleName)}</span><span class="module-count">${doneInModule}/${items.length} ✓</span>`;
    details.appendChild(summary);

    const listWrap = document.createElement("div");
    listWrap.className = "module-group-items";

    items.forEach(({ lesson, idx }) => {
      const isCompleted = state.completedIds.includes(lesson.id);
      const isPartial =
        !isCompleted &&
        (state.quizPassedIds.includes(lesson.id) || state.codePassedIds.includes(lesson.id));
      const isActive = idx === state.currentIndex;

      const row = document.createElement("div");
      row.className = `lesson-row${isActive ? " active" : ""}`;

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.className = `lesson-check-btn${isCompleted ? " checked" : isPartial ? " partial" : ""}`;
      checkBtn.title = isCompleted ? "Completada (pulsa para desmarcar)" : "Marcar como completada";
      checkBtn.textContent = isCompleted ? "✓" : isPartial ? "•" : "✓";
      checkBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleLessonCheck(lesson.id);
      });

      const selectBtn = document.createElement("button");
      selectBtn.type = "button";
      selectBtn.className = "lesson-select-btn";
      selectBtn.innerHTML = `
        <strong>${escapeHtml(lesson.title)}</strong>
        <span class="lesson-item-sub">${escapeHtml(lesson.langLabel)}</span>
      `;
      selectBtn.addEventListener("click", () => {
        state.currentIndex = idx;
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      row.appendChild(checkBtn);
      row.appendChild(selectBtn);
      listWrap.appendChild(row);
    });

    details.appendChild(listWrap);
    el.lessonList.appendChild(details);
  });
}

function updateCompleteToggleUI() {
  const lesson = CURRICULUM[state.currentIndex];
  if (!lesson) return;
  const done = state.completedIds.includes(lesson.id);
  el.toggleCompleteBtn.classList.toggle("is-done", done);
  el.toggleCompleteIcon.textContent = done ? "✓" : "○";
  el.toggleCompleteText.textContent = done ? "Completada" : "Marcar vista";
}

function checkLessonCompletion(lesson) {
  const quizDone = state.quizPassedIds.includes(lesson.id);
  const codeDone = state.codePassedIds.includes(lesson.id);

  if (quizDone && codeDone && !state.completedIds.includes(lesson.id)) {
    state.completedIds.push(lesson.id);
    recalcPoints();
    saveState();
    updateStats();
    renderSidebar();
  }
  updateCompleteToggleUI();
}

function renderLesson() {
  if (!CURRICULUM.length) return;
  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
  }

  const lesson = CURRICULUM[state.currentIndex];
  const quizDone = state.quizPassedIds.includes(lesson.id);
  const codeDone = state.codePassedIds.includes(lesson.id);

  el.lessonModule.textContent = lesson.module;
  el.lessonLangPill.textContent = `${state.currentIndex + 1} / ${CURRICULUM.length} · ${lesson.langLabel}`;
  el.lessonTitle.textContent = lesson.title;
  el.lessonAnalogy.innerHTML = `💡 ${formatRichText(lesson.analogy)}`;

  const illus = ILLUSTRATIONS[lesson.id];
  if (illus && el.lessonIllustration) {
    const title = typeof illus === "string" ? "Esquema visual" : illus.title || "Esquema visual";
    const svg = typeof illus === "string" ? illus : illus.svg;
    const caption = typeof illus === "string" ? "" : illus.caption || "";
    el.lessonIllustration.innerHTML = `
      <div class="illustration-head">
        <span class="illustration-badge">👁️ Velo por dentro · ${escapeHtml(title)}</span>
      </div>
      <div class="illustration-svg-wrap">${svg}</div>
      ${caption ? `<figcaption class="illustration-caption">${formatRichText(caption)}</figcaption>` : ""}
    `;
    el.lessonIllustration.classList.remove("hidden");
  } else if (el.lessonIllustration) {
    el.lessonIllustration.classList.add("hidden");
    el.lessonIllustration.innerHTML = "";
  }

  const paragraphs = [lesson.explanation, ...(lesson.deepDive || [])];
  el.lessonExplanation.innerHTML = paragraphs.map((p) => `<p>${formatRichText(p)}</p>`).join("");

  if (lesson.examDefinition && el.examTermWrap) {
    el.examTermWrap.classList.remove("hidden");
    el.examTermBox.classList.add("hidden");
    el.examTermBox.innerHTML = formatRichText(lesson.examDefinition);
    el.examTermBtn.textContent = "🔍 Ver tecnicismo de examen";
  } else if (el.examTermWrap) {
    el.examTermWrap.classList.add("hidden");
    el.examTermBox.classList.add("hidden");
    el.examTermBox.innerHTML = "";
  }

  if (lesson.codeExample) {
    el.exampleBlock.classList.remove("hidden");
    el.exampleFilename.textContent = lesson.codeExample.file;
    el.exampleCode.innerHTML = highlightCode(lesson.codeExample.code);
    el.exampleTranslation.classList.add("hidden");
    el.exampleTranslation.innerHTML = "";
    el.translateExampleBtn.textContent = "🗣️ Traducir línea a línea";
    el.copyExampleBtn.textContent = "Copiar snippet";
  } else {
    el.exampleBlock.classList.add("hidden");
  }

  if (lesson.examTraps?.length) {
    el.examTrapsBox.classList.remove("hidden");
    el.examTrapsList.innerHTML = lesson.examTraps.map((t) => `<li>${formatRichText(t)}</li>`).join("");
  } else {
    el.examTrapsBox.classList.add("hidden");
  }

  el.quizStatus.textContent = quizDone ? "Superado ✓" : "Pendiente";
  el.quizStatus.className = `status-tag${quizDone ? " done" : ""}`;
  el.quizQuestion.innerHTML = formatRichText(lesson.quiz.question);
  el.quizOptions.innerHTML = "";
  hideFeedback(el.quizFeedback);

  lesson.quiz.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    const letter = String.fromCharCode(65 + idx);
    btn.innerHTML = `<span class="opt-letter">${letter}</span><span>${formatRichText(optText)}</span>`;

    if (quizDone && idx === lesson.quiz.correctIndex) {
      btn.classList.add("correct");
    }

    btn.addEventListener("click", () => {
      Array.from(el.quizOptions.children).forEach((b) => b.classList.remove("correct", "wrong"));
      const reason = lesson.quiz.optionExplanations?.[idx];

      if (idx === lesson.quiz.correctIndex) {
        btn.classList.add("correct");
        if (!state.quizPassedIds.includes(lesson.id)) {
          state.quizPassedIds.push(lesson.id);
          saveState();
          renderSidebar();
        }
        el.quizStatus.textContent = "Superado ✓";
        el.quizStatus.className = "status-tag done";
        showFeedback(el.quizFeedback, "ok", reason || lesson.quiz.successMsg || "¡Respuesta correcta!");
        checkLessonCompletion(lesson);
      } else {
        btn.classList.add("wrong");
        const msg = reason || lesson.quiz.hint || "Revisa la explicación y vuelve a intentarlo.";
        showFeedback(el.quizFeedback, "err", msg);
      }
    });

    el.quizOptions.appendChild(btn);
  });

  el.codeStatus.textContent = codeDone ? "Superado ✓" : "Pendiente";
  el.codeStatus.className = `status-tag${codeDone ? " done" : ""}`;
  el.practicePrompt.innerHTML = formatRichText(lesson.practice.prompt);
  el.editorLang.textContent = `lab :: ${lesson.langLabel}`;
  el.codeEditor.value = lesson.practice.starterCode;
  updateLineNumbers();
  el.consoleOutput.textContent = 'Esperando ejecución... Pulsa "▶ Compilar y Ejecutar" (o Ctrl + Enter).';
  el.consoleOutput.classList.remove("is-error");
  hideFeedback(el.practiceFeedback);

  const hasPrev = state.currentIndex > 0;
  const hasNext = state.currentIndex < CURRICULUM.length - 1;
  el.prevLessonBtn.disabled = !hasPrev;
  el.prevLessonTop.disabled = !hasPrev;
  el.nextLessonBtn.disabled = !hasNext;
  el.nextLessonTop.disabled = !hasNext;

  updateCompleteToggleUI();
}

function render() {
  updateStats();
  renderSidebar();
  renderLesson();
}

function executeCurrentCode() {
  const lesson = CURRICULUM[state.currentIndex];
  const result = lesson.practice.validate(el.codeEditor.value);

  if (result.ok) {
    el.consoleOutput.classList.remove("is-error");
    el.consoleOutput.textContent = `[BUILD OK]\n${result.output}`;
    if (!state.codePassedIds.includes(lesson.id)) {
      state.codePassedIds.push(lesson.id);
      saveState();
      renderSidebar();
    }
    el.codeStatus.textContent = "Superado ✓";
    el.codeStatus.className = "status-tag done";
    const extra = state.quizPassedIds.includes(lesson.id)
      ? " ¡Lección marcada con ✓!"
      : " (Responde también al test superior para marcar automáticamente el ✓ completo).";
    showFeedback(el.practiceFeedback, "ok", result.message + extra);
    checkLessonCompletion(lesson);
  } else {
    el.consoleOutput.classList.add("is-error");
    el.consoleOutput.textContent = `[COMPILER DIAGNOSTIC]\n${result.message}`;
    showFeedback(el.practiceFeedback, "err", result.message);
  }
}

el.runBtn.addEventListener("click", executeCurrentCode);

el.hintBtn.addEventListener("click", () => {
  const lesson = CURRICULUM[state.currentIndex];
  showFeedback(el.practiceFeedback, "hint", `💡 **Pista:** ${lesson.practice.hint}`);
});

el.solveBtn.addEventListener("click", () => {
  const lesson = CURRICULUM[state.currentIndex];
  if (!lesson?.solution) {
    showFeedback(el.practiceFeedback, "hint", `💡 **Guía:** ${lesson.practice.hint}`);
    return;
  }
  if (typingTimer) clearInterval(typingTimer);
  const target = lesson.solution;
  el.codeEditor.value = "";
  updateLineNumbers();
  let pos = 0;
  const step = Math.max(2, Math.ceil(target.length / 32));
  typingTimer = setInterval(() => {
    pos += step;
    el.codeEditor.value = target.slice(0, pos);
    updateLineNumbers();
    if (pos >= target.length) {
      clearInterval(typingTimer);
      typingTimer = null;
      showFeedback(
        el.practiceFeedback,
        "hint",
        "✨ **Código generado.** Léelo con calma para entender cada línea y pulsa **▶ Compilar y Ejecutar**."
      );
    }
  }, 18);
});

el.resetCodeBtn.addEventListener("click", () => {
  if (typingTimer) clearInterval(typingTimer);
  const lesson = CURRICULUM[state.currentIndex];
  el.codeEditor.value = lesson.practice.starterCode;
  updateLineNumbers();
  el.consoleOutput.classList.remove("is-error");
  el.consoleOutput.textContent = 'Esperando ejecución... Pulsa "▶ Compilar y Ejecutar".';
  hideFeedback(el.practiceFeedback);
});

el.copyExampleBtn.addEventListener("click", () => {
  const lesson = CURRICULUM[state.currentIndex];
  if (lesson?.codeExample?.code && navigator.clipboard) {
    navigator.clipboard.writeText(lesson.codeExample.code);
    el.copyExampleBtn.textContent = "✓ Copiado";
    setTimeout(() => {
      el.copyExampleBtn.textContent = "Copiar snippet";
    }, 1500);
  }
});

el.translateExampleBtn.addEventListener("click", () => {
  const lesson = CURRICULUM[state.currentIndex];
  if (!lesson?.codeExample?.code) return;
  const isHidden = el.exampleTranslation.classList.contains("hidden");
  if (isHidden) {
    el.exampleTranslation.innerHTML = buildHumanTranslationHtml(lesson.codeExample.code);
    el.exampleTranslation.classList.remove("hidden");
    el.translateExampleBtn.textContent = "Ocultar traducción";
  } else {
    el.exampleTranslation.classList.add("hidden");
    el.translateExampleBtn.textContent = "🗣️ Traducir línea a línea";
  }
});

if (el.examTermBtn) {
  el.examTermBtn.addEventListener("click", () => {
    const isHidden = el.examTermBox.classList.contains("hidden");
    el.examTermBox.classList.toggle("hidden", !isHidden);
    el.examTermBtn.textContent = isHidden
      ? "🔼 Ocultar tecnicismo de examen"
      : "🔍 Ver tecnicismo de examen";
  });
}

function goLesson(delta) {
  const next = state.currentIndex + delta;
  if (next >= 0 && next < CURRICULUM.length) {
    state.currentIndex = next;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

el.prevLessonBtn.addEventListener("click", () => goLesson(-1));
el.nextLessonBtn.addEventListener("click", () => goLesson(1));
el.prevLessonTop.addEventListener("click", () => goLesson(-1));
el.nextLessonTop.addEventListener("click", () => goLesson(1));

el.toggleCompleteBtn.addEventListener("click", () => {
  const lesson = CURRICULUM[state.currentIndex];
  if (lesson) toggleLessonCheck(lesson.id);
});

el.lessonSearch.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderSidebar();
});

el.codeEditor.addEventListener("input", updateLineNumbers);

el.codeEditor.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    executeCurrentCode();
    return;
  }
  if (e.key === "Tab") {
    e.preventDefault();
    const start = el.codeEditor.selectionStart;
    const end = el.codeEditor.selectionEnd;
    el.codeEditor.value =
      el.codeEditor.value.substring(0, start) + "  " + el.codeEditor.value.substring(end);
    el.codeEditor.selectionStart = el.codeEditor.selectionEnd = start + 2;
    updateLineNumbers();
  }
});

el.resetProgressBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(LEGACY_KEY);
  state = loadState();
  render();
});

[el.navUnblockBtn, el.navStudyBtn, el.navCheatsBtn, el.navSimBtn].forEach((btn) => {
  if (btn) btn.addEventListener("click", () => switchView(btn.dataset.view));
});

el.sidebarSimCta.addEventListener("click", () => switchView("sim"));

/* =========================================================
   DESBLOQUEO MENTAL: ENTENDER LOS 4 LENGUAJES SIN MIEDO
========================================================= */
let rosettaIdx = 0;

function renderUnblocker() {
  const item = UNBLOCKER.rosetta[rosettaIdx] || UNBLOCKER.rosetta[0];

  const siblingsHtml = UNBLOCKER.siblings
    .map(
      (s) => `
      <div class="sibling-card ${s.color}">
        <div class="sibling-head">
          <span class="sibling-lang">${escapeHtml(s.lang)}</span>
          <span class="lang-pill">${escapeHtml(s.year)}</span>
        </div>
        <strong>${escapeHtml(s.role)}</strong>
        <p class="subtitle">${escapeHtml(s.who)}</p>
        <p class="subtitle"><strong>¿Dónde se usa?:</strong> ${formatRichText(s.where)}</p>
        <div class="analogy-box" style="margin:0">${formatRichText(s.keyRule)}</div>
      </div>`
    )
    .join("");

  const rosettaButtons = UNBLOCKER.rosetta
    .map(
      (r, idx) =>
        `<button type="button" class="btn ${idx === rosettaIdx ? "btn-primary" : "btn-ghost"} btn-sm" data-ros="${idx}">${escapeHtml(r.label)}</button>`
    )
    .join("");

  const symbolsHtml = UNBLOCKER.symbols
    .map(
      (s) => `
      <div class="symbol-card">
        <span class="symbol-badge">${escapeHtml(s.sym)}</span>
        <div><strong>${escapeHtml(s.name)}</strong></div>
        <p class="subtitle">${formatRichText(s.plain)}</p>
      </div>`
    )
    .join("");

  const unblockerSvg = ILLUSTRATIONS["unblocker-family"];
  const unblockerVisualHtml = unblockerSvg
    ? `<figure class="illustration-card" style="margin-top:0.9rem">
        <div class="illustration-head"><span class="illustration-badge">👁️ Velo por dentro · ${escapeHtml(unblockerSvg.title || "La familia de los 4 lenguajes")}</span></div>
        <div class="illustration-svg-wrap">${unblockerSvg.svg}</div>
        ${unblockerSvg.caption ? `<figcaption class="illustration-caption">${formatRichText(unblockerSvg.caption)}</figcaption>` : ""}
      </figure>`
    : "";

  el.unblockPanel.innerHTML = `
    <div class="card">
      <div class="lesson-topbar">
        <span class="module-pill">Guía Anti-Bloqueo desde Cero</span>
        <button id="unblock-go-study" class="btn btn-primary btn-sm" type="button">Ir al Temario Paso a Paso →</button>
      </div>
      <h2>Por qué NO son 4 idiomas imposibles (son la misma familia)</h2>
      <p class="explanation">
        Si sientes que <strong>C, C++, Java y C#</strong> te suenan a chino, el truco es este: <strong>los cuatro comparten el mismo abecedario</strong> (llaves <code>{}</code>, punto y coma <code>;</code>, <code>if</code>, <code>for</code>, <code>int</code>). Java y C# nacieron copiando lo bueno de C y C++ pero quitando los cables peligrosos. Conoce a los 4 hermanos:
      </p>
      ${unblockerVisualHtml}
      <div class="siblings-grid">${siblingsHtml}</div>
    </div>

    <div class="card">
      <span class="module-pill">Piedra Rosetta Interactiva</span>
      <h2>Mira la MISMA idea escrita en los 4 lenguajes a la vez</h2>
      <div class="sim-toolbar">${rosettaButtons}</div>
      <div class="analogy-box" style="margin-top:1rem">${formatRichText(item.takeaway)}</div>
      <div class="rosetta-grid">
        <div class="ide-window"><div class="ide-bar"><span class="ide-filename">C (Manual)</span></div><pre class="ide-pre">${highlightCode(item.c)}</pre></div>
        <div class="ide-window"><div class="ide-bar"><span class="ide-filename">C++ (Objetos + Manual)</span></div><pre class="ide-pre">${highlightCode(item.cpp)}</pre></div>
        <div class="ide-window"><div class="ide-bar"><span class="ide-filename">Java (Jakarta EE / JVM)</span></div><pre class="ide-pre">${highlightCode(item.java)}</pre></div>
        <div class="ide-window"><div class="ide-bar"><span class="ide-filename">C# (Plataforma .NET / CLR)</span></div><pre class="ide-pre">${highlightCode(item.csharp)}</pre></div>
      </div>
    </div>

    <div class="card">
      <span class="module-pill">Traductor de Teclado</span>
      <h2>¿Qué significan esos símbolos raros? (Cero tecnicismos)</h2>
      <div class="symbols-grid">${symbolsHtml}</div>
    </div>
  `;

  document.getElementById("unblock-go-study").addEventListener("click", () => switchView("study"));
  el.unblockPanel.querySelectorAll("[data-ros]").forEach((b) => {
    b.addEventListener("click", () => {
      rosettaIdx = Number(b.dataset.ros);
      renderUnblocker();
    });
  });
}

/* =========================================================
   CHULETAS & SIGLAS DE EXAMEN VIEW
========================================================= */
let glossaryFilter = "";

function renderCheatsheets() {
  const filteredGlossary = CHEATS.glossary.filter((g) => {
    const q = glossaryFilter.trim().toLowerCase();
    return (
      !q ||
      g.term.toLowerCase().includes(q) ||
      g.cat.toLowerCase().includes(q) ||
      g.def.toLowerCase().includes(q)
    );
  });

  const platformRows = CHEATS.platforms
    .map(
      (r) => `
      <tr>
        <td><strong>${formatRichText(r.area)}</strong></td>
        <td>${formatRichText(r.jakarta)}</td>
        <td>${formatRichText(r.dotnet)}</td>
      </tr>`
    )
    .join("");

  const langRows = CHEATS.languages
    .map(
      (r) => `
      <tr>
        <td><strong>${formatRichText(r.feature)}</strong></td>
        <td>${formatRichText(r.c)}</td>
        <td>${formatRichText(r.cpp)}</td>
        <td>${formatRichText(r.java)}</td>
        <td>${formatRichText(r.csharp)}</td>
      </tr>`
    )
    .join("");

  const glossaryCards = filteredGlossary
    .map(
      (g) => `
      <div class="glossary-item">
        <div class="glossary-item-head">
          <strong>${escapeHtml(g.term)}</strong>
          <span class="lang-pill">${escapeHtml(g.cat)}</span>
        </div>
        <p class="subtitle">${formatRichText(g.def)}</p>
      </div>`
    )
    .join("");

  el.cheatsPanel.innerHTML = `
    <div class="card">
      <div class="lesson-topbar">
        <span class="module-pill">Repaso Exprés Oposición</span>
        <button class="btn btn-primary btn-sm" id="cheats-go-sim" type="button">🎯 Probarme en Simulacro →</button>
      </div>
      <h2>Diccionario Rápido de Siglas Oficiales</h2>
      <input id="glossary-search" class="sidebar-search" type="search" placeholder="Busca sigla: JVM, CLR, CTS, CLS, CDI, JNDI, JMS, JPA, ADO.NET, JWT, CSRF..." value="${escapeHtml(glossaryFilter)}" />
      <div class="glossary-grid">${glossaryCards || '<p class="subtitle">Sin coincidencias.</p>'}</div>
    </div>

    <div class="card">
      <span class="module-pill">Bloque 3 · Tema 6</span>
      <h2>Espejo 1 a 1: Arquitectura Jakarta EE vs Plataforma .NET</h2>
      <div class="cheat-table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Capa / Función</th>
              <th>Ecosistema Java / Jakarta EE</th>
              <th>Plataforma Microsoft .NET</th>
            </tr>
          </thead>
          <tbody>${platformRows}</tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <span class="module-pill">Comparativa de Lenguajes</span>
      <h2>Matriz Técnica: C vs C++ vs Java vs C#</h2>
      <div class="cheat-table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th>Característica</th>
              <th>C</th>
              <th>C++</th>
              <th>Java</th>
              <th>C#</th>
            </tr>
          </thead>
          <tbody>${langRows}</tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById("cheats-go-sim").addEventListener("click", () => switchView("sim"));
  const gInput = document.getElementById("glossary-search");
  gInput.addEventListener("input", (e) => {
    const pos = e.target.selectionStart;
    glossaryFilter = e.target.value;
    renderCheatsheets();
    const nextInput = document.getElementById("glossary-search");
    nextInput.focus();
    nextInput.setSelectionRange(pos, pos);
  });
}

/* =========================================================
   CENTRO DE SIMULACROS OPOSICIÓN (INAP)
========================================================= */
let simState = {
  phase: "setup",
  title: "",
  supuesto: null,
  showSupuestoTrans: false,
  questions: [],
  answers: {},
  reviewFilter: "wrong"
};

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function startSimulacro(mode) {
  let qs = [];
  let title = "Simulacro Oficial";
  let supuesto = null;

  if (mode.startsWith("sup:")) {
    const supId = mode.slice(4);
    supuesto = SUPUESTOS.find((s) => s.id === supId) || null;
    if (supuesto) {
      qs = supuesto.questions.map((q) => ({ ...q, topic: supuesto.badge }));
      title = supuesto.title;
    }
  } else if (mode === "oficial30") {
    qs = shuffle(SIM_BANK).slice(0, 30);
    title = "Simulacro Oficial INAP (30 preguntas)";
  } else if (mode === "all50") {
    qs = [...SIM_BANK];
    title = `Maratón Completo (${SIM_BANK.length} preguntas)`;
  } else if (mode === "sprint10") {
    qs = shuffle(SIM_BANK).slice(0, 10);
    title = "Sprint Rápido (10 aleatorias)";
  } else if (mode === "c_cpp") {
    qs = SIM_BANK.filter((q) => /^(C|C\+\+|Fundamentos)/.test(q.topic));
    title = "Bloque Fundamentos, C, C++ y Trazas";
  } else if (mode === "poo") {
    qs = SIM_BANK.filter((q) => /POO|Java \/ JVM/.test(q.topic));
    title = "Bloque POO, Java y C#";
  } else if (mode === "jakarta_net") {
    qs = SIM_BANK.filter((q) => /Jakarta|\.NET|Seguridad|Comparativa|Persistencia/.test(q.topic));
    title = "Bloque 3 Tema 6: Jakarta EE, .NET, Persistencia y Seguridad";
  }

  simState = {
    phase: "quiz",
    title,
    supuesto,
    showSupuestoTrans: false,
    questions: qs,
    answers: {},
    reviewFilter: "wrong"
  };
  renderSimulacro();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderSimulacro() {
  if (simState.phase === "setup") {
    const bestTxt =
      state.bestSimScore !== null ? `${Number(state.bestSimScore).toFixed(2)} / 10` : "Sin intentos aún";

    el.simPanel.innerHTML = `
      <div class="card">
        <div class="lesson-topbar">
          <span class="module-pill">Centro de Entrenamiento INAP / TAI</span>
          <span class="lang-pill">Mejor nota: ${bestTxt}</span>
        </div>
        <h2>Simulacros Oficiales de Oposición</h2>
        <p class="explanation">
          Penalización real de examen: cada fallo resta un tercio de acierto (<strong>Nota neta = Aciertos − Errores / 3</strong>).
          Las preguntas dejadas <strong>en blanco no penalizan</strong>. Elige modalidad:
        </p>

        <div class="sim-modes-grid">
          <button class="sim-mode-card featured" data-sim-start="oficial30" type="button">
            <span class="lang-pill">⭐ RECOMENDADO</span>
            <h4>Examen Oficial (30 preguntas)</h4>
            <p>Selección aleatoria ponderada de todo el temario con nota oficial sobre 10.</p>
          </button>

          <button class="sim-mode-card featured" data-sim-start="jakarta_net" type="button">
            <span class="lang-pill">🏛️ BLOQUE 3 · TEMA 6</span>
            <h4>Especial Jakarta EE, .NET y Seguridad</h4>
            <p>Servlets, EJB, CDI, JPA, CLR, CIL, ASP.NET Core, ADO.NET, EF Core, JWT, OWASP.</p>
          </button>

          <button class="sim-mode-card" data-sim-start="sprint10" type="button">
            <span class="lang-pill">⚡ 5 MINUTOS</span>
            <h4>Sprint Rápido (10 aleatorias)</h4>
            <p>Ideal para repasar conceptos y trampas en descansos cortos.</p>
          </button>

          <button class="sim-mode-card" data-sim-start="c_cpp" type="button">
            <span class="lang-pill">⚙️ BAJO NIVEL</span>
            <h4>Especial C, C++ y Trazas</h4>
            <p>Punteros, sizeof/strlen, malloc/free, destructores, referencias y operadores.</p>
          </button>

          <button class="sim-mode-card" data-sim-start="poo" type="button">
            <span class="lang-pill">🧩 OBJETOS</span>
            <h4>Especial POO: Java vs C#</h4>
            <p>Herencia, virtual/override, interfaces, excepciones Checked y colecciones.</p>
          </button>

          <button class="sim-mode-card" data-sim-start="all50" type="button">
            <span class="lang-pill">🔥 BANCO COMPLETO</span>
            <h4>Maratón Total (${SIM_BANK.length} preguntas)</h4>
            <p>Recorre las ${SIM_BANK.length} preguntas oficiales del banco en una sola sesión.</p>
          </button>
        </div>
      </div>

      <div class="card">
        <span class="module-pill">2º Ejercicio · Supuestos Prácticos Guiados</span>
        <h2>Casos Prácticos de Código Completo (con traductor a español)</h2>
        <p class="explanation">En el examen real ponen un código de 20 líneas y hacen 5 preguntas seguidas sobre él. Practica con estos dos supuestos estrella (incluyen botón para traducir cada línea a español llano):</p>
        <div class="sim-modes-grid">
          ${SUPUESTOS.map(
            (s) => `
            <button class="sim-mode-card featured" data-sim-start="sup:${s.id}" type="button">
              <span class="lang-pill">📄 ${escapeHtml(s.badge)}</span>
              <h4>${escapeHtml(s.title)}</h4>
              <p>Código real comentado + 5 preguntas oficiales encadenadas.</p>
            </button>`
          ).join("")}
        </div>
      </div>
    `;

    el.simPanel.querySelectorAll("[data-sim-start]").forEach((btn) => {
      btn.addEventListener("click", () => startSimulacro(btn.dataset.simStart));
    });
    return;
  }

  if (simState.phase === "quiz") {
    const answeredCount = Object.keys(simState.answers).length;
    const blankCount = simState.questions.length - answeredCount;

    const navDots = simState.questions
      .map((q, i) => {
        const isAns = simState.answers[q.id] !== undefined;
        return `<button type="button" class="qnav-dot${isAns ? " answered" : ""}" data-jump="sim-q-${i}">${i + 1}</button>`;
      })
      .join("");

    const cards = simState.questions
      .map((q, i) => {
        const chosen = simState.answers[q.id];
        const opts = q.options
          .map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            return `<button type="button" class="quiz-option${chosen === idx ? " selected" : ""}" data-qid="${q.id}" data-oid="${idx}">
              <span class="opt-letter">${letter}</span>
              <span>${formatRichText(opt)}</span>
            </button>`;
          })
          .join("");

        return `
          <div id="sim-q-${i}" class="card">
            <div class="lesson-topbar">
              <span class="module-pill">Pregunta ${i + 1} de ${simState.questions.length}</span>
              <span class="lang-pill">${escapeHtml(q.topic)}</span>
            </div>
            <p class="quiz-question">${formatRichText(q.question)}</p>
            <div class="quiz-options">${opts}</div>
          </div>`;
      })
      .join("");

    el.simPanel.innerHTML = `
      <div class="card sim-sticky-bar">
        <div class="card-head">
          <div>
            <strong>${escapeHtml(simState.title)}</strong>
            <span class="subtitle"> · Respondidas: ${answeredCount} · En blanco: ${blankCount} (vuelve a pulsar una opción para dejarla en blanco)</span>
          </div>
          <div class="editor-actions">
            <button id="sim-abort-btn" class="btn btn-ghost btn-sm" type="button">Cambiar examen</button>
            <button id="sim-finish-top" class="btn btn-success btn-sm" type="button">Corregir ahora ✓</button>
          </div>
        </div>
        <div class="sim-qnav">${navDots}</div>
      </div>
      ${
        simState.supuesto
          ? `<div class="card">
              <span class="module-pill">${escapeHtml(simState.supuesto.badge)}</span>
              <h3>${escapeHtml(simState.supuesto.title)}</h3>
              <p class="explanation">${escapeHtml(simState.supuesto.intro)}</p>
              <div class="ide-window example-window">
                <div class="ide-bar">
                  <span class="ide-filename">${escapeHtml(simState.supuesto.filename)}</span>
                  <button id="sup-trans-btn" class="btn btn-ai btn-xs" type="button">
                    ${simState.showSupuestoTrans ? "Ocultar traducción" : "🗣️ Traducir código a español"}
                  </button>
                </div>
                <pre class="ide-pre">${highlightCode(simState.supuesto.code)}</pre>
                <div class="human-translation ${simState.showSupuestoTrans ? "" : "hidden"}">
                  ${simState.showSupuestoTrans ? buildHumanTranslationHtml(simState.supuesto.code) : ""}
                </div>
              </div>
            </div>`
          : ""
      }
      ${cards}
      <div class="card lesson-footer">
        <button id="sim-abort-bottom" class="btn btn-ghost" type="button">Cancelar</button>
        <button id="sim-finish-btn" class="btn btn-success" type="button">Finalizar y calcular nota oficial →</button>
      </div>
    `;

    el.simPanel.querySelectorAll("[data-jump]").forEach((b) => {
      b.addEventListener("click", () => {
        document.getElementById(b.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    el.simPanel.querySelectorAll("[data-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const y = window.scrollY;
        const qid = btn.dataset.qid;
        const oid = Number(btn.dataset.oid);
        if (simState.answers[qid] === oid) delete simState.answers[qid];
        else simState.answers[qid] = oid;
        renderSimulacro();
        window.scrollTo({ top: y });
      });
    });

    const abortFn = () => {
      simState.phase = "setup";
      renderSimulacro();
    };
    const finishFn = () => {
      simState.phase = "result";
      renderSimulacro();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    document.getElementById("sim-abort-btn").addEventListener("click", abortFn);
    document.getElementById("sim-abort-bottom").addEventListener("click", abortFn);
    document.getElementById("sim-finish-top").addEventListener("click", finishFn);
    document.getElementById("sim-finish-btn").addEventListener("click", finishFn);
    document.getElementById("sup-trans-btn")?.addEventListener("click", () => {
      simState.showSupuestoTrans = !simState.showSupuestoTrans;
      renderSimulacro();
    });
    return;
  }

  let aciertos = 0;
  let errores = 0;
  let blancos = 0;
  const items = [];

  simState.questions.forEach((q, idx) => {
    const ans = simState.answers[q.id];
    let status = "blank";
    if (ans === undefined) blancos += 1;
    else if (ans === q.correctIndex) {
      aciertos += 1;
      status = "ok";
    } else {
      errores += 1;
      status = "wrong";
    }
    items.push({ q, idx, ans, status });
  });

  const directa = Math.max(0, aciertos - errores / 3);
  const sobre10 = simState.questions.length ? (directa / simState.questions.length) * 10 : 0;

  if (state.bestSimScore === null || sobre10 > state.bestSimScore) {
    state.bestSimScore = Number(sobre10.toFixed(2));
    saveState();
  }

  const filteredItems = items.filter((it) => {
    if (simState.reviewFilter === "wrong") return it.status === "wrong";
    if (simState.reviewFilter === "blank") return it.status === "blank";
    return true;
  });

  const reviewHtml = filteredItems.length
    ? filteredItems
        .map(({ q, idx, ans }) => {
          const optsHtml = q.options
            .map((opt, i) => {
              const cls = i === q.correctIndex ? "correct" : i === ans ? "wrong" : "";
              const letter = String.fromCharCode(65 + i);
              return `<div class="quiz-option ${cls}">
                <span class="opt-letter">${letter}</span>
                <div>
                  <strong>${formatRichText(opt)}</strong><br>
                  <small>${formatRichText(q.optionExplanations[i])}</small>
                </div>
              </div>`;
            })
            .join("");
          return `
            <div class="sim-review-item">
              <div class="lesson-topbar">
                <span class="module-pill">Pregunta ${idx + 1} · ${escapeHtml(q.topic)}</span>
                <span class="status-tag">${ans === undefined ? "Dejada en blanco" : ans === q.correctIndex ? "Acierto ✓" : "Fallo ✗"}</span>
              </div>
              <p class="quiz-question">${formatRichText(q.question)}</p>
              <div class="quiz-options">${optsHtml}</div>
            </div>`;
        })
        .join("")
    : `<div class="feedback ok">No hay preguntas en esta categoría para mostrar.</div>`;

  el.simPanel.innerHTML = `
    <div class="card">
      <span class="module-pill">Acta de Corrección · ${escapeHtml(simState.title)}</span>
      <h2>Nota Oficial: ${sobre10.toFixed(2)} / 10 ${sobre10 >= 5 ? "— ¡APTO! 🏆" : "— A seguir afinando 💪"}</h2>
      <div class="sim-score-box">
        <div class="sim-stat"><strong>${aciertos}</strong><span>Aciertos (+1)</span></div>
        <div class="sim-stat"><strong>${errores}</strong><span>Errores (−0.33)</span></div>
        <div class="sim-stat"><strong>${blancos}</strong><span>En blanco (0)</span></div>
        <div class="sim-stat"><strong>${directa.toFixed(2)} / ${simState.questions.length}</strong><span>Puntos netos</span></div>
        <div class="sim-stat highlight"><strong>${sobre10.toFixed(2)}</strong><span>Nota sobre 10</span></div>
      </div>
      <div class="sim-toolbar">
        <button id="sim-retry-btn" class="btn btn-primary" type="button">Elegir otro simulacro</button>
        <button id="sim-repeat-same" class="btn btn-ai" type="button">Repetir estas preguntas</button>
        <button id="sim-exit-btn" class="btn btn-ghost" type="button">Ir al Temario</button>
      </div>
    </div>

    <div class="card">
      <div class="lesson-topbar">
        <h3>Revisión comentada opción por opción</h3>
        <div class="editor-actions">
          <button class="btn ${simState.reviewFilter === "wrong" ? "btn-primary" : "btn-ghost"} btn-xs" data-rfilter="wrong" type="button">Fallos (${errores})</button>
          <button class="btn ${simState.reviewFilter === "blank" ? "btn-primary" : "btn-ghost"} btn-xs" data-rfilter="blank" type="button">En blanco (${blancos})</button>
          <button class="btn ${simState.reviewFilter === "all" ? "btn-primary" : "btn-ghost"} btn-xs" data-rfilter="all" type="button">Todas (${items.length})</button>
        </div>
      </div>
      ${reviewHtml}
    </div>
  `;

  el.simPanel.querySelectorAll("[data-rfilter]").forEach((b) => {
    b.addEventListener("click", () => {
      simState.reviewFilter = b.dataset.rfilter;
      renderSimulacro();
    });
  });

  document.getElementById("sim-retry-btn").addEventListener("click", () => {
    simState.phase = "setup";
    renderSimulacro();
  });
  document.getElementById("sim-repeat-same").addEventListener("click", () => {
    simState.answers = {};
    simState.phase = "quiz";
    renderSimulacro();
  });
  document.getElementById("sim-exit-btn").addEventListener("click", () => switchView("study"));
}

render();
