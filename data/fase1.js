window.CURRICULUM.push(
  {
    id: "f1-1-compilador",
    module: "Fase 1: Fundamentos y Trazas",
    langLabel: "Conceptos Base",
    title: "1.1 Programar, compilador e intérprete",
    analogy: "Analogía: Un compilador traduce todo un libro antes de leerlo; un intérprete traduce frase a frase en directo mientras alguien habla.",
    explanation: "El código fuente son las instrucciones que escribes en un idioma legible. La máquina solo entiende ceros y unos (código máquina). C y C++ se compilan directamente a código máquina (muy rápidos). Java y C# usan un paso intermedio (bytecode/IL) ejecutado por una máquina virtual (JVM o CLR).",
    points: 20,
    quiz: {
      question: "En un examen de oposición: ¿cuál es la diferencia principal entre un compilador (como en C) y un intérprete?",
      options: [
        "El compilador traduce todo el código fuente antes de ejecutarlo; el intérprete lo traduce y ejecuta línea a línea",
        "El compilador solo funciona si hay conexión a internet",
        "El intérprete genera siempre un archivo .exe nativo para Windows",
        "No hay ninguna diferencia, ambos significan lo mismo"
      ],
      correctIndex: 0,
      optionExplanations: [
        "¡Exacto! El compilador genera el ejecutable completo antes de correr; el intérprete va traduciendo sobre la marcha.",
        "Falso: compilar ocurre en tu equipo sin necesidad de internet.",
        "Falso: generar un .exe nativo es propio de un compilador, no de un intérprete.",
        "Falso: cambian tanto en velocidad de ejecución como en la forma de detectar errores."
      ]
    },
    practice: {
      prompt: "Ordena mentalmente el flujo de un lenguaje compilado completando los 2 pasos que faltan: escribe 'codigo_fuente' y 'codigo_maquina'.",
      starterCode: 'paso1 = "___"\npaso2 = "compilador"\npaso3 = "___"',
      hint: "En paso1 pon \"codigo_fuente\" y en paso3 pon \"codigo_maquina\".",
      validate(code) {
        const p1 = code.match(/paso1\s*=\s*"([^"]+)"/);
        const p3 = code.match(/paso3\s*=\s*"([^"]+)"/);
        if (!p1 || p1[1].toLowerCase() !== "codigo_fuente") {
          return { ok: false, message: "paso1 debe ser exactamente \"codigo_fuente\"." };
        }
        if (!p3 || p3[1].toLowerCase() !== "codigo_maquina") {
          return { ok: false, message: "paso3 debe ser exactamente \"codigo_maquina\"." };
        }
        return {
          ok: true,
          output: "codigo_fuente -> [compilador] -> codigo_maquina (0s y 1s)",
          message: "¡Perfecto! Ese es el viaje que hace un programa en C o C++."
        };
      }
    }
  },
  {
    id: "f1-2-variables",
    module: "Fase 1: Fundamentos y Trazas",
    langLabel: "Memoria",
    title: "1.2 Variables, constantes y memoria",
    analogy: "Analogía: La memoria RAM es un armario gigante con taquillas numeradas. Una variable es una taquilla cuyo contenido puedes cambiar; una constante es una taquilla sellada con candado.",
    explanation: "Cada variable tiene un nombre, un tipo y una dirección en memoria. Si intentas cambiar una constante (const / final), el compilador dará error. Esto protege datos fijos como el IVA o el número PI.",
    points: 20,
    quiz: {
      question: "Si declaras 'const int MAX = 10;' y luego intentas hacer 'MAX = 20;', ¿qué ocurre?",
      options: [
        "MAX pasa a valer 20 sin problemas",
        "MAX pasa a valer 30 porque se suman",
        "Error de compilación: no se puede reasignar una constante",
        "El programa borra la variable MAX"
      ],
      correctIndex: 2,
      optionExplanations: [
        "Falso: una constante prohíbe cambiar su valor tras inicializarla.",
        "Falso: el signo '=' asigna, no suma, y además es constante.",
        "¡Correcto! Al estar marcada como constante, el compilador bloquea cualquier intento de modificarla.",
        "Falso: el compilador detiene la compilación con un error antes de ejecutar."
      ]
    },
    practice: {
      prompt: "Declara una constante llamada PI con valor 3.14 y una variable llamada edad con tu edad.",
      starterCode: 'const PI = ___\nedad = ___',
      hint: "Escribe const PI = 3.14 y edad = 25 (o cualquier número entero).",
      validate(code) {
        const pi = code.match(/const\s+PI\s*=\s*(3\.14\d*)/);
        const edad = code.match(/edad\s*=\s*(\d+)/);
        if (!pi) return { ok: false, message: "Asigna 3.14 a const PI." };
        if (!edad) return { ok: false, message: "Asigna un número entero a edad." };
        return {
          ok: true,
          output: `Taquilla sellada [PI]: ${pi[1]}\nTaquilla editable [edad]: ${edad[1]}`,
          message: "¡Bien! Ya distingues entre un dato fijo (constante) y uno cambiante (variable)."
        };
      }
    }
  },
  {
    id: "f1-3-tipos",
    module: "Fase 1: Fundamentos y Trazas",
    langLabel: "Tipos de datos",
    title: "1.3 Tipos primitivos y conversión (casting)",
    analogy: "Analogía: No guardas sopa en un sobre de papel ni una carta en una botella. Cada dato necesita su envase: enteros (int), decimales (double), una letra (char) o sí/no (boolean).",
    explanation: "En lenguajes tipados (C, C++, C#, Java), debes indicar qué tipo cabe en cada caja. Ojo de examen: si divides dos enteros como 5 / 2, se pierde la parte decimal y da 2. Para evitarlo se convierte un tipo (casting): (double)5 / 2 = 2.5.",
    points: 20,
    quiz: {
      question: "En Java, C o C#, ¿qué resultado devuelve la operación entera '7 / 2' si ambos son int?",
      options: [
        "3.5",
        "3",
        "4",
        "1"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Falso: al ser ambos int, se descarta la parte decimal (truncamiento).",
        "¡Exacto! La división entera trunca los decimales: 7 / 2 da 3.",
        "Falso: no redondea hacia arriba, simplemente corta el .5.",
        "Falso: 1 sería el resto (7 % 2), no el cociente."
      ]
    },
    practice: {
      prompt: "Corrige el tipo de 'nota' para que guarde decimales (usa 'double') y el de 'aprobado' para verdadero/falso (usa 'boolean').",
      starterCode: '___ nota = 7.5;\n___ aprobado = true;\nchar letra = \'A\';',
      hint: "Sustituye el primer ___ por double y el segundo por boolean.",
      validate(code) {
        const hasDouble = /double\s+nota\s*=\s*7\.5\s*;/.test(code);
        const hasBool = /boolean\s+aprobado\s*=\s*true\s*;/.test(code);
        if (!hasDouble) return { ok: false, message: "Usa 'double' para guardar el número decimal 7.5." };
        if (!hasBool) return { ok: false, message: "Usa 'boolean' para guardar true/false." };
        return {
          ok: true,
          output: "nota (double) = 7.5\naprobado (boolean) = true\nletra (char) = 'A'",
          message: "¡Genial! Además recuerda: char usa comillas simples 'A' y String usa comillas dobles \"Hola\"."
        };
      }
    }
  },
  {
    id: "f1-4-operadores",
    module: "Fase 1: Fundamentos y Trazas",
    langLabel: "Operadores",
    title: "1.4 Módulo (%) y operadores lógicos",
    analogy: "Analogía: El operador módulo (%) es lo que sobra al repartir caramelos a partes iguales. Y && (Y) exige que se cumplan todas las condiciones, mientras || (O) se conforma con una.",
    explanation: "El operador % (módulo) devuelve el resto de una división entera (ej. 10 % 3 = 1; muy usado para saber si un número es par: n % 2 == 0). En lógica: && es Y, || es O, y ! invierte (NO).",
    points: 20,
    quiz: {
      question: "¿Qué valor booleano devuelve la expresión: (10 % 2 == 0) && !(5 > 3)?",
      options: [
        "true",
        "false",
        "0",
        "Error de sintaxis"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Falso: aunque 10 % 2 == 0 es true, !(5 > 3) es !true = false. true && false da false.",
        "¡Correcto! Como el operador && necesita ambos lados verdaderos y el segundo es falso, el resultado es false.",
        "Falso: los operadores relacionales y lógicos evalúan a booleano.",
        "Falso: la expresión es sintácticamente válida."
      ]
    },
    practice: {
      prompt: "Calcula el resto de dividir 17 entre 5 usando el operador % para completar 'resto'.",
      starterCode: 'int resto = 17 ___ 5;',
      hint: "Sustituye ___ por el símbolo de módulo: %",
      validate(code) {
        if (!/int\s+resto\s*=\s*17\s*%\s*5\s*;/.test(code)) {
          return { ok: false, message: "Usa el operador % entre 17 y 5: int resto = 17 % 5;" };
        }
        return {
          ok: true,
          output: "17 % 5 = 2 (porque 5*3 = 15 y sobran 2)",
          message: "¡Exacto! El operador % cae muchísimo en preguntas para detectar pares o múltiplos."
        };
      }
    }
  },
  {
    id: "f1-5-incremento",
    module: "Fase 1: Fundamentos y Trazas",
    langLabel: "Traza de examen",
    title: "1.5 Trampa clásica: i++ vs ++i",
    analogy: "Analogía: i++ es 'dame primero el dinero y luego lo apuntas en la libreta'; ++i es 'apunta primero el incremento en la libreta y luego me das el nuevo total'.",
    explanation: "Post-incremento (i++): primero usa el valor actual de i en la expresión y después le suma 1. Pre-incremento (++i): primero suma 1 a i y después usa el valor ya sumado. Además, x += 3 equivale a x = x + 3.",
    points: 25,
    quiz: {
      question: "Traza real: Si int a = 5; int b = a++; ¿qué valen 'a' y 'b' al terminar?",
      options: [
        "a = 5, b = 5",
        "a = 6, b = 6",
        "a = 6, b = 5",
        "a = 5, b = 6"
      ],
      correctIndex: 2,
      optionExplanations: [
        "Falso: 'a' sí se incrementa a 6 después de asignarse a 'b'.",
        "Falso: eso ocurriría con b = ++a (pre-incremento), no con a++.",
        "¡Clavado! Como es post-incremento (a++), 'b' recibe primero el 5 y luego 'a' sube a 6.",
        "Falso: 'b' toma el valor antiguo (5) y 'a' queda en 6."
      ]
    },
    practice: {
      prompt: "Simula mentalmente y escribe el valor final de 'x' e 'y' tras ejecutar: int x = 10; int y = ++x; x += 2;",
      starterCode: 'valor_x = ___\nvalor_y = ___',
      hint: "++x sube x a 11 y se lo da a y (y=11). Luego x += 2 suma 2 a x (11 + 2 = 13).",
      validate(code) {
        const vx = code.match(/valor_x\s*=\s*(\d+)/);
        const vy = code.match(/valor_y\s*=\s*(\d+)/);
        if (!vx || !vy) return { ok: false, message: "Escribe números en valor_x y valor_y." };
        if (vx[1] !== "13" || vy[1] !== "11") {
          return { ok: false, message: "Revisa la traza: ++x primero incrementa a 11 (y=11), luego x+=2 deja x en 13." };
        }
        return {
          ok: true,
          output: "y = 11\nx = 13",
          message: "¡Brutal! Acabas de resolver una de las preguntas trampa más repetidas en oposiciones."
        };
      }
    }
  },
  {
    id: "f1-6-condicionales",
    module: "Fase 1: Fundamentos y Trazas",
    langLabel: "Flujo",
    title: "1.6 Condicionales: if/else y switch sin break",
    analogy: "Analogía: if/else es un cruce de carreteras con señales. switch es un ascensor: si no pones freno (break) al llegar a tu planta, sigue cayendo hacia las plantas siguientes.",
    explanation: "Con if / else if / else solo se ejecuta la primera rama verdadera. En switch(valor), si coincide un case y OLVIDAS poner break;, el programa sigue ejecutando los casos de abajo (efecto cascada o fall-through).",
    points: 20,
    quiz: {
      question: "En switch(2) { case 1: x=10; case 2: x=20; case 3: x=30; }, sin ningún 'break', ¿cuánto vale x al final?",
      options: [
        "10",
        "20",
        "30",
        "Da error de compilación por faltar break"
      ],
      correctIndex: 2,
      optionExplanations: [
        "Falso: entra en el case 2, se salta el case 1.",
        "Falso: pone x=20, pero al no haber break sigue hacia el case 3.",
        "¡Exacto! Entra en case 2 (x=20) y al faltar break cae al case 3 (x=30).",
        "Falso: en C, C++, Java y C# (con cuerpo) olvidar break en C/C++/Java compila pero provoca caída en cascada."
      ]
    },
    practice: {
      prompt: "Completa el condicional para que si 'nota >= 5' muestre Aprobado y añada el 'break;' que falta en el switch.",
      starterCode: 'if (nota ___ 5) {\n  mostrar "Aprobado";\n}\nswitch (opcion) {\n  case 1: mostrar "Uno"; ___\n  default: mostrar "Otro";\n}',
      hint: "Usa >= para mayor o igual, y escribe break; después de mostrar \"Uno\";",
      validate(code) {
        if (!/if\s*\(\s*nota\s*>=\s*5\s*\)/.test(code)) {
          return { ok: false, message: "Falta '>= 5' dentro del paréntesis del if." };
        }
        if (!/case\s+1\s*:[\s\S]*break\s*;/.test(code)) {
          return { ok: false, message: "Añade 'break;' al final del case 1 para evitar el efecto cascada." };
        }
        return {
          ok: true,
          output: "Condicional correcto: >= 5\ncase 1 detenido correctamente con break;",
          message: "¡Perfecto! Ya controlas if/else y evitas la trampa del switch sin break."
        };
      }
    }
  },
  {
    id: "f1-7-bucles",
    module: "Fase 1: Fundamentos y Trazas",
    langLabel: "Bucles",
    title: "1.7 Bucles: while, do-while y for",
    analogy: "Analogía: while pregunta antes de entrar a la noria; do-while te da 1 vuelta obligatoria y luego pregunta si quieres repetir; for ya sabe cuántas vueltas dará desde el principio.",
    explanation: "Un bucle repite código mientras una condición sea verdadera. Diferencia clave de examen: while puede ejecutarse 0 veces si la condición es falsa al inicio; do-while se ejecuta SIEMPRE al menos 1 vez porque evalúa al final.",
    points: 20,
    quiz: {
      question: "Si int n = 10; y ejecutamos: do { n++; } while (n < 5); ¿cuánto vale n al terminar?",
      options: [
        "10",
        "11",
        "5",
        "Bucle infinito"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Falso: al ser do-while entra al menos una vez antes de comprobar n < 5.",
        "¡Correcto! Entra una vez, suma n++ (pasa a 11), ve que 11 < 5 es falso y sale.",
        "Falso: n empieza en 10 y solo sube una vez.",
        "Falso: 11 < 5 es falso, así que termina inmediatamente."
      ]
    },
    practice: {
      prompt: "Completa este bucle for para que cuente del 1 al 3 (i = 1; i <= 3; i++).",
      starterCode: 'for (int i = 1; i ___ 3; ___) {\n  mostrar i;\n}',
      hint: "La condición es <= y el incremento es i++",
      validate(code) {
        if (!/for\s*\(\s*int\s+i\s*=\s*1\s*;\s*i\s*<=\s*3\s*;\s*(i\+\+|\+\+i)\s*\)/.test(code)) {
          return { ok: false, message: "Revisa la cabecera del for: for (int i = 1; i <= 3; i++)" };
        }
        return {
          ok: true,
          output: "Vuelta 1: i = 1\nVuelta 2: i = 2\nVuelta 3: i = 3",
          message: "¡Excelente! El bucle for es la base para recorrer listas y tablas."
        };
      }
    }
  },
  {
    id: "f1-8-break-continue",
    module: "Fase 1: Fundamentos y Trazas",
    langLabel: "Traza de bucles",
    title: "1.8 Control: break vs continue y bucles anidados",
    analogy: "Analogía: En una serie de TV, 'continue' es saltar la intro de ese capítulo y seguir viendo; 'break' es apagar la tele y salir de la serie.",
    explanation: "break rompe el bucle por completo y sale fuera. continue salta solo lo que queda de la vuelta actual y pasa a la siguiente iteración. En bucles anidados, un break solo rompe el bucle más interno donde está escrito.",
    points: 25,
    quiz: {
      question: "En un bucle for (i = 1; i <= 4; i++), si ponemos: if (i == 2) continue; if (i == 4) break; ¿qué números se imprimen?",
      options: [
        "1 2 3 4",
        "1 3",
        "1",
        "1 3 4"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Falso: el 2 se salta por continue y el 4 rompe el bucle antes de imprimir.",
        "¡Exacto! Imprime 1; en 2 hace continue (salta); imprime 3; en 4 hace break (sale).",
        "Falso: continue no termina el bucle, solo salta esa vuelta.",
        "Falso: el break se ejecuta antes de imprimir el 4."
      ]
    },
    practice: {
      prompt: "Calcula qué imprime este bucle si se salta los pares con continue: for (int i = 1; i <= 5; i++) { if (i % 2 == 0) continue; imprimir(i); }",
      starterCode: 'salida = "___"',
      hint: "Los números del 1 al 5 que NO son pares son 1, 3 y 5. Escríbelos separados por espacio: \"1 3 5\"",
      validate(code) {
        const m = code.match(/salida\s*=\s*"([^"]+)"/);
        if (!m || m[1].replace(/\s+/g, " ").trim() !== "1 3 5") {
          return { ok: false, message: "Los impares del 1 al 5 son 1, 3 y 5. Pon salida = \"1 3 5\"." };
        }
        return {
          ok: true,
          output: "1 3 5",
          message: "¡Bien trazado! continue saltó el 2 y el 4."
        };
      }
    }
  },
  {
    id: "f1-9-arrays",
    module: "Fase 1: Fundamentos y Trazas",
    langLabel: "Arrays",
    title: "1.9 Arrays (vectores) e índices desde 0",
    analogy: "Analogía: Un array es una fila de buzones pegados. El primer buzón siempre es el número 0 (planta baja), nunca el 1.",
    explanation: "Un array guarda varios datos del mismo tipo seguidos en memoria. Si tiene tamaño N, sus índices válidos van de 0 a N-1. Intentar leer la posición N provoca un error grave (ArrayIndexOutOfBounds en Java/C#, o basura/fallo en C).",
    points: 20,
    quiz: {
      question: "Si tienes int[] nums = {10, 20, 30, 40}; ¿qué devuelve nums[2]?",
      options: [
        "10",
        "20",
        "30",
        "40"
      ],
      correctIndex: 2,
      optionExplanations: [
        "Falso: 10 está en nums[0].",
        "Falso: 20 está en nums[1].",
        "¡Correcto! Índice 0 -> 10, índice 1 -> 20, índice 2 -> 30.",
        "Falso: 40 está en nums[3] (última posición, tamaño 4 - 1)."
      ]
    },
    practice: {
      prompt: "En el array precios = {5, 12, 8, 20}, accede al último elemento (20) usando su índice correcto.",
      starterCode: 'int[] precios = {5, 12, 8, 20};\nint ultimo = precios[___];',
      hint: "Tiene 4 elementos (índices 0, 1, 2, 3). El último es el índice 3.",
      validate(code) {
        if (!/precios\s*\[\s*3\s*\]\s*;/.test(code)) {
          return { ok: false, message: "Recuerda que empezamos en 0: el 4º elemento está en precios[3]." };
        }
        return {
          ok: true,
          output: "precios[3] -> 20",
          message: "¡Perfecto! Nunca olvides que el último índice es longitud - 1."
        };
      }
    }
  },
  {
    id: "f1-10-funciones",
    module: "Fase 1: Fundamentos y Trazas",
    langLabel: "Funciones",
    title: "1.10 Funciones, ámbito y paso por valor/referencia",
    analogy: "Analogía: Paso por valor es enviar una fotocopia de tu examen (si la tachan, tu original sigue intacto). Paso por referencia es dar el examen original (si lo tachan, cambia el tuyo).",
    explanation: "Una función agrupa instrucciones reutilizables, recibe parámetros y puede devolver un resultado con return. Una variable creada dentro de una función (local) no existe fuera. Pregunta típica: en paso por valor la función recibe una copia; en paso por referencia recibe la dirección del dato original.",
    points: 25,
    quiz: {
      question: "Si llamas a una función duplicar(x) con paso POR VALOR siendo x = 5, y dentro hace x = x * 2; ¿cuánto vale la 'x' original fuera tras terminar?",
      options: [
        "10",
        "5",
        "0",
        "Error porque x está duplicada"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Falso: valdría 10 solo si fuera paso por referencia (o si devolviera el valor con return).",
        "¡Exacto! En el paso por valor la función trabaja sobre una copia; la variable original sigue valiendo 5.",
        "Falso: no se reinicia a 0.",
        "Falso: tener el mismo nombre en distinto ámbito local es totalmente válido."
      ]
    },
    practice: {
      prompt: "Completa la función sumar para que devuelva a + b usando la palabra clave 'return'.",
      starterCode: 'int sumar(int a, int b) {\n  ___ a + b;\n}',
      hint: "Sustituye ___ por return",
      validate(code) {
        if (!/return\s+a\s*\+\s*b\s*;/.test(code)) {
          return { ok: false, message: "Usa 'return a + b;' para devolver el resultado." };
        }
        return {
          ok: true,
          output: "sumar(4, 6) devuelve -> 10",
          message: "¡Fase 1 completada! Ya tienes las bases sólidas para entrar en C y C++."
        };
      }
    }
  }
);
