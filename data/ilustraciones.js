window.LESSON_ILLUSTRATIONS = {
  "unblocker-family": {
    title: "Los 4 hermanos: mismo abecedario, distinto coche",
    caption: "C, C++, Java y C# comparten las mismas reglas base (`if`, `for`, `{}`). Solo cambia cuánto trabajo haces tú a mano.",
    svg: `<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Evolución de C a C++, Java y C#">
      <rect x="8" y="8" width="664" height="194" rx="14" fill="#0b1224" stroke="#1e293b"/>
      <rect x="24" y="42" width="136" height="128" rx="12" fill="#171f36" stroke="#f59e0b" stroke-width="2"/>
      <circle cx="44" cy="60" r="11" fill="#f59e0b"/><text x="44" y="64" text-anchor="middle" fill="#050811" font-size="11" font-weight="800">1</text>
      <text x="92" y="65" text-anchor="middle" fill="#fde68a" font-size="16" font-weight="800">C (1972)</text>
      <text x="92" y="90" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-weight="600">El abuelo manual</text>
      <text x="92" y="112" text-anchor="middle" fill="#94a3b8" font-size="10.5">Sin objetos</text>
      <text x="92" y="129" text-anchor="middle" fill="#94a3b8" font-size="10.5">Memoria a mano</text>
      <text x="92" y="150" text-anchor="middle" fill="#fbbf24" font-size="10" font-family="monospace">printf · *p</text>

      <line x1="162" y1="106" x2="184" y2="106" stroke="#64748b" stroke-width="2.5"/>
      <polygon points="184,100 194,106 184,112" fill="#22d3ee"/>

      <rect x="196" y="42" width="136" height="128" rx="12" fill="#171f36" stroke="#22d3ee" stroke-width="2"/>
      <circle cx="216" cy="60" r="11" fill="#22d3ee"/><text x="216" y="64" text-anchor="middle" fill="#050811" font-size="11" font-weight="800">2</text>
      <text x="268" y="65" text-anchor="middle" fill="#67e8f9" font-size="16" font-weight="800">C++</text>
      <text x="264" y="90" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-weight="600">C + Objetos</text>
      <text x="264" y="112" text-anchor="middle" fill="#94a3b8" font-size="10.5">Añade clases</text>
      <text x="264" y="129" text-anchor="middle" fill="#94a3b8" font-size="10.5">Sigue manual</text>
      <text x="264" y="150" text-anchor="middle" fill="#67e8f9" font-size="10" font-family="monospace">cout · class</text>

      <line x1="334" y1="106" x2="356" y2="106" stroke="#64748b" stroke-width="2.5"/>
      <polygon points="356,100 366,106 356,112" fill="#a855f7"/>

      <rect x="368" y="42" width="136" height="128" rx="12" fill="#171f36" stroke="#a855f7" stroke-width="2"/>
      <circle cx="388" cy="60" r="11" fill="#a855f7"/><text x="388" y="64" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">3</text>
      <text x="440" y="65" text-anchor="middle" fill="#e9d5ff" font-size="16" font-weight="800">Java</text>
      <text x="436" y="90" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-weight="600">Todo automático</text>
      <text x="436" y="112" text-anchor="middle" fill="#94a3b8" font-size="10.5">Sin punteros</text>
      <text x="436" y="129" text-anchor="middle" fill="#94a3b8" font-size="10.5">Limpieza sola (GC)</text>
      <text x="436" y="150" text-anchor="middle" fill="#d8b4fe" font-size="10" font-family="monospace">JVM · Jakarta</text>

      <line x1="506" y1="106" x2="520" y2="106" stroke="#64748b" stroke-width="2.5"/>
      <polygon points="520,100 530,106 520,112" fill="#34d399"/>

      <rect x="532" y="42" width="126" height="128" rx="12" fill="#171f36" stroke="#10b981" stroke-width="2"/>
      <circle cx="552" cy="60" r="11" fill="#10b981"/><text x="552" y="64" text-anchor="middle" fill="#050811" font-size="11" font-weight="800">4</text>
      <text x="600" y="65" text-anchor="middle" fill="#6ee7b7" font-size="16" font-weight="800">C#</text>
      <text x="595" y="90" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-weight="600">Gemelo de Java</text>
      <text x="595" y="112" text-anchor="middle" fill="#94a3b8" font-size="10.5">Misma idea</text>
      <text x="595" y="129" text-anchor="middle" fill="#94a3b8" font-size="10.5">Hecho por Microsoft</text>
      <text x="595" y="150" text-anchor="middle" fill="#6ee7b7" font-size="10" font-family="monospace">CLR · .NET</text>

      <text x="340" y="27" text-anchor="middle" fill="#cbd5e1" font-size="11.5" font-weight="700">Misma base de código (if, for, int, { }) · Solo cambia el nivel de ayudas automáticas</text>
    </svg>`
  },

  /* ======================== FASE 1 ======================== */
  "f1-1-compilador": {
    title: "De tu código al idioma del ordenador (0 y 1)",
    caption: "Tu ordenador solo entiende ceros y unos. Por eso siempre hay un traductor en medio.",
    svg: `<svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Código fuente a traductor a código máquina">
      <rect x="8" y="8" width="664" height="214" rx="14" fill="#0b1224" stroke="#1e293b"/>
      <text x="340" y="30" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="700">CAMINO 1 · COMPILADO DIRECTO (C y C++)</text>

      <rect x="26" y="42" width="170" height="62" rx="10" fill="#13203d" stroke="#22d3ee" stroke-width="1.8"/>
      <circle cx="44" cy="58" r="10" fill="#22d3ee"/><text x="44" y="62" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">1</text>
      <text x="118" y="63" text-anchor="middle" fill="#eef2ff" font-size="12.5" font-weight="700">Tu código fuente</text>
      <text x="111" y="84" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="monospace">hola.c (legible)</text>

      <line x1="198" y1="73" x2="238" y2="73" stroke="#22d3ee" stroke-width="2.5"/>
      <polygon points="238,67 248,73 238,79" fill="#22d3ee"/>

      <rect x="252" y="42" width="174" height="62" rx="10" fill="#1d1836" stroke="#a855f7" stroke-width="1.8"/>
      <circle cx="270" cy="58" r="10" fill="#a855f7"/><text x="270" y="62" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">2</text>
      <text x="346" y="63" text-anchor="middle" fill="#e9d5ff" font-size="12.5" font-weight="700">Compilador (GCC)</text>
      <text x="339" y="84" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Traduce TODO de golpe</text>

      <line x1="428" y1="73" x2="468" y2="73" stroke="#34d399" stroke-width="2.5"/>
      <polygon points="468,67 478,73 468,79" fill="#34d399"/>

      <rect x="482" y="42" width="172" height="62" rx="10" fill="#0f2922" stroke="#10b981" stroke-width="1.8"/>
      <circle cx="500" cy="58" r="10" fill="#10b981"/><text x="500" y="62" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">3</text>
      <text x="574" y="63" text-anchor="middle" fill="#6ee7b7" font-size="12.5" font-weight="700">Ordenador (CPU)</text>
      <text x="568" y="84" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="monospace">01011001 (.exe)</text>

      <line x1="28" y1="120" x2="652" y2="120" stroke="#1e293b" stroke-dasharray="5 5"/>
      <text x="340" y="140" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="700">CAMINO 2 · CON TRADUCTOR UNIVERSAL (Java y C#)</text>

      <rect x="26" y="150" width="136" height="54" rx="10" fill="#13203d" stroke="#22d3ee" stroke-width="1.5"/>
      <text x="94" y="174" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-weight="700">Código .java / .cs</text>
      <text x="94" y="192" text-anchor="middle" fill="#94a3b8" font-size="10">Lo escribes tú</text>

      <line x1="164" y1="177" x2="188" y2="177" stroke="#fbbf24" stroke-width="2"/>
      <polygon points="188,172 196,177 188,182" fill="#fbbf24"/>

      <rect x="200" y="150" width="152" height="54" rx="10" fill="#291f10" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="276" y="174" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="700">Paso intermedio</text>
      <text x="276" y="192" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="monospace">Bytecode / CIL</text>

      <line x1="354" y1="177" x2="378" y2="177" stroke="#a855f7" stroke-width="2"/>
      <polygon points="378,172 386,177 378,182" fill="#a855f7"/>

      <rect x="390" y="150" width="146" height="54" rx="10" fill="#1d1836" stroke="#a855f7" stroke-width="1.5"/>
      <text x="463" y="174" text-anchor="middle" fill="#e9d5ff" font-size="11.5" font-weight="700">Máquina Virtual</text>
      <text x="463" y="192" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="monospace">JVM / CLR (+ JIT)</text>

      <line x1="538" y1="177" x2="558" y2="177" stroke="#34d399" stroke-width="2"/>
      <polygon points="558,172 566,177 558,182" fill="#34d399"/>

      <rect x="570" y="150" width="84" height="54" rx="10" fill="#0f2922" stroke="#10b981" stroke-width="1.5"/>
      <text x="612" y="174" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700">CPU</text>
      <text x="612" y="192" text-anchor="middle" fill="#cbd5e1" font-size="10">0101...</text>
    </svg>`
  },

  "f1-2-variables": {
    title: "Taquillas en la memoria: Variable vs Constante",
    caption: "La RAM es un pasillo lleno de taquillas con número. La variable se puede abrir y cambiar; la constante tiene candado.",
    svg: `<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativa visual entre variable y constante en memoria RAM">
      <rect x="8" y="8" width="664" height="199" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="30" y="28" width="290" height="158" rx="12" fill="#111d36" stroke="#22d3ee" stroke-width="2"/>
      <text x="175" y="54" text-anchor="middle" fill="#67e8f9" font-size="14" font-weight="800">VARIABLE (Taquilla abierta)</text>
      <rect x="56" y="68" width="238" height="66" rx="10" fill="#0a1224" stroke="#38bdf8" stroke-dasharray="4 3"/>
      <text x="72" y="88" fill="#94a3b8" font-size="10.5" font-family="monospace">Etiqueta: int edad</text>
      <text x="278" y="88" text-anchor="end" fill="#64748b" font-size="10" font-family="monospace">Dir: 0x104</text>
      <text x="175" y="120" text-anchor="middle" fill="#eef2ff" font-size="20" font-weight="800" font-family="monospace">25  →  26 ✓</text>
      <text x="175" y="156" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Puedes cambiar lo que hay dentro</text>
      <text x="175" y="173" text-anchor="middle" fill="#67e8f9" font-size="10.5">cuando quieras: edad = 26;</text>

      <rect x="360" y="28" width="290" height="158" rx="12" fill="#241521" stroke="#fb7185" stroke-width="2"/>
      <text x="505" y="54" text-anchor="middle" fill="#fda4af" font-size="14" font-weight="800">CONSTANTE (Taquilla con candado)</text>
      <rect x="386" y="68" width="238" height="66" rx="10" fill="#160c14" stroke="#fb7185"/>
      <text x="402" y="88" fill="#fca5a5" font-size="10.5" font-family="monospace">const / final PI</text>
      <text x="608" y="88" text-anchor="end" fill="#fda4af" font-size="12">🔒</text>
      <text x="505" y="120" text-anchor="middle" fill="#eef2ff" font-size="20" font-weight="800" font-family="monospace">3.14  ≠  9.99 ✕</text>
      <text x="505" y="156" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Si intentas cambiarla, salta error</text>
      <text x="505" y="173" text-anchor="middle" fill="#fda4af" font-size="10.5">Java usa final · C/C++/C# usan const</text>
    </svg>`
  },

  "f1-3-tipos": {
    title: "Cajas de distinto tamaño y por qué 7 / 2 pierde el .5",
    caption: "Si metes el resultado de dividir dos números enteros en una caja entera, el ordenador recorta los decimales sin piedad.",
    svg: `<svg viewBox="0 0 680 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tipos de datos como cajas y truncamiento en 7 dividido entre 2">
      <rect x="8" y="8" width="664" height="209" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="24" y="24" width="142" height="72" rx="10" fill="#13203d" stroke="#22d3ee" stroke-width="1.6"/>
      <text x="95" y="46" text-anchor="middle" fill="#67e8f9" font-size="13" font-weight="800" font-family="monospace">int</text>
      <text x="95" y="66" text-anchor="middle" fill="#eef2ff" font-size="11.5">Solo enteros</text>
      <text x="95" y="84" text-anchor="middle" fill="#94a3b8" font-size="10.5">Ej: 7, -3, 100</text>

      <rect x="184" y="24" width="150" height="72" rx="10" fill="#1d1836" stroke="#a855f7" stroke-width="1.6"/>
      <text x="259" y="46" text-anchor="middle" fill="#e9d5ff" font-size="13" font-weight="800" font-family="monospace">double</text>
      <text x="259" y="66" text-anchor="middle" fill="#eef2ff" font-size="11.5">Con decimales</text>
      <text x="259" y="84" text-anchor="middle" fill="#94a3b8" font-size="10.5">Ej: 3.5, 7.25</text>

      <rect x="352" y="24" width="142" height="72" rx="10" fill="#271f11" stroke="#f59e0b" stroke-width="1.6"/>
      <text x="423" y="46" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="800" font-family="monospace">char</text>
      <text x="423" y="66" text-anchor="middle" fill="#eef2ff" font-size="11.5">1 sola letra</text>
      <text x="423" y="84" text-anchor="middle" fill="#94a3b8" font-size="10.5">Comilla simple 'A'</text>

      <rect x="512" y="24" width="144" height="72" rx="10" fill="#0f2922" stroke="#10b981" stroke-width="1.6"/>
      <text x="584" y="46" text-anchor="middle" fill="#6ee7b7" font-size="13" font-weight="800" font-family="monospace">boolean / bool</text>
      <text x="584" y="66" text-anchor="middle" fill="#eef2ff" font-size="11.5">Sí o No</text>
      <text x="584" y="84" text-anchor="middle" fill="#94a3b8" font-size="10.5">true / false</text>

      <rect x="24" y="116" width="308" height="84" rx="10" fill="#241521" stroke="#fb7185" stroke-width="1.8"/>
      <text x="178" y="138" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="800">TRAMPA: 7 / 2 (ambos int)</text>
      <text x="178" y="164" text-anchor="middle" fill="#eef2ff" font-size="17" font-weight="800" font-family="monospace">7 / 2  →  3  ✂️ .5</text>
      <text x="178" y="186" text-anchor="middle" fill="#cbd5e1" font-size="11">Corta el decimal, NO redondea a 4</text>

      <rect x="348" y="116" width="308" height="84" rx="10" fill="#0f2922" stroke="#10b981" stroke-width="1.8"/>
      <text x="502" y="138" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="800">SOLUCIÓN: Casting a double</text>
      <text x="502" y="164" text-anchor="middle" fill="#eef2ff" font-size="16" font-weight="800" font-family="monospace">(double) 7 / 2  →  3.5 ✓</text>
      <text x="502" y="186" text-anchor="middle" fill="#cbd5e1" font-size="11">Al convertir uno a decimal, guarda el .5</text>
    </svg>`
  },

  "f1-4-operadores": {
    title: "El resto (%) y las puertas lógicas && / ||",
    caption: "Módulo (%) te dice cuántos caramelos sobran. && exige las 2 llaves; || se conforma con 1.",
    svg: `<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Operador módulo y puertas lógicas AND y OR">
      <rect x="8" y="8" width="664" height="194" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="26" y="28" width="214" height="154" rx="12" fill="#13203d" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="133" y="52" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="800">MÓDULO (%)</text>
      <text x="133" y="76" text-anchor="middle" fill="#eef2ff" font-size="17" font-weight="800" font-family="monospace">17 % 5 = 2</text>
      <text x="133" y="102" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Repartes 17 entre 5:</text>
      <text x="133" y="121" text-anchor="middle" fill="#94a3b8" font-size="11">3 grupos de 5 (= 15)</text>
      <rect x="52" y="135" width="162" height="32" rx="8" fill="#291f10" stroke="#fbbf24"/>
      <text x="133" y="156" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="700">¡Sobran 2 caramelos!</text>

      <rect x="256" y="28" width="194" height="154" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="1.8"/>
      <text x="353" y="52" text-anchor="middle" fill="#e9d5ff" font-size="13.5" font-weight="800">&amp;&amp;  (Y estricto)</text>
      <text x="353" y="82" text-anchor="middle" fill="#eef2ff" font-size="12">Puerta con 2 candados:</text>
      <text x="353" y="108" text-anchor="middle" fill="#6ee7b7" font-size="12" font-family="monospace">true &amp;&amp; true → true</text>
      <text x="353" y="130" text-anchor="middle" fill="#fda4af" font-size="12" font-family="monospace">true &amp;&amp; false → false</text>
      <text x="353" y="160" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Si el 1º falla, ni mira el 2º</text>

      <rect x="466" y="28" width="188" height="154" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="1.8"/>
      <text x="560" y="52" text-anchor="middle" fill="#6ee7b7" font-size="13.5" font-weight="800">||  (O flexible)</text>
      <text x="560" y="82" text-anchor="middle" fill="#eef2ff" font-size="12">Basta con 1 llave:</text>
      <text x="560" y="108" text-anchor="middle" fill="#6ee7b7" font-size="12" font-family="monospace">true || false → true</text>
      <text x="560" y="130" text-anchor="middle" fill="#fda4af" font-size="12" font-family="monospace">false || false → false</text>
      <text x="560" y="160" text-anchor="middle" fill="#cbd5e1" font-size="10.5">! invierte: !true → false</text>
    </svg>`
  },

  "f1-5-incremento": {
    title: "Orden secreto: a++ vs ++a",
    caption: "Lee de izquierda a derecha: lo que ves primero es lo que pasa primero.",
    svg: `<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diferencia paso a paso entre post-incremento a++ y pre-incremento ++a">
      <rect x="8" y="8" width="664" height="189" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="26" y="24" width="302" height="158" rx="12" fill="#171f36" stroke="#f59e0b" stroke-width="2"/>
      <text x="177" y="48" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">b = a++  (Post-incremento)</text>
      <text x="177" y="70" text-anchor="middle" fill="#94a3b8" font-size="11">Partimos de a = 5</text>
      <circle cx="52" cy="96" r="10" fill="#f59e0b"/><text x="52" y="100" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">1</text>
      <text x="72" y="100" fill="#eef2ff" font-size="12">Primero entrega el 5 → b = 5</text>
      <circle cx="52" cy="126" r="10" fill="#f59e0b"/><text x="52" y="130" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">2</text>
      <text x="72" y="130" fill="#eef2ff" font-size="12">Después suma 1 a 'a' → a = 6</text>
      <rect x="62" y="144" width="230" height="26" rx="7" fill="#291f10"/>
      <text x="177" y="161" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="700" font-family="monospace">Final: a = 6 , b = 5</text>

      <rect x="352" y="24" width="302" height="158" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="503" y="48" text-anchor="middle" fill="#67e8f9" font-size="14" font-weight="800">b = ++a  (Pre-incremento)</text>
      <text x="503" y="70" text-anchor="middle" fill="#94a3b8" font-size="11">Partimos de a = 5</text>
      <circle cx="378" cy="96" r="10" fill="#22d3ee"/><text x="378" y="100" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">1</text>
      <text x="398" y="100" fill="#eef2ff" font-size="12">Primero suma 1 a 'a' → a = 6</text>
      <circle cx="378" cy="126" r="10" fill="#22d3ee"/><text x="378" y="130" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">2</text>
      <text x="398" y="130" fill="#eef2ff" font-size="12">Después entrega el 6 → b = 6</text>
      <rect x="388" y="144" width="230" height="26" rx="7" fill="#0d253a"/>
      <text x="503" y="161" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="700" font-family="monospace">Final: a = 6 , b = 6</text>
    </svg>`
  },

  "f1-6-condicionales": {
    title: "Cruce de caminos (if) y cascada sin freno (switch)",
    caption: "En un if solo tomas un camino. En un switch, si olvidas el freno (break), sigues cayendo por los pisos de abajo.",
    svg: `<svg viewBox="0 0 680 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bifurcación if else y caída en cascada de switch sin break">
      <rect x="8" y="8" width="664" height="209" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <text x="172" y="34" text-anchor="middle" fill="#67e8f9" font-size="13" font-weight="800">IF / ELSE (Cruce de caminos)</text>
      <polygon points="172,48 258,82 172,116 86,82" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="172" y="86" text-anchor="middle" fill="#eef2ff" font-size="12" font-weight="700">¿nota &gt;= 5?</text>

      <line x1="86" y1="82" x2="54" y2="82" stroke="#34d399" stroke-width="2"/>
      <line x1="54" y1="82" x2="54" y2="144" stroke="#34d399" stroke-width="2"/>
      <polygon points="48,144 54,154 60,144" fill="#34d399"/>
      <text x="72" y="132" fill="#6ee7b7" font-size="11" font-weight="700">SÍ</text>
      <rect x="20" y="156" width="120" height="40" rx="8" fill="#0f2922" stroke="#10b981"/>
      <text x="80" y="180" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700">"Aprobado"</text>

      <line x1="258" y1="82" x2="290" y2="82" stroke="#fb7185" stroke-width="2"/>
      <line x1="290" y1="82" x2="290" y2="144" stroke="#fb7185" stroke-width="2"/>
      <polygon points="284,144 290,154 296,144" fill="#fb7185"/>
      <text x="272" y="132" fill="#fda4af" font-size="11" font-weight="700">NO</text>
      <rect x="218" y="156" width="120" height="40" rx="8" fill="#241521" stroke="#fb7185"/>
      <text x="278" y="180" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="700">"Suspenso"</text>

      <line x1="358" y1="24" x2="358" y2="202" stroke="#1e293b" stroke-dasharray="5 5"/>

      <text x="516" y="34" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="800">SWITCH SIN BREAK (Cascada)</text>
      <rect x="406" y="50" width="220" height="36" rx="8" fill="#171f36" stroke="#64748b"/>
      <text x="516" y="72" text-anchor="middle" fill="#94a3b8" font-size="11.5" font-family="monospace">case 1: x = 10;</text>

      <rect x="406" y="96" width="220" height="38" rx="8" fill="#291f10" stroke="#f59e0b" stroke-width="2"/>
      <text x="516" y="119" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="700" font-family="monospace">case 2: x = 20; (¡sin break!)</text>

      <line x1="516" y1="134" x2="516" y2="152" stroke="#fb7185" stroke-width="2.5"/>
      <polygon points="510,150 516,160 522,150" fill="#fb7185"/>

      <rect x="406" y="162" width="220" height="38" rx="8" fill="#241521" stroke="#fb7185" stroke-width="2"/>
      <text x="516" y="185" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="700" font-family="monospace">case 3: x = 30; ← ¡Cae aquí!</text>
    </svg>`
  },

  "f1-7-bucles": {
    title: "Circuito en bucle: while vs do-while vs for",
    caption: "while mira el cartel antes de subir; do-while te da 1 vuelta gratis siempre; for lleva cuentavueltas.",
    svg: `<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativa visual de bucles while, do-while y for">
      <rect x="8" y="8" width="664" height="199" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="24" y="26" width="198" height="164" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="1.8"/>
      <text x="123" y="50" text-anchor="middle" fill="#67e8f9" font-size="13.5" font-weight="800">while</text>
      <rect x="44" y="64" width="158" height="32" rx="8" fill="#0b1224" stroke="#38bdf8"/>
      <text x="123" y="84" text-anchor="middle" fill="#eef2ff" font-size="11.5">1º ¿Se cumple?</text>
      <line x1="123" y1="96" x2="123" y2="114" stroke="#22d3ee" stroke-width="2"/>
      <polygon points="118,112 123,120 128,112" fill="#22d3ee"/>
      <rect x="44" y="122" width="158" height="30" rx="8" fill="#172a4a"/>
      <text x="123" y="141" text-anchor="middle" fill="#cbd5e1" font-size="11.5">2º Ejecuta vuelta</text>
      <text x="123" y="176" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="700">Mínimo: 0 vueltas</text>

      <rect x="241" y="26" width="198" height="164" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="1.8"/>
      <text x="340" y="50" text-anchor="middle" fill="#e9d5ff" font-size="13.5" font-weight="800">do - while</text>
      <rect x="261" y="64" width="158" height="32" rx="8" fill="#271c47"/>
      <text x="340" y="84" text-anchor="middle" fill="#eef2ff" font-size="11.5">1º Ejecuta SIEMPRE</text>
      <line x1="340" y1="96" x2="340" y2="114" stroke="#a855f7" stroke-width="2"/>
      <polygon points="335,112 340,120 345,112" fill="#a855f7"/>
      <rect x="261" y="122" width="158" height="30" rx="8" fill="#0b1224" stroke="#a855f7"/>
      <text x="340" y="141" text-anchor="middle" fill="#cbd5e1" font-size="11.5">2º ¿Repite? (lleva ;)</text>
      <text x="340" y="176" text-anchor="middle" fill="#e9d5ff" font-size="11" font-weight="700">Mínimo: 1 vuelta</text>

      <rect x="458" y="26" width="198" height="164" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="1.8"/>
      <text x="557" y="50" text-anchor="middle" fill="#6ee7b7" font-size="13.5" font-weight="800">for (cuentavueltas)</text>
      <text x="557" y="78" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-family="monospace">int i = 0;  ① inicio</text>
      <text x="557" y="106" text-anchor="middle" fill="#fde68a" font-size="11.5" font-family="monospace">i &lt; 3;      ② freno</text>
      <text x="557" y="134" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-family="monospace">i++         ③ suma 1</text>
      <text x="557" y="176" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">Sabes cuántas vueltas da</text>
    </svg>`
  },

  "f1-8-break-continue": {
    title: "Botón de saltar (continue) vs Botón de salir (break)",
    caption: "continue solo se salta la vuelta actual y sigue el circuito; break rompe la valla y sale del bucle.",
    svg: `<svg viewBox="0 0 680 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diferencia entre continue y break en un bucle de 1 a 4">
      <rect x="8" y="8" width="664" height="179" rx="14" fill="#0b1224" stroke="#1e293b"/>
      <text x="340" y="34" text-anchor="middle" fill="#cbd5e1" font-size="12" font-weight="700">Bucle del 1 al 4 · si i==2 → continue · si i==4 → break</text>

      <rect x="34" y="66" width="110" height="62" rx="10" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <text x="89" y="92" text-anchor="middle" fill="#6ee7b7" font-size="14" font-weight="800">i = 1</text>
      <text x="89" y="114" text-anchor="middle" fill="#eef2ff" font-size="11.5">Imprime 1 ✓</text>

      <line x1="146" y1="97" x2="178" y2="97" stroke="#64748b" stroke-width="2"/>
      <polygon points="178,92 186,97 178,102" fill="#94a3b8"/>

      <rect x="190" y="66" width="124" height="62" rx="10" fill="#291f10" stroke="#f59e0b" stroke-width="2"/>
      <text x="252" y="92" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">i = 2</text>
      <text x="252" y="114" text-anchor="middle" fill="#fde68a" font-size="11">continue ↷ salta</text>

      <path d="M 252 66 Q 325 36 398 66" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="4 3"/>
      <polygon points="393,61 402,68 392,70" fill="#f59e0b"/>

      <rect x="352" y="66" width="110" height="62" rx="10" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <text x="407" y="92" text-anchor="middle" fill="#6ee7b7" font-size="14" font-weight="800">i = 3</text>
      <text x="407" y="114" text-anchor="middle" fill="#eef2ff" font-size="11.5">Imprime 3 ✓</text>

      <line x1="464" y1="97" x2="496" y2="97" stroke="#64748b" stroke-width="2"/>
      <polygon points="496,92 504,97 496,102" fill="#94a3b8"/>

      <rect x="508" y="66" width="136" height="62" rx="10" fill="#241521" stroke="#fb7185" stroke-width="2"/>
      <text x="576" y="92" text-anchor="middle" fill="#fda4af" font-size="14" font-weight="800">i = 4</text>
      <text x="576" y="114" text-anchor="middle" fill="#fda4af" font-size="11">break ⛔ ¡FUERA!</text>

      <text x="340" y="164" text-anchor="middle" fill="#67e8f9" font-size="12.5" font-weight="700">Resultado en pantalla: 1 y 3</text>
    </svg>`
  },

  "f1-9-arrays": {
    title: "Fila de casilleros: siempre se empieza en el 0",
    caption: "Si hay 4 casilleros, los números van del 0 al 3. Pedir el casillero 4 da error porque no existe.",
    svg: `<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Array de 4 elementos con índices del 0 al 3 y error en índice 4">
      <rect x="8" y="8" width="664" height="189" rx="14" fill="#0b1224" stroke="#1e293b"/>
      <text x="340" y="34" text-anchor="middle" fill="#67e8f9" font-size="13" font-weight="700" font-family="monospace">int[] nums = { 10, 20, 30, 40 };  (Tamaño = 4)</text>

      <rect x="46" y="54" width="108" height="72" rx="10" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="100" y="98" text-anchor="middle" fill="#eef2ff" font-size="22" font-weight="800" font-family="monospace">10</text>
      <text x="100" y="148" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="700" font-family="monospace">nums[0]</text>
      <text x="100" y="166" text-anchor="middle" fill="#94a3b8" font-size="10.5">1º (planta baja)</text>

      <rect x="166" y="54" width="108" height="72" rx="10" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="220" y="98" text-anchor="middle" fill="#eef2ff" font-size="22" font-weight="800" font-family="monospace">20</text>
      <text x="220" y="148" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="700" font-family="monospace">nums[1]</text>
      <text x="220" y="166" text-anchor="middle" fill="#94a3b8" font-size="10.5">2º elemento</text>

      <rect x="286" y="54" width="108" height="72" rx="10" fill="#1d1836" stroke="#a855f7" stroke-width="2.2"/>
      <text x="340" y="98" text-anchor="middle" fill="#e9d5ff" font-size="22" font-weight="800" font-family="monospace">30</text>
      <text x="340" y="148" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="700" font-family="monospace">nums[2]</text>
      <text x="340" y="166" text-anchor="middle" fill="#cbd5e1" font-size="10.5">3º elemento</text>

      <rect x="406" y="54" width="108" height="72" rx="10" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <text x="460" y="98" text-anchor="middle" fill="#6ee7b7" font-size="22" font-weight="800" font-family="monospace">40</text>
      <text x="460" y="148" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700" font-family="monospace">nums[3]</text>
      <text x="460" y="166" text-anchor="middle" fill="#94a3b8" font-size="10.5">Último (N - 1)</text>

      <rect x="530" y="54" width="108" height="72" rx="10" fill="#241521" stroke="#fb7185" stroke-width="2" stroke-dasharray="5 4"/>
      <text x="584" y="98" text-anchor="middle" fill="#fda4af" font-size="20" font-weight="800">✕</text>
      <text x="584" y="148" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="700" font-family="monospace">nums[4]</text>
      <text x="584" y="166" text-anchor="middle" fill="#fda4af" font-size="10.5">¡No existe!</text>
    </svg>`
  },

  "f1-10-funciones": {
    title: "La máquina de zumos: entra fruta, sale zumo (return)",
    caption: "En paso por valor metes una fotocopia (tu original no cambia). En paso por referencia metes el original.",
    svg: `<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Función como máquina de zumos que recibe parámetros y devuelve un resultado con return">
      <rect x="8" y="8" width="664" height="194" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="26" y="42" width="150" height="84" rx="12" fill="#291f10" stroke="#f59e0b" stroke-width="2"/>
      <circle cx="44" cy="60" r="10" fill="#f59e0b"/><text x="44" y="64" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">1</text>
      <text x="106" y="64" text-anchor="middle" fill="#fde68a" font-size="12.5" font-weight="700">Ingredientes</text>
      <text x="101" y="90" text-anchor="middle" fill="#eef2ff" font-size="13" font-family="monospace">a = 4 , b = 6</text>
      <text x="101" y="112" text-anchor="middle" fill="#94a3b8" font-size="10.5">(Parámetros)</text>

      <line x1="178" y1="84" x2="216" y2="84" stroke="#f59e0b" stroke-width="2.5"/>
      <polygon points="216,78 226,84 216,90" fill="#f59e0b"/>

      <rect x="230" y="34" width="220" height="100" rx="14" fill="#1d1836" stroke="#a855f7" stroke-width="2.2"/>
      <circle cx="250" cy="54" r="10" fill="#a855f7"/><text x="250" y="58" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">2</text>
      <text x="348" y="58" text-anchor="middle" fill="#e9d5ff" font-size="13.5" font-weight="800">Función sumar(a, b)</text>
      <text x="340" y="88" text-anchor="middle" fill="#eef2ff" font-size="12.5">Hace su trabajo dentro</text>
      <text x="340" y="112" text-anchor="middle" fill="#67e8f9" font-size="12" font-family="monospace">return a + b;</text>

      <line x1="452" y1="84" x2="490" y2="84" stroke="#34d399" stroke-width="2.5"/>
      <polygon points="490,78 500,84 490,90" fill="#34d399"/>

      <rect x="504" y="42" width="150" height="84" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <circle cx="522" cy="60" r="10" fill="#10b981"/><text x="522" y="64" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">3</text>
      <text x="586" y="64" text-anchor="middle" fill="#6ee7b7" font-size="12.5" font-weight="700">Resultado</text>
      <text x="579" y="92" text-anchor="middle" fill="#eef2ff" font-size="18" font-weight="800" font-family="monospace">10</text>
      <text x="579" y="112" text-anchor="middle" fill="#94a3b8" font-size="10.5">(Sale con return)</text>

      <rect x="64" y="150" width="552" height="36" rx="9" fill="#13203d" stroke="#22d3ee"/>
      <text x="340" y="173" text-anchor="middle" fill="#cbd5e1" font-size="11.5">📄 <tspan fill="#67e8f9" font-weight="700">Por valor</tspan> = das una fotocopia (tu original no cambia) · 📌 <tspan fill="#fde68a" font-weight="700">Por referencia</tspan> = das el original</text>
    </svg>`
  },

  /* ======================== FASE 2: C Y C++ ======================== */
  "f2-1-c-estructura": {
    title: "Plantilla con huecos: cómo funciona printf en C",
    caption: "En C escribes una frase con huecos (%d, %f, %c) y luego le pasas las cajas que rellenan cada hueco en orden.",
    svg: `<svg viewBox="0 0 680 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cómo rellena printf los huecos %d y %c en C">
      <rect x="8" y="8" width="664" height="184" rx="14" fill="#0b1224" stroke="#1e293b"/>
      <rect x="30" y="28" width="620" height="50" rx="10" fill="#13203d" stroke="#22d3ee" stroke-width="1.8"/>
      <text x="340" y="59" text-anchor="middle" fill="#eef2ff" font-size="14" font-weight="700" font-family="monospace">printf("Nota: <tspan fill="#fbbf24">%d</tspan> | Grupo: <tspan fill="#34d399">%c</tspan>",  <tspan fill="#fbbf24">nota</tspan>,  <tspan fill="#34d399">grupo</tspan>);</text>

      <rect x="60" y="108" width="150" height="62" rx="10" fill="#291f10" stroke="#f59e0b"/>
      <text x="135" y="132" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="800" font-family="monospace">%d  →  int</text>
      <text x="135" y="154" text-anchor="middle" fill="#cbd5e1" font-size="11">Hueco para entero (9)</text>

      <rect x="265" y="108" width="150" height="62" rx="10" fill="#0f2922" stroke="#10b981"/>
      <text x="340" y="132" text-anchor="middle" fill="#6ee7b7" font-size="13" font-weight="800" font-family="monospace">%c  →  char</text>
      <text x="340" y="154" text-anchor="middle" fill="#cbd5e1" font-size="11">Hueco para 1 letra ('A')</text>

      <rect x="470" y="108" width="150" height="62" rx="10" fill="#1d1836" stroke="#a855f7"/>
      <text x="545" y="132" text-anchor="middle" fill="#e9d5ff" font-size="13" font-weight="800" font-family="monospace">%f / %s</text>
      <text x="545" y="154" text-anchor="middle" fill="#cbd5e1" font-size="11">Decimal (%f) · Texto (%s)</text>
    </svg>`
  },

  "f2-2-c-cadenas-sizeof": {
    title: "Cadena en C: vagones de letras + banderín final '\\0'",
    caption: "En C un texto es una fila de letras que SIEMPRE termina con un vagón invisible ('\\0') para avisar dónde acaba.",
    svg: `<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cadena Hola en C ocupando 5 bytes por el carácter nulo final">
      <rect x="8" y="8" width="664" height="189" rx="14" fill="#0b1224" stroke="#1e293b"/>
      <text x="340" y="34" text-anchor="middle" fill="#67e8f9" font-size="13" font-weight="700" font-family="monospace">char texto[] = "Hola";</text>

      <rect x="44" y="54" width="104" height="68" rx="10" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="96" y="96" text-anchor="middle" fill="#eef2ff" font-size="22" font-weight="800" font-family="monospace">'H'</text>
      <text x="96" y="142" text-anchor="middle" fill="#94a3b8" font-size="11">Byte 0</text>

      <rect x="160" y="54" width="104" height="68" rx="10" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="212" y="96" text-anchor="middle" fill="#eef2ff" font-size="22" font-weight="800" font-family="monospace">'o'</text>
      <text x="212" y="142" text-anchor="middle" fill="#94a3b8" font-size="11">Byte 1</text>

      <rect x="276" y="54" width="104" height="68" rx="10" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="328" y="96" text-anchor="middle" fill="#eef2ff" font-size="22" font-weight="800" font-family="monospace">'l'</text>
      <text x="328" y="142" text-anchor="middle" fill="#94a3b8" font-size="11">Byte 2</text>

      <rect x="392" y="54" width="104" height="68" rx="10" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="444" y="96" text-anchor="middle" fill="#eef2ff" font-size="22" font-weight="800" font-family="monospace">'a'</text>
      <text x="444" y="142" text-anchor="middle" fill="#94a3b8" font-size="11">Byte 3</text>

      <rect x="512" y="54" width="124" height="68" rx="10" fill="#241521" stroke="#fb7185" stroke-width="2.2"/>
      <text x="574" y="94" text-anchor="middle" fill="#fda4af" font-size="20" font-weight="800" font-family="monospace">'\\0' 🚩</text>
      <text x="574" y="142" text-anchor="middle" fill="#fda4af" font-size="11" font-weight="700">Byte 4 (FIN)</text>

      <rect x="108" y="156" width="464" height="28" rx="7" fill="#171f36" stroke="#a855f7"/>
      <text x="340" y="175" text-anchor="middle" fill="#e9d5ff" font-size="11.5" font-weight="700">strlen("Hola") = 4 letras  ·  sizeof("Hola") = 5 bytes (cuenta el '\\0')</text>
    </svg>`
  },

  "f2-3-c-punteros": {
    title: "Mapa de calles y casas: cómo funcionan & y * en C",
    caption: "`&x` pregunta el número de portal donde vive `x`. `*p` viaja a ese portal, abre la puerta y toca lo de dentro.",
    svg: `<svg viewBox="0 0 680 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Puntero como nota con la dirección postal de una casa en memoria">
      <rect x="8" y="8" width="664" height="209" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="28" y="34" width="230" height="122" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="2"/>
      <circle cx="48" cy="54" r="10" fill="#a855f7"/><text x="48" y="58" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">1</text>
      <text x="150" y="58" text-anchor="middle" fill="#e9d5ff" font-size="13" font-weight="800">Puntero: int *p</text>
      <text x="143" y="80" text-anchor="middle" fill="#94a3b8" font-size="11">Guarda una dirección postal</text>
      <rect x="54" y="92" width="178" height="44" rx="8" fill="#0b1224" stroke="#c084fc"/>
      <text x="143" y="120" text-anchor="middle" fill="#fde68a" font-size="16" font-weight="800" font-family="monospace">Portal 0x104</text>

      <path d="M 260 112 C 320 112, 345 112, 400 112" fill="none" stroke="#22d3ee" stroke-width="3"/>
      <polygon points="398,105 410,112 398,119" fill="#22d3ee"/>
      <rect x="278" y="76" width="114" height="26" rx="6" fill="#0f2922" stroke="#10b981"/>
      <text x="335" y="93" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700" font-family="monospace">*p = 50 🔑</text>

      <rect x="414" y="34" width="238" height="122" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <circle cx="434" cy="54" r="10" fill="#22d3ee"/><text x="434" y="58" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">2</text>
      <text x="542" y="58" text-anchor="middle" fill="#67e8f9" font-size="13" font-weight="800">Casa: int x (Portal 0x104)</text>
      <text x="533" y="80" text-anchor="middle" fill="#94a3b8" font-size="11">&amp;x te da "0x104"</text>
      <rect x="444" y="92" width="178" height="44" rx="8" fill="#0b1224" stroke="#38bdf8"/>
      <text x="533" y="120" text-anchor="middle" fill="#eef2ff" font-size="18" font-weight="800" font-family="monospace">10  →  50 ✓</text>

      <rect x="52" y="170" width="576" height="32" rx="8" fill="#171f36" stroke="#f59e0b"/>
      <text x="340" y="191" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="700">Truco: &amp; = "¿en qué calle vives?"  ·  * = "ve a esa calle y abre la puerta"</text>
    </svg>`
  },

  "f2-4-c-struct-memoria": {
    title: "Mochila rápida (Stack) vs Almacén gigante (Heap) y ficha struct",
    caption: "El Stack se vacía solo al terminar la función. En el Heap alquilas con `malloc` y devuelves con `free`.",
    svg: `<svg viewBox="0 0 680 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativa Stack frente a Heap con malloc y free más ficha struct">
      <rect x="8" y="8" width="664" height="209" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="24" y="26" width="196" height="172" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="122" y="50" text-anchor="middle" fill="#67e8f9" font-size="13.5" font-weight="800">🎒 STACK (Mochila)</text>
      <text x="122" y="74" text-anchor="middle" fill="#eef2ff" font-size="11.5">Pequeña y rapidísima</text>
      <rect x="42" y="88" width="160" height="44" rx="8" fill="#0b1224" stroke="#38bdf8"/>
      <text x="122" y="108" text-anchor="middle" fill="#cbd5e1" font-size="11" font-family="monospace">int edad = 20;</text>
      <text x="122" y="124" text-anchor="middle" fill="#cbd5e1" font-size="11" font-family="monospace">Empleado *e;</text>
      <text x="122" y="156" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">Se limpia SOLA</text>
      <text x="122" y="174" text-anchor="middle" fill="#94a3b8" font-size="10.5">al salir de la función</text>

      <rect x="238" y="26" width="214" height="172" rx="12" fill="#241521" stroke="#fb7185" stroke-width="2"/>
      <text x="345" y="50" text-anchor="middle" fill="#fda4af" font-size="13.5" font-weight="800">🏭 HEAP (Almacén)</text>
      <text x="345" y="74" text-anchor="middle" fill="#eef2ff" font-size="11.5">Enorme · Tú mandas</text>
      <rect x="256" y="88" width="178" height="44" rx="8" fill="#160c14" stroke="#fb7185"/>
      <text x="345" y="107" text-anchor="middle" fill="#fde68a" font-size="11" font-family="monospace">1. malloc(...) alquila</text>
      <text x="345" y="124" text-anchor="middle" fill="#6ee7b7" font-size="11" font-family="monospace">2. free(ptr) devuelve</text>
      <text x="345" y="156" text-anchor="middle" fill="#fda4af" font-size="11" font-weight="700">Si olvidas free()</text>
      <text x="345" y="174" text-anchor="middle" fill="#cbd5e1" font-size="10.5">= Fuga (Memory Leak)</text>

      <rect x="470" y="26" width="186" height="172" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="2"/>
      <text x="563" y="50" text-anchor="middle" fill="#e9d5ff" font-size="13.5" font-weight="800">🗂️ Ficha struct</text>
      <rect x="488" y="66" width="150" height="72" rx="8" fill="#0b1224" stroke="#c084fc"/>
      <text x="563" y="86" text-anchor="middle" fill="#e9d5ff" font-size="11.5" font-weight="700">Empleado</text>
      <text x="502" y="106" fill="#cbd5e1" font-size="11" font-family="monospace">id: 101</text>
      <text x="502" y="124" fill="#cbd5e1" font-size="11" font-family="monospace">salario: 2400</text>
      <text x="563" y="158" text-anchor="middle" fill="#67e8f9" font-size="11">Variable: e.id</text>
      <text x="563" y="176" text-anchor="middle" fill="#fde68a" font-size="11">Puntero: e-&gt;id</text>
    </svg>`
  },

  "f2-7-cpp-referencias": {
    title: "Apodo directo (Referencia &) vs Dirección postal (Puntero *)",
    caption: "En C++ una referencia es un apodo pegado para siempre a una variable. Nunca puede apuntar a la nada.",
    svg: `<svg viewBox="0 0 680 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diferencia entre referencia y puntero en C++">
      <rect x="8" y="8" width="664" height="179" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="28" y="26" width="300" height="142" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <text x="178" y="50" text-anchor="middle" fill="#6ee7b7" font-size="13.5" font-weight="800">REFERENCIA (int &amp;apodo = x)</text>
      <text x="178" y="78" text-anchor="middle" fill="#eef2ff" font-size="12">Es la MISMA persona con 2 nombres</text>
      <text x="178" y="106" text-anchor="middle" fill="#6ee7b7" font-size="11.5">✓ Obligatorio darle valor al nacer</text>
      <text x="178" y="128" text-anchor="middle" fill="#6ee7b7" font-size="11.5">✓ Nunca puede ser nula</text>
      <text x="178" y="150" text-anchor="middle" fill="#cbd5e1" font-size="11">No necesita * para usarla</text>

      <rect x="352" y="26" width="300" height="142" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="2"/>
      <text x="502" y="50" text-anchor="middle" fill="#e9d5ff" font-size="13.5" font-weight="800">PUNTERO (int *p = &amp;x)</text>
      <text x="502" y="78" text-anchor="middle" fill="#eef2ff" font-size="12">Es un papel con una dirección</text>
      <text x="502" y="106" text-anchor="middle" fill="#fde68a" font-size="11.5">• Puede empezar vacío (nullptr)</text>
      <text x="502" y="128" text-anchor="middle" fill="#fde68a" font-size="11.5">• Puede cambiar a otra casa luego</text>
      <text x="502" y="150" text-anchor="middle" fill="#cbd5e1" font-size="11">Necesita *p para abrir la puerta</text>
    </svg>`
  },

  "f2-8-cpp-clases": {
    title: "Vida de un objeto en C++: Constructor al nacer, ~Destructor al morir",
    caption: "Al crearse se ejecuta el constructor; al terminar la función se ejecuta solo el destructor (~Clase) para limpiar.",
    svg: `<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ciclo de vida RAII en C++ con constructor y destructor">
      <rect x="8" y="8" width="664" height="174" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="28" y="42" width="182" height="106" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <circle cx="48" cy="60" r="10" fill="#10b981"/><text x="48" y="64" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">1</text>
      <text x="124" y="65" text-anchor="middle" fill="#6ee7b7" font-size="13" font-weight="800">Nace el objeto</text>
      <text x="119" y="92" text-anchor="middle" fill="#eef2ff" font-size="12" font-family="monospace">Caja(10)</text>
      <text x="119" y="116" text-anchor="middle" fill="#cbd5e1" font-size="11">Constructor abre</text>
      <text x="119" y="132" text-anchor="middle" fill="#cbd5e1" font-size="11">y prepara datos</text>

      <line x1="212" y1="95" x2="244" y2="95" stroke="#22d3ee" stroke-width="2.5"/>
      <polygon points="244,89 254,95 244,101" fill="#22d3ee"/>

      <rect x="256" y="42" width="168" height="106" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <circle cx="276" cy="60" r="10" fill="#22d3ee"/><text x="276" y="64" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">2</text>
      <text x="346" y="65" text-anchor="middle" fill="#67e8f9" font-size="13" font-weight="800">Se usa</text>
      <text x="340" y="96" text-anchor="middle" fill="#eef2ff" font-size="11.5">private: oculto 🔒</text>
      <text x="340" y="120" text-anchor="middle" fill="#6ee7b7" font-size="11.5">public: botones 🔓</text>

      <line x1="426" y1="95" x2="458" y2="95" stroke="#fb7185" stroke-width="2.5"/>
      <polygon points="458,89 468,95 458,101" fill="#fb7185"/>

      <rect x="470" y="42" width="182" height="106" rx="12" fill="#241521" stroke="#fb7185" stroke-width="2"/>
      <circle cx="490" cy="60" r="10" fill="#fb7185"/><text x="490" y="64" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">3</text>
      <text x="566" y="65" text-anchor="middle" fill="#fda4af" font-size="13" font-weight="800">Sale del bloque }</text>
      <text x="561" y="92" text-anchor="middle" fill="#eef2ff" font-size="12" font-family="monospace">~Caja()</text>
      <text x="561" y="116" text-anchor="middle" fill="#cbd5e1" font-size="11">Destructor limpia</text>
      <text x="561" y="132" text-anchor="middle" fill="#cbd5e1" font-size="11">solo (patrón RAII)</text>
    </svg>`
  },

  /* ======================== FASE 3: POO, JAVA Y C# ======================== */
  "f3-1-poo-clases-objetos": {
    title: "Molde de galletas (Clase) → Galletas reales (Objetos)",
    caption: "De un solo molde (class) puedes hornear tantos objetos distintos como quieras usando la palabra `new`.",
    svg: `<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Clase como molde de galletas y objetos reales creados con new">
      <rect x="8" y="8" width="664" height="199" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="24" y="34" width="212" height="146" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="2" stroke-dasharray="6 4"/>
      <circle cx="44" cy="54" r="10" fill="#a855f7"/><text x="44" y="58" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">1</text>
      <text x="138" y="58" text-anchor="middle" fill="#e9d5ff" font-size="13.5" font-weight="800">CLASE (El Molde)</text>
      <text x="130" y="82" text-anchor="middle" fill="#c084fc" font-size="12" font-family="monospace">class Coche</text>
      <text x="130" y="108" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Datos: marca, velocidad</text>
      <text x="130" y="128" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Acciones: acelerar()</text>
      <text x="130" y="160" text-anchor="middle" fill="#94a3b8" font-size="10.5">Solo es el plano en papel</text>

      <line x1="238" y1="84" x2="314" y2="66" stroke="#22d3ee" stroke-width="2.2"/>
      <polygon points="312,60 322,64 314,72" fill="#22d3ee"/>
      <line x1="238" y1="126" x2="314" y2="144" stroke="#10b981" stroke-width="2.2"/>
      <polygon points="314,138 322,146 312,150" fill="#10b981"/>
      <rect x="244" y="92" width="76" height="24" rx="6" fill="#291f10" stroke="#f59e0b"/>
      <text x="282" y="108" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="800" font-family="monospace">new</text>

      <rect x="328" y="26" width="326" height="74" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <circle cx="348" cy="46" r="10" fill="#22d3ee"/><text x="348" y="50" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">2</text>
      <text x="498" y="50" text-anchor="middle" fill="#67e8f9" font-size="13" font-weight="800">Objeto 1 (c1) · En el Heap</text>
      <text x="492" y="78" text-anchor="middle" fill="#eef2ff" font-size="12" font-family="monospace">marca: "Seat"  |  velocidad: 50</text>

      <rect x="328" y="114" width="326" height="74" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <circle cx="348" cy="134" r="10" fill="#10b981"/><text x="348" y="138" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">3</text>
      <text x="498" y="138" text-anchor="middle" fill="#6ee7b7" font-size="13" font-weight="800">Objeto 2 (c2) · Independiente</text>
      <text x="492" y="166" text-anchor="middle" fill="#eef2ff" font-size="12" font-family="monospace">marca: "Toyota"  |  velocidad: 120</text>
    </svg>`
  },

  "f3-2-encapsulacion-acceso": {
    title: "Caja con candado (private) vs Ventanilla segura (public)",
    caption: "Encapsular es tapar los cables internos con `private` y dejar solo botones seguros (`public` o `{ get; set; }`).",
    svg: `<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Encapsulación: atributos private protegidos y ventanilla public">
      <rect x="8" y="8" width="664" height="189" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="26" y="34" width="160" height="136" rx="12" fill="#171f36" stroke="#64748b" stroke-width="1.8"/>
      <text x="106" y="64" text-anchor="middle" fill="#eef2ff" font-size="13" font-weight="800">Código externo</text>
      <text x="106" y="94" text-anchor="middle" fill="#fda4af" font-size="11" font-family="monospace">saldo = -999 ✕</text>
      <text x="106" y="114" text-anchor="middle" fill="#94a3b8" font-size="10.5">Bloqueado</text>
      <text x="106" y="144" text-anchor="middle" fill="#6ee7b7" font-size="11" font-family="monospace">ingresar(50) ✓</text>

      <line x1="188" y1="102" x2="238" y2="102" stroke="#10b981" stroke-width="2.5"/>
      <polygon points="238,96 248,102 238,108" fill="#10b981"/>

      <rect x="252" y="26" width="402" height="152" rx="14" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="453" y="50" text-anchor="middle" fill="#67e8f9" font-size="13.5" font-weight="800">Objeto Cuenta (Encapsulado)</text>

      <rect x="272" y="64" width="170" height="96" rx="10" fill="#0f2922" stroke="#10b981" stroke-width="1.8"/>
      <text x="357" y="86" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="800">🔓 Ventanilla public</text>
      <text x="357" y="110" text-anchor="middle" fill="#eef2ff" font-size="11">Revisa que sea &gt; 0</text>
      <text x="357" y="132" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Java: get/set</text>
      <text x="357" y="148" text-anchor="middle" fill="#cbd5e1" font-size="10.5">C#: { get; set; }</text>

      <line x1="444" y1="112" x2="466" y2="112" stroke="#34d399" stroke-width="2"/>
      <polygon points="466,107 474,112 466,117" fill="#34d399"/>

      <rect x="478" y="64" width="156" height="96" rx="10" fill="#241521" stroke="#fb7185" stroke-width="1.8"/>
      <text x="556" y="88" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="800">🔒 Caja private</text>
      <text x="556" y="116" text-anchor="middle" fill="#eef2ff" font-size="14" font-weight="800" font-family="monospace">saldo: 500€</text>
      <text x="556" y="142" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Nadie entra directo</text>
    </svg>`
  },

  "f3-4-herencia-final-sealed": {
    title: "Árbol familiar (Herencia) y candado final / sealed",
    caption: "El hijo recibe todo lo público del padre y añade lo suyo. Al nacer un hijo, siempre se ejecuta primero el constructor del padre.",
    svg: `<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Árbol familiar de herencia Animal a Perro con extends y dos puntos">
      <rect x="8" y="8" width="664" height="199" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="220" y="22" width="240" height="58" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="2"/>
      <text x="340" y="45" text-anchor="middle" fill="#e9d5ff" font-size="13.5" font-weight="800">Padre: Animal</text>
      <text x="340" y="66" text-anchor="middle" fill="#cbd5e1" font-size="11">respirar() · comer()</text>

      <line x1="280" y1="80" x2="180" y2="116" stroke="#22d3ee" stroke-width="2.2"/>
      <polygon points="185,119 174,118 181,109" fill="#22d3ee"/>
      <line x1="400" y1="80" x2="500" y2="116" stroke="#10b981" stroke-width="2.2"/>
      <polygon points="499,109 506,118 495,119" fill="#10b981"/>

      <rect x="34" y="120" width="286" height="72" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="177" y="143" text-anchor="middle" fill="#67e8f9" font-size="13" font-weight="800">Hijo en Java</text>
      <text x="177" y="164" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-family="monospace">class Perro extends Animal</text>
      <text x="177" y="182" text-anchor="middle" fill="#94a3b8" font-size="10.5">Padre: super() · Bloquear: final</text>

      <rect x="360" y="120" width="286" height="72" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <text x="503" y="143" text-anchor="middle" fill="#6ee7b7" font-size="13" font-weight="800">Hijo en C#</text>
      <text x="503" y="164" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-family="monospace">class Perro : Animal</text>
      <text x="503" y="182" text-anchor="middle" fill="#94a3b8" font-size="10.5">Padre: base() · Bloquear: sealed</text>
    </svg>`
  },

  "f3-5-polimorfismo-override": {
    title: "El mismo botón ▶ 'Play' funciona distinto en cada aparato",
    caption: "Polimorfismo significa llamar al mismo método (`sonido()` o `play()`) y que cada objeto responda a su manera.",
    svg: `<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Polimorfismo: un mismo botón Play ejecutando comportamientos distintos en tele, radio y consola">
      <rect x="8" y="8" width="664" height="199" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="220" y="22" width="240" height="50" rx="25" fill="#291f10" stroke="#f59e0b" stroke-width="2"/>
      <text x="340" y="52" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">▶ Botón único: play()</text>

      <line x1="270" y1="72" x2="120" y2="108" stroke="#22d3ee" stroke-width="2"/>
      <polygon points="124,111 114,109 121,102" fill="#22d3ee"/>
      <line x1="340" y1="72" x2="340" y2="108" stroke="#a855f7" stroke-width="2"/>
      <polygon points="335,106 340,114 345,106" fill="#a855f7"/>
      <line x1="410" y1="72" x2="560" y2="108" stroke="#10b981" stroke-width="2"/>
      <polygon points="559,102 566,109 556,111" fill="#10b981"/>

      <rect x="28" y="114" width="188" height="76" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="1.8"/>
      <text x="122" y="138" text-anchor="middle" fill="#67e8f9" font-size="13" font-weight="800">📺 Tele</text>
      <text x="122" y="160" text-anchor="middle" fill="#eef2ff" font-size="11.5">Pone una película</text>
      <text x="122" y="178" text-anchor="middle" fill="#94a3b8" font-size="10">@Override / override</text>

      <rect x="246" y="114" width="188" height="76" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="1.8"/>
      <text x="340" y="138" text-anchor="middle" fill="#e9d5ff" font-size="13" font-weight="800">📻 Radio</text>
      <text x="340" y="160" text-anchor="middle" fill="#eef2ff" font-size="11.5">Suena música FM</text>
      <text x="340" y="178" text-anchor="middle" fill="#94a3b8" font-size="10">@Override / override</text>

      <rect x="464" y="114" width="188" height="76" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="1.8"/>
      <text x="558" y="138" text-anchor="middle" fill="#6ee7b7" font-size="13" font-weight="800">🎮 Consola</text>
      <text x="558" y="160" text-anchor="middle" fill="#eef2ff" font-size="11.5">Arranca el juego</text>
      <text x="558" y="178" text-anchor="middle" fill="#94a3b8" font-size="10">C# exige virtual + override</text>
    </svg>`
  },

  "f3-6-abstractas-vs-interfaces": {
    title: "Molde a medio hacer (Abstracta) vs Contratos acumulables (Interfaces)",
    caption: "Solo puedes heredar de 1 clase padre, pero puedes firmar tantas interfaces (contratos) como necesites.",
    svg: `<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diferencia entre clase abstracta e interfaces">
      <rect x="8" y="8" width="664" height="189" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="26" y="26" width="300" height="154" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="2"/>
      <text x="176" y="50" text-anchor="middle" fill="#e9d5ff" font-size="13.5" font-weight="800">abstract class (Molde a medias)</text>
      <text x="176" y="76" text-anchor="middle" fill="#eef2ff" font-size="11.5">• Puede tener datos y constructor</text>
      <text x="176" y="98" text-anchor="middle" fill="#eef2ff" font-size="11.5">• Mezcla código hecho + huecos</text>
      <text x="176" y="120" text-anchor="middle" fill="#fda4af" font-size="11.5" font-weight="700">• Solo puedes heredar de UNA</text>
      <text x="176" y="154" text-anchor="middle" fill="#94a3b8" font-size="11">No se puede hacer new</text>

      <rect x="354" y="26" width="300" height="154" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <text x="504" y="50" text-anchor="middle" fill="#6ee7b7" font-size="13.5" font-weight="800">interface (Contrato de botones)</text>
      <text x="504" y="76" text-anchor="middle" fill="#eef2ff" font-size="11.5">• Lista de acciones obligatorias</text>
      <text x="504" y="98" text-anchor="middle" fill="#eef2ff" font-size="11.5">• Sin atributos de instancia ni constructor</text>
      <text x="504" y="120" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-weight="700">• Puedes firmar VARIAS a la vez ✓</text>
      <text x="504" y="154" text-anchor="middle" fill="#94a3b8" font-size="11">Ej: Volador, Nadador</text>
    </svg>`
  },

  "f3-7-excepciones": {
    title: "La red del trapecista: try, catch y finally",
    caption: "Si falla algo en `try`, la red `catch` evita que el programa se cierre de golpe. `finally` se ejecuta SIEMPRE.",
    svg: `<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flujo de excepciones try, catch y finally como red de trapecista">
      <rect x="8" y="8" width="664" height="189" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="24" y="38" width="184" height="128" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <circle cx="44" cy="58" r="10" fill="#22d3ee"/><text x="44" y="62" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">1</text>
      <text x="122" y="62" text-anchor="middle" fill="#67e8f9" font-size="13.5" font-weight="800">try { ... }</text>
      <text x="116" y="92" text-anchor="middle" fill="#eef2ff" font-size="11.5">🎪 El truco arriesgado</text>
      <text x="116" y="114" text-anchor="middle" fill="#fde68a" font-size="11" font-family="monospace">int x = 1 / 0; 💥</text>
      <text x="116" y="142" text-anchor="middle" fill="#94a3b8" font-size="10.5">Si falla, salta fuera</text>

      <line x1="210" y1="102" x2="240" y2="102" stroke="#fb7185" stroke-width="2.5"/>
      <polygon points="240,96 250,102 240,108" fill="#fb7185"/>

      <rect x="252" y="38" width="184" height="128" rx="12" fill="#241521" stroke="#fb7185" stroke-width="2"/>
      <circle cx="272" cy="58" r="10" fill="#fb7185"/><text x="272" y="62" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">2</text>
      <text x="350" y="62" text-anchor="middle" fill="#fda4af" font-size="13.5" font-weight="800">catch { ... }</text>
      <text x="344" y="92" text-anchor="middle" fill="#eef2ff" font-size="11.5">🕸️ La red de seguridad</text>
      <text x="344" y="114" text-anchor="middle" fill="#cbd5e1" font-size="11">Atrapa el golpe</text>
      <text x="344" y="142" text-anchor="middle" fill="#94a3b8" font-size="10.5">Solo entra si hubo fallo</text>

      <line x1="438" y1="102" x2="468" y2="102" stroke="#10b981" stroke-width="2.5"/>
      <polygon points="468,96 478,102 468,108" fill="#10b981"/>

      <rect x="480" y="38" width="176" height="128" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <circle cx="500" cy="58" r="10" fill="#10b981"/><text x="500" y="62" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">3</text>
      <text x="576" y="62" text-anchor="middle" fill="#6ee7b7" font-size="13.5" font-weight="800">finally { }</text>
      <text x="568" y="92" text-anchor="middle" fill="#eef2ff" font-size="11.5">💡 Apagar las luces</text>
      <text x="568" y="114" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">¡Se ejecuta SIEMPRE!</text>
      <text x="568" y="142" text-anchor="middle" fill="#94a3b8" font-size="10.5">Haya fallo o no</text>
    </svg>`
  },

  "f3-8-colecciones": {
    title: "Estantería (List) vs Bolsa sin repetidos (Set) vs Agenda (Map)",
    caption: "Elige la colección según lo que necesites: orden con repetidos (List), sin repetidos (Set) o buscar por clave (Map).",
    svg: `<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativa visual de List, Set y Map">
      <rect x="8" y="8" width="664" height="194" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="24" y="24" width="198" height="162" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="123" y="48" text-anchor="middle" fill="#67e8f9" font-size="13.5" font-weight="800">📚 LIST (Estantería)</text>
      <text x="123" y="76" text-anchor="middle" fill="#eef2ff" font-size="12" font-family="monospace">[0]"Ana" [1]"Ana"</text>
      <text x="123" y="106" text-anchor="middle" fill="#6ee7b7" font-size="11.5">✓ Mantiene orden</text>
      <text x="123" y="126" text-anchor="middle" fill="#6ee7b7" font-size="11.5">✓ Admite repetidos</text>
      <text x="123" y="162" text-anchor="middle" fill="#94a3b8" font-size="10.5">ArrayList / List&lt;T&gt;</text>

      <rect x="241" y="24" width="198" height="162" rx="12" fill="#291f10" stroke="#f59e0b" stroke-width="2"/>
      <text x="340" y="48" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="800">🎒 SET (Sin repes)</text>
      <text x="340" y="76" text-anchor="middle" fill="#eef2ff" font-size="12" font-family="monospace">{ "DNI1", "DNI2" }</text>
      <text x="340" y="106" text-anchor="middle" fill="#fda4af" font-size="11.5">✕ PROHÍBE repetidos</text>
      <text x="340" y="126" text-anchor="middle" fill="#cbd5e1" font-size="11.5">• Sin índice [0]</text>
      <text x="340" y="162" text-anchor="middle" fill="#94a3b8" font-size="10.5">HashSet&lt;T&gt;</text>

      <rect x="458" y="24" width="198" height="162" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="2"/>
      <text x="557" y="48" text-anchor="middle" fill="#e9d5ff" font-size="13.5" font-weight="800">📒 MAP (Agenda)</text>
      <text x="557" y="76" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-family="monospace">"Ana" → 600111</text>
      <text x="557" y="106" text-anchor="middle" fill="#6ee7b7" font-size="11.5">✓ Parejas Clave → Valor</text>
      <text x="557" y="126" text-anchor="middle" fill="#fde68a" font-size="11.5">✓ Claves únicas</text>
      <text x="557" y="162" text-anchor="middle" fill="#94a3b8" font-size="10.5">HashMap / Dictionary</text>
    </svg>`
  },

  "f3-9-genericos-lambda-gc": {
    title: "Caja con etiqueta <T> + Limpieza automática (Garbage Collector)",
    caption: "En Java y C# no llamas a `free()`: el Garbage Collector recoge solo los objetos que ya nadie usa.",
    svg: `<svg viewBox="0 0 680 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Genéricos T y recolector de basura automático">
      <rect x="8" y="8" width="664" height="179" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="26" y="26" width="300" height="142" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="176" y="50" text-anchor="middle" fill="#67e8f9" font-size="13.5" font-weight="800">Genérico Caja&lt;T&gt;</text>
      <text x="176" y="82" text-anchor="middle" fill="#eef2ff" font-size="12">Un mismo molde con pegatina:</text>
      <text x="176" y="108" text-anchor="middle" fill="#fde68a" font-size="11.5" font-family="monospace">Caja&lt;String&gt;  (solo textos)</text>
      <text x="176" y="130" text-anchor="middle" fill="#6ee7b7" font-size="11.5" font-family="monospace">Caja&lt;Integer&gt; (solo números)</text>
      <text x="176" y="154" text-anchor="middle" fill="#94a3b8" font-size="10.5">Avisa de errores antes de ejecutar</text>

      <rect x="354" y="26" width="300" height="142" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <text x="504" y="50" text-anchor="middle" fill="#6ee7b7" font-size="13.5" font-weight="800">🧹 Garbage Collector (GC)</text>
      <text x="504" y="82" text-anchor="middle" fill="#eef2ff" font-size="12">Camión de limpieza automático</text>
      <text x="504" y="108" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Objeto sin dueño → lo borra solo</text>
      <text x="504" y="130" text-anchor="middle" fill="#fde68a" font-size="11.5">Lambdas: Java (-&gt;) · C# (=&gt;)</text>
      <text x="504" y="154" text-anchor="middle" fill="#94a3b8" font-size="10.5">Evita olvidos de free/delete</text>
    </svg>`
  },

  /* ======================== FASE 4: JAKARTA EE Y .NET ======================== */
  "f4-1-ecosistema-java-jakarta": {
    title: "La muñeca rusa de Java: JVM dentro de JRE dentro de JDK",
    caption: "Si solo quieres abrir un programa Java te basta el JRE; si quieres programar necesitas el JDK completo.",
    svg: `<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Jerarquía JVM dentro de JRE dentro de JDK y paso de javax a jakarta">
      <rect x="8" y="8" width="664" height="199" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="26" y="24" width="380" height="168" rx="14" fill="#1d1836" stroke="#a855f7" stroke-width="2"/>
      <text x="44" y="47" fill="#e9d5ff" font-size="13" font-weight="800">JDK · Para PROGRAMAR (+ javac, jar)</text>

      <rect x="46" y="60" width="340" height="118" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="64" y="83" fill="#67e8f9" font-size="12.5" font-weight="800">JRE · Para EJECUTAR (+ librerías base)</text>

      <rect x="66" y="96" width="300" height="68" rx="10" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <text x="216" y="124" text-anchor="middle" fill="#6ee7b7" font-size="14" font-weight="800">JVM (Máquina Virtual)</text>
      <text x="216" y="146" text-anchor="middle" fill="#cbd5e1" font-size="11">Ejecuta Bytecode (.class) + Limpieza GC</text>

      <rect x="424" y="24" width="230" height="168" rx="14" fill="#291f10" stroke="#f59e0b" stroke-width="2"/>
      <text x="539" y="50" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="800">Cambio de nombre</text>
      <rect x="446" y="66" width="186" height="36" rx="8" fill="#241521" stroke="#fb7185"/>
      <text x="539" y="89" text-anchor="middle" fill="#fda4af" font-size="12" font-family="monospace">Antes: javax.*</text>
      <text x="539" y="121" text-anchor="middle" fill="#fbbf24" font-size="16" font-weight="800">↓</text>
      <rect x="446" y="130" width="186" height="40" rx="8" fill="#0f2922" stroke="#10b981"/>
      <text x="539" y="155" text-anchor="middle" fill="#6ee7b7" font-size="12.5" font-weight="800" font-family="monospace">Ahora: jakarta.*</text>
    </svg>`
  },

  "f4-2-arquitectura-contenedores": {
    title: "El restaurante web: Mesa (Cliente) → Camarero/Cocina (Servidor) → Despensa (BD)",
    caption: "Una web empresarial separa tareas como un restaurante: el cliente pide, el servidor cocina la lógica y la base de datos guarda los ingredientes.",
    svg: `<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arquitectura multicapa explicada como un restaurante">
      <rect x="8" y="8" width="664" height="194" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="22" y="34" width="138" height="106" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <circle cx="40" cy="52" r="10" fill="#22d3ee"/><text x="40" y="56" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">1</text>
      <text x="96" y="56" text-anchor="middle" fill="#67e8f9" font-size="12.5" font-weight="800">🍽️ Mesa</text>
      <text x="91" y="84" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-weight="700">Capa Cliente</text>
      <text x="91" y="106" text-anchor="middle" fill="#94a3b8" font-size="10.5">Navegador / Móvil</text>
      <text x="91" y="124" text-anchor="middle" fill="#67e8f9" font-size="10">Hace el pedido</text>

      <line x1="162" y1="87" x2="184" y2="87" stroke="#22d3ee" stroke-width="2.2"/>
      <polygon points="184,82 192,87 184,92" fill="#22d3ee"/>

      <rect x="194" y="34" width="144" height="106" rx="12" fill="#291f10" stroke="#f59e0b" stroke-width="2"/>
      <circle cx="212" cy="52" r="10" fill="#f59e0b"/><text x="212" y="56" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">2</text>
      <text x="272" y="56" text-anchor="middle" fill="#fde68a" font-size="12.5" font-weight="800">🧑‍🍳 Camarero</text>
      <text x="266" y="84" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-weight="700">Capa Web</text>
      <text x="266" y="106" text-anchor="middle" fill="#94a3b8" font-size="10.5">Servlets / REST</text>
      <text x="266" y="124" text-anchor="middle" fill="#fde68a" font-size="10">Tomcat / Jetty</text>

      <line x1="340" y1="87" x2="362" y2="87" stroke="#a855f7" stroke-width="2.2"/>
      <polygon points="362,82 370,87 362,92" fill="#a855f7"/>

      <rect x="372" y="34" width="144" height="106" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="2"/>
      <circle cx="390" cy="52" r="10" fill="#a855f7"/><text x="390" y="56" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">3</text>
      <text x="450" y="56" text-anchor="middle" fill="#e9d5ff" font-size="12.5" font-weight="800">🔥 Cocina</text>
      <text x="444" y="84" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-weight="700">Capa Negocio</text>
      <text x="444" y="106" text-anchor="middle" fill="#94a3b8" font-size="10.5">EJB / CDI / JTA</text>
      <text x="444" y="124" text-anchor="middle" fill="#e9d5ff" font-size="10">WildFly / Payara</text>

      <line x1="518" y1="87" x2="540" y2="87" stroke="#10b981" stroke-width="2.2"/>
      <polygon points="540,82 548,87 540,92" fill="#10b981"/>

      <rect x="550" y="34" width="108" height="106" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <circle cx="568" cy="52" r="10" fill="#10b981"/><text x="568" y="56" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">4</text>
      <text x="612" y="56" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="800">🗄️ Despensa</text>
      <text x="604" y="84" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-weight="700">Datos (BD)</text>
      <text x="604" y="106" text-anchor="middle" fill="#94a3b8" font-size="10.5">JDBC / JPA</text>
      <text x="604" y="124" text-anchor="middle" fill="#6ee7b7" font-size="10">SQL / Tablas</text>

      <rect x="56" y="156" width="568" height="30" rx="8" fill="#171f36" stroke="#38bdf8"/>
      <text x="340" y="176" text-anchor="middle" fill="#cbd5e1" font-size="11.5">☕ <tspan fill="#fde68a" font-weight="700">Tomcat</tspan> = solo Contenedor Web · 🏨 <tspan fill="#e9d5ff" font-weight="700">WildFly / GlassFish / Payara</tspan> = Servidor Completo</text>
    </svg>`
  },

  "f4-3-componentes-empaquetado": {
    title: "Cajas de envío en Jakarta EE: .jar → .war → .ear",
    caption: "Igual que empaquetas piezas en cajas pequeñas o grandes según lo que vayas a desplegar.",
    svg: `<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Empaquetado jar, war y ear en Jakarta EE">
      <rect x="8" y="8" width="664" height="174" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="24" y="26" width="194" height="138" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="121" y="52" text-anchor="middle" fill="#67e8f9" font-size="16" font-weight="800" font-family="monospace">.jar</text>
      <text x="121" y="78" text-anchor="middle" fill="#eef2ff" font-size="12" font-weight="700">📦 Caja de piezas</text>
      <text x="121" y="104" text-anchor="middle" fill="#cbd5e1" font-size="11">Librerías o lógica EJB</text>
      <text x="121" y="138" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">META-INF/MANIFEST.MF</text>

      <rect x="243" y="26" width="194" height="138" rx="12" fill="#291f10" stroke="#f59e0b" stroke-width="2"/>
      <text x="340" y="52" text-anchor="middle" fill="#fde68a" font-size="16" font-weight="800" font-family="monospace">.war</text>
      <text x="340" y="78" text-anchor="middle" fill="#eef2ff" font-size="12" font-weight="700">🏪 Tienda Web</text>
      <text x="340" y="104" text-anchor="middle" fill="#cbd5e1" font-size="11">Servlets, JSP, REST, HTML</text>
      <text x="340" y="138" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">WEB-INF/web.xml</text>

      <rect x="462" y="26" width="194" height="138" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="2"/>
      <text x="559" y="52" text-anchor="middle" fill="#e9d5ff" font-size="16" font-weight="800" font-family="monospace">.ear</text>
      <text x="559" y="78" text-anchor="middle" fill="#eef2ff" font-size="12" font-weight="700">🏬 Centro Comercial</text>
      <text x="559" y="104" text-anchor="middle" fill="#cbd5e1" font-size="11">Junta varios .war + .jar</text>
      <text x="559" y="138" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">META-INF/application.xml</text>
    </svg>`
  },

  "f4-4-arquitectura-dotnet": {
    title: "La fábrica políglota de .NET: varios idiomas, un solo motor (CLR)",
    caption: "C#, F# y VB.NET se traducen al mismo idioma intermedio (CIL) y el CLR los ejecuta en Windows, Linux o macOS.",
    svg: `<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flujo de compilación y ejecución en la plataforma .NET">
      <rect x="8" y="8" width="664" height="194" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="24" y="34" width="132" height="140" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="1.8"/>
      <text x="90" y="58" text-anchor="middle" fill="#67e8f9" font-size="12.5" font-weight="800">1. Idiomas</text>
      <text x="90" y="88" text-anchor="middle" fill="#eef2ff" font-size="12.5" font-weight="700">C# · F# · VB</text>
      <text x="90" y="116" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Reglas comunes:</text>
      <text x="90" y="136" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="700">CTS y CLS</text>

      <line x1="158" y1="104" x2="184" y2="104" stroke="#22d3ee" stroke-width="2.2"/>
      <polygon points="184,99 192,104 184,109" fill="#22d3ee"/>

      <rect x="194" y="34" width="150" height="140" rx="12" fill="#291f10" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="269" y="58" text-anchor="middle" fill="#fde68a" font-size="12.5" font-weight="800">2. Ensamblado</text>
      <text x="269" y="86" text-anchor="middle" fill="#eef2ff" font-size="13" font-weight="800" font-family="monospace">.dll / .exe</text>
      <text x="269" y="114" text-anchor="middle" fill="#cbd5e1" font-size="11">Código CIL/MSIL</text>
      <text x="269" y="134" text-anchor="middle" fill="#94a3b8" font-size="10.5">+ Metadatos</text>
      <text x="269" y="152" text-anchor="middle" fill="#94a3b8" font-size="10.5">+ Manifiesto</text>

      <line x1="346" y1="104" x2="372" y2="104" stroke="#a855f7" stroke-width="2.2"/>
      <polygon points="372,99 380,104 372,109" fill="#a855f7"/>

      <rect x="382" y="34" width="160" height="140" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="2"/>
      <text x="462" y="58" text-anchor="middle" fill="#e9d5ff" font-size="13" font-weight="800">3. Motor CLR</text>
      <text x="462" y="88" text-anchor="middle" fill="#6ee7b7" font-size="11.5">• JIT (traduce a CPU)</text>
      <text x="462" y="110" text-anchor="middle" fill="#67e8f9" font-size="11.5">• GC (limpia RAM)</text>
      <text x="462" y="132" text-anchor="middle" fill="#fde68a" font-size="11.5">• BCL (librería base)</text>
      <text x="462" y="154" text-anchor="middle" fill="#94a3b8" font-size="10.5">Igual que JVM en Java</text>

      <line x1="544" y1="104" x2="564" y2="104" stroke="#10b981" stroke-width="2.2"/>
      <polygon points="564,99 572,104 564,109" fill="#10b981"/>

      <rect x="574" y="54" width="84" height="100" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <text x="616" y="92" text-anchor="middle" fill="#6ee7b7" font-size="12.5" font-weight="800">CPU</text>
      <text x="616" y="114" text-anchor="middle" fill="#cbd5e1" font-size="10">Win / Linux</text>
      <text x="616" y="132" text-anchor="middle" fill="#cbd5e1" font-size="10">macOS</text>
    </svg>`
  },

  "f4-6-persistencia-java-jpa": {
    title: "Traductor mágico Objeto ↔ Tabla SQL (JPA / Hibernate)",
    caption: "Con JDBC escribes el SQL a mano; con JPA/Hibernate tus objetos Java se guardan solos como filas de la tabla.",
    svg: `<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapeo ORM entre clase Java @Entity y tabla SQL">
      <rect x="8" y="8" width="664" height="189" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="24" y="34" width="194" height="136" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="121" y="58" text-anchor="middle" fill="#67e8f9" font-size="13" font-weight="800">Objeto Java (@Entity)</text>
      <text x="42" y="86" fill="#e9d5ff" font-size="11.5" font-family="monospace">@Id id = 7</text>
      <text x="42" y="110" fill="#eef2ff" font-size="11.5" font-family="monospace">nombre = "Lucía"</text>
      <text x="121" y="148" text-anchor="middle" fill="#94a3b8" font-size="10.5">Mundo de Objetos</text>

      <line x1="220" y1="92" x2="256" y2="92" stroke="#a855f7" stroke-width="2.5"/>
      <polygon points="256,86 266,92 256,98" fill="#a855f7"/>
      <line x1="264" y1="114" x2="228" y2="114" stroke="#22d3ee" stroke-width="2.5"/>
      <polygon points="230,108 220,114 230,120" fill="#22d3ee"/>

      <rect x="270" y="42" width="144" height="120" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="2"/>
      <text x="342" y="72" text-anchor="middle" fill="#e9d5ff" font-size="13" font-weight="800">✨ ORM</text>
      <text x="342" y="96" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="700">JPA / Hibernate</text>
      <text x="342" y="118" text-anchor="middle" fill="#cbd5e1" font-size="10.5">(EF Core en .NET)</text>
      <text x="342" y="144" text-anchor="middle" fill="#67e8f9" font-size="10">Traduce a SQL solo</text>

      <line x1="416" y1="92" x2="452" y2="92" stroke="#10b981" stroke-width="2.5"/>
      <polygon points="452,86 462,92 452,98" fill="#10b981"/>
      <line x1="460" y1="114" x2="424" y2="114" stroke="#f59e0b" stroke-width="2.5"/>
      <polygon points="426,108 416,114 426,120" fill="#f59e0b"/>

      <rect x="466" y="34" width="190" height="136" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <text x="561" y="58" text-anchor="middle" fill="#6ee7b7" font-size="13" font-weight="800">Tabla SQL: alumnos</text>
      <rect x="484" y="74" width="154" height="24" rx="4" fill="#173d31"/>
      <text x="561" y="90" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700" font-family="monospace">ID   | NOMBRE</text>
      <rect x="484" y="102" width="154" height="26" rx="4" fill="#0b1224"/>
      <text x="561" y="120" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-family="monospace">7    | "Lucía"</text>
      <text x="561" y="152" text-anchor="middle" fill="#94a3b8" font-size="10.5">Base de Datos</text>
    </svg>`
  },

  "f4-7-persistencia-dotnet-ef": {
    title: "Grifo conectado (DataReader) vs Garrafa (DataSet) vs EF Core",
    caption: "En ADO.NET eliges entre leer directo del grifo (rápido) o llevarte una copia en garrafa. Con EF Core usas LINQ.",
    svg: `<svg viewBox="0 0 680 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativa ADO.NET DataReader, DataSet y EF Core">
      <rect x="8" y="8" width="664" height="179" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="24" y="26" width="198" height="144" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="123" y="50" text-anchor="middle" fill="#67e8f9" font-size="13" font-weight="800">🚰 DataReader</text>
      <text x="123" y="76" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-weight="700">Modo CONECTADO</text>
      <text x="123" y="102" text-anchor="middle" fill="#cbd5e1" font-size="11">Solo lectura, hacia delante</text>
      <text x="123" y="122" text-anchor="middle" fill="#6ee7b7" font-size="11">El más rápido</text>
      <text x="123" y="152" text-anchor="middle" fill="#94a3b8" font-size="10">ADO.NET bajo nivel</text>

      <rect x="241" y="26" width="198" height="144" rx="12" fill="#291f10" stroke="#f59e0b" stroke-width="2"/>
      <text x="340" y="50" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="800">🧴 DataSet</text>
      <text x="340" y="76" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-weight="700">Modo DESCONECTADO</text>
      <text x="340" y="102" text-anchor="middle" fill="#cbd5e1" font-size="11">Copia tablas en memoria</text>
      <text x="340" y="122" text-anchor="middle" fill="#fde68a" font-size="11">Rellenado por DataAdapter</text>
      <text x="340" y="152" text-anchor="middle" fill="#94a3b8" font-size="10">Cierra la conexión BD</text>

      <rect x="458" y="26" width="198" height="144" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <text x="557" y="50" text-anchor="middle" fill="#6ee7b7" font-size="13" font-weight="800">✨ EF Core (ORM)</text>
      <text x="557" y="76" text-anchor="middle" fill="#eef2ff" font-size="11.5" font-weight="700">Objetos C# + LINQ</text>
      <text x="557" y="102" text-anchor="middle" fill="#cbd5e1" font-size="11">DbContext + DbSet&lt;T&gt;</text>
      <text x="557" y="122" text-anchor="middle" fill="#6ee7b7" font-size="11">Sin escribir SQL a mano</text>
      <text x="557" y="152" text-anchor="middle" fill="#94a3b8" font-size="10">Equivalente a JPA</text>
    </svg>`
  },

  "f4-8-seguridad-jakarta": {
    title: "El portero con pulsera VIP: Autenticación vs Autorización y JWT",
    caption: "Primero enseñas el DNI (Autenticación = quién eres). Luego miran tu pulsera (Autorización = a dónde puedes entrar).",
    svg: `<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Autenticación frente a Autorización y estructura de un token JWT">
      <rect x="8" y="8" width="664" height="199" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="26" y="24" width="302" height="96" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <circle cx="46" cy="44" r="10" fill="#22d3ee"/><text x="46" y="48" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">1</text>
      <text x="184" y="48" text-anchor="middle" fill="#67e8f9" font-size="13" font-weight="800">🪪 AUTENTICACIÓN (¿Quién eres?)</text>
      <text x="177" y="74" text-anchor="middle" fill="#eef2ff" font-size="11.5">Enseñas tu DNI / usuario y clave</text>
      <text x="177" y="98" text-anchor="middle" fill="#fda4af" font-size="11" font-weight="700">Si falla → HTTP 401 Unauthorized</text>

      <rect x="352" y="24" width="302" height="96" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="2"/>
      <circle cx="372" cy="44" r="10" fill="#a855f7"/><text x="372" y="48" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">2</text>
      <text x="510" y="48" text-anchor="middle" fill="#e9d5ff" font-size="13" font-weight="800">🎟️ AUTORIZACIÓN (¿Qué puedes?)</text>
      <text x="503" y="74" text-anchor="middle" fill="#eef2ff" font-size="11.5">Miran tu pulsera VIP (@RolesAllowed)</text>
      <text x="503" y="98" text-anchor="middle" fill="#fda4af" font-size="11" font-weight="700">Si no tienes rol → HTTP 403 Forbidden</text>

      <rect x="26" y="136" width="628" height="56" rx="10" fill="#0f2922" stroke="#10b981" stroke-width="1.8"/>
      <text x="340" y="158" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="800">Pulsera digital JWT (3 partes separadas por puntos en Base64URL):</text>
      <text x="340" y="180" text-anchor="middle" fill="#eef2ff" font-size="12" font-family="monospace"><tspan fill="#fb7185">HEADER</tspan> . <tspan fill="#fde68a">PAYLOAD (datos SIN cifrar)</tspan> . <tspan fill="#67e8f9">SIGNATURE (firma anti-falsificación)</tspan></text>
    </svg>`
  },

  "f4-9-seguridad-dotnet-ataques": {
    title: "Los 3 trucos de engaño web (SQLi, XSS, CSRF) y su escudo",
    caption: "Memoriza cada engaño con su escudo exacto: cae en casi todos los tests de seguridad.",
    svg: `<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ataques SQL Injection, XSS y CSRF con sus defensas">
      <rect x="8" y="8" width="664" height="189" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="24" y="24" width="198" height="156" rx="12" fill="#241521" stroke="#fb7185" stroke-width="1.8"/>
      <text x="123" y="48" text-anchor="middle" fill="#fda4af" font-size="13" font-weight="800">💉 SQL Injection</text>
      <text x="123" y="74" text-anchor="middle" fill="#eef2ff" font-size="11">Cuela órdenes SQL en</text>
      <text x="123" y="92" text-anchor="middle" fill="#eef2ff" font-size="11">una caja de texto</text>
      <rect x="38" y="112" width="170" height="52" rx="8" fill="#0f2922" stroke="#10b981"/>
      <text x="123" y="134" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">🛡️ Escudo:</text>
      <text x="123" y="152" text-anchor="middle" fill="#eef2ff" font-size="10.5">Consultas parametrizadas</text>

      <rect x="241" y="24" width="198" height="156" rx="12" fill="#291f10" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="340" y="48" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="800">📜 XSS (Script)</text>
      <text x="340" y="74" text-anchor="middle" fill="#eef2ff" font-size="11">Cuela JavaScript malicioso</text>
      <text x="340" y="92" text-anchor="middle" fill="#eef2ff" font-size="11">en el navegador ajeno</text>
      <rect x="255" y="112" width="170" height="52" rx="8" fill="#0f2922" stroke="#10b981"/>
      <text x="340" y="134" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">🛡️ Escudo:</text>
      <text x="340" y="152" text-anchor="middle" fill="#eef2ff" font-size="10.5">Escapar HTML + HttpOnly</text>

      <rect x="458" y="24" width="198" height="156" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="1.8"/>
      <text x="557" y="48" text-anchor="middle" fill="#e9d5ff" font-size="13" font-weight="800">🎭 CSRF (Suplantar)</text>
      <text x="557" y="74" text-anchor="middle" fill="#eef2ff" font-size="11">Te engaña para pulsar</text>
      <text x="557" y="92" text-anchor="middle" fill="#eef2ff" font-size="11">una acción usando tu sesión</text>
      <rect x="472" y="112" width="170" height="52" rx="8" fill="#0f2922" stroke="#10b981"/>
      <text x="557" y="134" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">🛡️ Escudo:</text>
      <text x="557" y="152" text-anchor="middle" fill="#eef2ff" font-size="10.5">Token Anti-CSRF + SameSite</text>
    </svg>`
  },

  "f4-10-comparativa-jakarta-dotnet": {
    title: "Espejo 1 a 1: Mismas piezas, distinto nombre (Jakarta EE ↔ .NET)",
    caption: "No memorices dos mundos por separado: aprende las parejas espejo y no caerás en cruces trampa.",
    svg: `<svg viewBox="0 0 680 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Espejo visual entre piezas de Jakarta EE y .NET">
      <rect x="8" y="8" width="664" height="209" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <text x="175" y="32" text-anchor="middle" fill="#e9d5ff" font-size="13.5" font-weight="800">☕ JAKARTA EE (Java)</text>
      <text x="505" y="32" text-anchor="middle" fill="#6ee7b7" font-size="13.5" font-weight="800">🔷 PLATAFORMA .NET (C#)</text>

      <rect x="30" y="44" width="270" height="28" rx="6" fill="#1d1836" stroke="#a855f7"/><text x="165" y="63" text-anchor="middle" fill="#eef2ff" font-size="11.5">JVM  +  Bytecode (.class)</text>
      <text x="340" y="63" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="800">↔</text>
      <rect x="380" y="44" width="270" height="28" rx="6" fill="#0f2922" stroke="#10b981"/><text x="515" y="63" text-anchor="middle" fill="#eef2ff" font-size="11.5">CLR  +  CIL / MSIL (.dll)</text>

      <rect x="30" y="80" width="270" height="28" rx="6" fill="#1d1836" stroke="#a855f7"/><text x="165" y="99" text-anchor="middle" fill="#eef2ff" font-size="11.5">Maven / Gradle (paquetes)</text>
      <text x="340" y="99" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="800">↔</text>
      <rect x="380" y="80" width="270" height="28" rx="6" fill="#0f2922" stroke="#10b981"/><text x="515" y="99" text-anchor="middle" fill="#eef2ff" font-size="11.5">NuGet (.nupkg)</text>

      <rect x="30" y="116" width="270" height="28" rx="6" fill="#1d1836" stroke="#a855f7"/><text x="165" y="135" text-anchor="middle" fill="#eef2ff" font-size="11.5">JDBC (SQL a mano)</text>
      <text x="340" y="135" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="800">↔</text>
      <rect x="380" y="116" width="270" height="28" rx="6" fill="#0f2922" stroke="#10b981"/><text x="515" y="135" text-anchor="middle" fill="#eef2ff" font-size="11.5">ADO.NET (SQL a mano)</text>

      <rect x="30" y="152" width="270" height="28" rx="6" fill="#1d1836" stroke="#a855f7"/><text x="165" y="171" text-anchor="middle" fill="#eef2ff" font-size="11.5">JPA / Hibernate (ORM)</text>
      <text x="340" y="171" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="800">↔</text>
      <rect x="380" y="152" width="270" height="28" rx="6" fill="#0f2922" stroke="#10b981"/><text x="515" y="171" text-anchor="middle" fill="#eef2ff" font-size="11.5">Entity Framework Core (ORM)</text>

      <rect x="30" y="186" width="270" height="24" rx="6" fill="#13203d" stroke="#22d3ee"/><text x="165" y="202" text-anchor="middle" fill="#67e8f9" font-size="11">CDI (@Inject) · Jakarta Security</text>
      <text x="340" y="202" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="800">↔</text>
      <rect x="380" y="186" width="270" height="24" rx="6" fill="#13203d" stroke="#22d3ee"/><text x="515" y="202" text-anchor="middle" fill="#67e8f9" font-size="11">DI Nativa · ASP.NET Identity</text>
    </svg>`
  },

  "f4-12-soap-rest-grpc": {
    title: "3 formas de hablar entre servidores: SOAP vs REST vs gRPC",
    caption: "SOAP es formal y rígido (XML); REST es ligero y web (JSON); gRPC es binario ultrarrápido entre máquinas.",
    svg: `<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativa SOAP, REST y gRPC">
      <rect x="8" y="8" width="664" height="174" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="24" y="24" width="198" height="142" rx="12" fill="#291f10" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="123" y="48" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="800">📨 SOAP (Burofax)</text>
      <text x="123" y="76" text-anchor="middle" fill="#eef2ff" font-size="11.5">Siempre XML rígido</text>
      <text x="123" y="98" text-anchor="middle" fill="#cbd5e1" font-size="11">Contrato: WSDL</text>
      <text x="123" y="122" text-anchor="middle" fill="#fde68a" font-size="11" font-family="monospace">Java: JAX-WS</text>
      <text x="123" y="144" text-anchor="middle" fill="#94a3b8" font-size="10.5">.NET: WCF / CoreWCF</text>

      <rect x="241" y="24" width="198" height="142" rx="12" fill="#0f2922" stroke="#10b981" stroke-width="1.8"/>
      <text x="340" y="48" text-anchor="middle" fill="#6ee7b7" font-size="13.5" font-weight="800">💬 REST (WhatsApp)</text>
      <text x="340" y="76" text-anchor="middle" fill="#eef2ff" font-size="11.5">Ligero (JSON + HTTP)</text>
      <text x="340" y="98" text-anchor="middle" fill="#cbd5e1" font-size="11">GET / POST / PUT / DELETE</text>
      <text x="340" y="122" text-anchor="middle" fill="#6ee7b7" font-size="11" font-family="monospace">Java: JAX-RS</text>
      <text x="340" y="144" text-anchor="middle" fill="#94a3b8" font-size="10.5">.NET: ASP.NET Web API</text>

      <rect x="458" y="24" width="198" height="142" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="1.8"/>
      <text x="557" y="48" text-anchor="middle" fill="#67e8f9" font-size="13.5" font-weight="800">⚡ gRPC (Fibra)</text>
      <text x="557" y="76" text-anchor="middle" fill="#eef2ff" font-size="11.5">Binario ultrarrápido</text>
      <text x="557" y="98" text-anchor="middle" fill="#cbd5e1" font-size="11">HTTP/2 + Protobuf</text>
      <text x="557" y="122" text-anchor="middle" fill="#67e8f9" font-size="11">Ideal microservicios</text>
      <text x="557" y="144" text-anchor="middle" fill="#94a3b8" font-size="10.5">Archivo .proto</text>
    </svg>`
  },

  "f4-13-transacciones-acid": {
    title: "Transferencia todo-o-nada (ACID): COMMIT o ROLLBACK",
    caption: "Si se va la luz a mitad de una transferencia, el sistema deshace el paso 1 (Rollback) para que el dinero nunca desaparezca.",
    svg: `<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Transacción ACID con Commit y Rollback">
      <rect x="8" y="8" width="664" height="189" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="24" y="34" width="176" height="90" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <circle cx="42" cy="52" r="10" fill="#22d3ee"/><text x="42" y="56" text-anchor="middle" fill="#050811" font-size="10" font-weight="800">1</text>
      <text x="118" y="56" text-anchor="middle" fill="#67e8f9" font-size="12.5" font-weight="800">Restar 100€</text>
      <text x="112" y="84" text-anchor="middle" fill="#eef2ff" font-size="11.5">de tu cuenta</text>
      <text x="112" y="106" text-anchor="middle" fill="#94a3b8" font-size="10.5">(pendiente...)</text>

      <line x1="202" y1="79" x2="232" y2="79" stroke="#22d3ee" stroke-width="2.2"/>
      <polygon points="232,74 240,79 232,84" fill="#22d3ee"/>

      <rect x="242" y="34" width="176" height="90" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="2"/>
      <circle cx="260" cy="52" r="10" fill="#a855f7"/><text x="260" y="56" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">2</text>
      <text x="336" y="56" text-anchor="middle" fill="#e9d5ff" font-size="12.5" font-weight="800">Sumar 100€</text>
      <text x="330" y="84" text-anchor="middle" fill="#eef2ff" font-size="11.5">al destinatario</text>
      <text x="330" y="106" text-anchor="middle" fill="#fde68a" font-size="10.5">¿Salió bien?</text>

      <line x1="420" y1="62" x2="462" y2="50" stroke="#10b981" stroke-width="2.2"/>
      <polygon points="460,44 470,48 462,56" fill="#10b981"/>
      <rect x="474" y="24" width="182" height="50" rx="10" fill="#0f2922" stroke="#10b981" stroke-width="2"/>
      <text x="565" y="46" text-anchor="middle" fill="#6ee7b7" font-size="12.5" font-weight="800">✓ SÍ → COMMIT</text>
      <text x="565" y="64" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Se guarda para siempre</text>

      <line x1="420" y1="96" x2="462" y2="108" stroke="#fb7185" stroke-width="2.2"/>
      <polygon points="462,102 470,110 460,114" fill="#fb7185"/>
      <rect x="474" y="86" width="182" height="50" rx="10" fill="#241521" stroke="#fb7185" stroke-width="2"/>
      <text x="565" y="108" text-anchor="middle" fill="#fda4af" font-size="12.5" font-weight="800">↩️ NO → ROLLBACK</text>
      <text x="565" y="126" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Se deshace TODO (0 pérdidas)</text>

      <rect x="48" y="152" width="584" height="32" rx="8" fill="#171f36" stroke="#f59e0b"/>
      <text x="340" y="173" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="700">ACID: Atomicidad (todo/nada) · Consistencia · Aislamiento · Durabilidad</text>
    </svg>`
  },

  "f4-14-memoria-boxing-gc": {
    title: "Mesa rápida (Stack) vs Almacén por edades (GC Generacional)",
    caption: "El 90 % de los objetos mueren enseguida, por eso el camión de limpieza (GC) limpia casi siempre solo la zona joven (Gen 0 / Eden).",
    svg: `<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stack, Boxing y Garbage Collector generacional en JVM y CLR">
      <rect x="8" y="8" width="664" height="189" rx="14" fill="#0b1224" stroke="#1e293b"/>

      <rect x="24" y="26" width="194" height="152" rx="12" fill="#13203d" stroke="#22d3ee" stroke-width="2"/>
      <text x="121" y="50" text-anchor="middle" fill="#67e8f9" font-size="13" font-weight="800">📌 STACK (Mesa)</text>
      <text x="121" y="78" text-anchor="middle" fill="#eef2ff" font-size="11.5">Tipos Valor rápidos</text>
      <text x="121" y="102" text-anchor="middle" fill="#fde68a" font-size="11" font-family="monospace">int · bool · struct(C#)</text>
      <text x="121" y="132" text-anchor="middle" fill="#6ee7b7" font-size="11">Se limpia solo al salir</text>
      <text x="121" y="154" text-anchor="middle" fill="#94a3b8" font-size="10">Boxing → sube al Heap</text>

      <line x1="220" y1="102" x2="254" y2="102" stroke="#f59e0b" stroke-width="2.2"/>
      <polygon points="254,96 264,102 254,108" fill="#f59e0b"/>
      <text x="240" y="90" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">Boxing</text>

      <rect x="268" y="26" width="388" height="152" rx="12" fill="#1d1836" stroke="#a855f7" stroke-width="2"/>
      <text x="462" y="50" text-anchor="middle" fill="#e9d5ff" font-size="13" font-weight="800">🏭 HEAP · Limpieza por edades (GC)</text>

      <rect x="286" y="66" width="108" height="72" rx="8" fill="#0f2922" stroke="#10b981"/>
      <text x="340" y="90" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="800">Gen 0 / Eden</text>
      <text x="340" y="112" text-anchor="middle" fill="#eef2ff" font-size="10.5">Recién nacidos</text>
      <text x="340" y="128" text-anchor="middle" fill="#94a3b8" font-size="9.5">Limpia muy rápido</text>

      <text x="404" y="106" text-anchor="middle" fill="#94a3b8" font-size="13">→</text>

      <rect x="414" y="66" width="104" height="72" rx="8" fill="#291f10" stroke="#f59e0b"/>
      <text x="466" y="90" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="800">Gen 1 / S0-S1</text>
      <text x="466" y="112" text-anchor="middle" fill="#eef2ff" font-size="10.5">Supervivientes</text>
      <text x="466" y="128" text-anchor="middle" fill="#94a3b8" font-size="9.5">Zona intermedia</text>

      <text x="528" y="106" text-anchor="middle" fill="#94a3b8" font-size="13">→</text>

      <rect x="538" y="66" width="102" height="72" rx="8" fill="#241521" stroke="#fb7185"/>
      <text x="589" y="90" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="800">Gen 2 / Old</text>
      <text x="589" y="112" text-anchor="middle" fill="#eef2ff" font-size="10.5">Veteranos</text>
      <text x="589" y="128" text-anchor="middle" fill="#94a3b8" font-size="9.5">Limpia poco</text>

      <text x="462" y="164" text-anchor="middle" fill="#cbd5e1" font-size="10.5">El GC solo libera RAM · Archivos/SQL se cierran con using (C#) o try-with-resources (Java)</text>
    </svg>`
  }
};
