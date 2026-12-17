window.CURRICULUM.push(
  {
    id: "f2-1-c-estructura",
    module: "Fase 2: Lenguaje C",
    langLabel: "C",
    title: "2.1 Estructura en C, compilación nativa y printf",
    analogy: "En 1 frase fácil: Programar en **C** es como traducir un libro entero al idioma del lector antes de dárselo: el programa vuela porque no necesita traductor mientras corre.",
    explanation: "En C siempre verás tres piezas básicas: arriba `#include <stdio.h>` (abre la caja de herramientas de pantalla y teclado), en medio `int main()` (el botón de encendido) y al final `return 0;` (avisa al ordenador de que todo salió bien). Para escribir en pantalla usas `printf` con huecos: `%d` para enteros, `%f` para decimales, `%c` para 1 letra y `%s` para texto.",
    points: 20,
    quiz: {
      question: "¿Qué especificador usa printf para mostrar un número entero (int) en C?",
      options: [
        "%s",
        "%d",
        "%c",
        "%f"
      ],
      correctIndex: 1,
      optionExplanations: [
        "%s es para cadenas de texto (strings).",
        "Correcto: %d (de decimal integer) imprime valores int.",
        "%c imprime un único carácter (char).",
        "%f imprime números decimales (float/double)."
      ],
      successMsg: "Exacto: %d para enteros, %f para decimales, %c para un carácter y %s para texto."
    },
    practice: {
      prompt: "Completa el programa en C para incluir stdio.h, imprimir 'Nota: 9' usando %d y devolver 0.",
      starterCode: "#include <_____.h>\n\nint main() {\n    int nota = 9;\n    printf(\"Nota: ___\\n\", nota);\n    return ___;\n}",
      hint: "Usa stdio.h, %d dentro de printf y return 0;",
      validate(code) {
        const clean = code.replace(/\s+/g, " ").trim();
        if (!/#include\s*<stdio\.h>/.test(clean)) {
          return { ok: false, message: "Falta incluir la librería estándar de entrada/salida (<stdio.h>)." };
        }
        if (!/printf\s*\(\s*"Nota:\s*%d(\\n)?"\s*,\s*nota\s*\)\s*;/.test(clean)) {
          return { ok: false, message: "Revisa el printf: debe usar %d y pasar la variable nota." };
        }
        if (!/return\s+0\s*;/.test(clean)) {
          return { ok: false, message: "Un main de tipo int debe terminar con return 0;." };
        }
        return { ok: true, output: "Nota: 9", message: "¡Compilado a código máquina (simulado) y ejecutado con éxito!" };
      }
    }
  },
  {
    id: "f2-2-c-cadenas-sizeof",
    module: "Fase 2: Lenguaje C",
    langLabel: "C",
    title: "2.2 const, sizeof y cadenas terminadas en \\0",
    analogy: "En 1 frase fácil: Un texto en C es un tren de letras donde el último vagón lleva siempre un banderín invisible (**`'\\0'`**) para decir \"aquí se acaba la palabra\".",
    explanation: "C es tan antiguo que no tiene tipo `string`. Guarda las palabras letra a letra en una fila (`char`) y le pega al final el banderín `'\\0'`. Por eso `\"Hola\"` tiene 4 letras pero ocupa **5 huecos** en memoria. Con `sizeof` mides cuánto ocupa una caja en bytes, y con `const` le pones candado.",
    points: 20,
    quiz: {
      question: "¿Cuántos bytes ocupa en memoria char texto[] = \"Hola\"; según sizeof(texto)?",
      options: [
        "4 bytes, porque tiene 4 letras",
        "5 bytes, por el carácter nulo '\\0' al final",
        "8 bytes por alineación",
        "1 byte siempre"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Error típico de examen: olvidas el terminador nulo invisible.",
        "Correcto: 'H','o','l','a' más '\\0' suman 5 bytes.",
        "Un array de char se mide byte a byte; no mide 8 aquí.",
        "1 byte ocupa un solo char, no un array de 4 letras + '\\0'."
      ],
      successMsg: "¡Clavado! Las cadenas en C siempre reservan 1 byte extra para el terminador '\\0'."
    },
    practice: {
      prompt: "Declara una constante MAX igual a 5 y una cadena fija saludo con \"OK\" dejando espacio para '\\0'.",
      starterCode: "_____ int MAX = 5;\nchar saludo[___] = \"OK\";\nprintf(\"%s %d\", saludo, MAX);",
      hint: "Usa const para MAX. \"OK\" tiene 2 letras + '\\0' = tamaño 3 (o vacío []).",
      validate(code) {
        if (!/\bconst\s+int\s+MAX\s*=\s*5\s*;/.test(code)) {
          return { ok: false, message: "Declara MAX como constante entera: const int MAX = 5;" };
        }
        if (!/char\s+saludo\s*\[\s*(3|)\s*\]\s*=\s*"OK"\s*;/.test(code)) {
          return { ok: false, message: "saludo debe ser char saludo[3] = \"OK\"; (2 letras + '\\0')." };
        }
        return { ok: true, output: "OK 5", message: "¡Correcto! Reservar espacio para '\\0' evita desbordamientos." };
      }
    }
  },
  {
    id: "f2-3-c-punteros",
    module: "Fase 2: Lenguaje C",
    langLabel: "C",
    title: "2.3 Punteros sin miedo (&, * y arrays)",
    analogy: "En 1 frase fácil: Una variable es una casa con un número dentro. **`&`** te dice el número de portal de esa casa, y **`*`** significa \"ve a ese portal, abre la puerta y cambia lo de dentro\".",
    explanation: "Un **puntero** (`int *p`) no guarda un número normal: guarda la **dirección** de otra variable (como apuntar un portal en un papel). Si escribes `p = &x`, apuntas dónde vive `x`. Si luego escribes `*p = 50`, vas a la casa de `x` y cambias su valor a distancia.",
    points: 25,
    quiz: {
      question: "Si int x = 10; int *p = &x; *p = 50; ¿qué vale x al final?",
      options: [
        "10, porque solo cambió p",
        "50, porque *p modifica el contenido en la dirección de x",
        "La dirección de memoria de x",
        "Error de compilación"
      ],
      correctIndex: 1,
      optionExplanations: [
        "p no guardaba un 10, sino la dirección de x.",
        "Correcto: *p desreferencia el puntero y escribe 50 dentro de la caja x.",
        "x sigue siendo un int normal; la dirección la guarda p.",
        "La sintaxis es totalmente válida en C."
      ],
      successMsg: "Dominar & (dirección) y * (contenido) te garantiza puntos seguros en cualquier examen."
    },
    practice: {
      prompt: "Haz que el puntero p apunte a edad y modifica edad a 30 usando solo el puntero.",
      starterCode: "int edad = 18;\nint *p = ___edad;\n___p = 30;\nprintf(\"%d\", edad);",
      hint: "Usa & para obtener la dirección de edad y * para modificar su contenido.",
      validate(code) {
        if (!/int\s*\*\s*p\s*=\s*&edad\s*;/.test(code)) {
          return { ok: false, message: "El puntero p debe recibir la dirección de edad con &edad." };
        }
        if (!/\*\s*p\s*=\s*30\s*;/.test(code)) {
          return { ok: false, message: "Desreferencia p con *p = 30; para cambiar el valor guardado." };
        }
        return { ok: true, output: "30", message: "¡Perfecto! edad ahora vale 30 gracias a *p." };
      }
    }
  },
  {
    id: "f2-4-c-struct-memoria",
    module: "Fase 2: Lenguaje C",
    langLabel: "C",
    title: "2.4 struct y memoria Stack vs Heap (malloc/free)",
    analogy: "En 1 frase fácil: Un **`struct`** es una ficha de papel con varios datos juntos. El **Stack** es una mochila rápida que se vacía sola; el **Heap** es un almacén que alquilas con `malloc` y devuelves con `free`.",
    explanation: "Cuando quieres guardar varios datos distintos de una misma persona (nombre, edad, nota), los juntas en una ficha llamada **`struct`**. Y cuando necesitas memoria grande en el almacén (**Heap**), la pides con `malloc(...)` y la devuelves con `free(...)`. Si se te olvida devolverla, se queda ocupada para siempre (**fuga de memoria**).",
    points: 25,
    quiz: {
      question: "¿Qué ocurre si reservas memoria con malloc() y nunca llamas a free() antes de perder el puntero?",
      options: [
        "Se libera automáticamente al terminar cada línea",
        "Se produce un memory leak (fuga de memoria ocupada sin poder reutilizarse)",
        "El programa imprime un warning y borra el disco",
        "La memoria pasa del Heap al Stack"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Eso solo pasa con variables locales del Stack al salir de su ámbito.",
        "Correcto: la memoria en el Heap queda secuestrada mientras el proceso siga vivo.",
        "C no avisa ni borra el disco; simplemente consume RAM.",
        "Stack y Heap son regiones separadas; no se transfieren datos así."
      ],
      successMsg: "¡Bien! Regla de oro en C: cada malloc debe tener su free correspondiente."
    },
    practice: {
      prompt: "Reserva memoria para un int con malloc, asígnale 99 y libérala al final.",
      starterCode: "int *ptr = (int*) ______(sizeof(int));\n*ptr = 99;\nprintf(\"%d\", *ptr);\n______(ptr);",
      hint: "Usa malloc para reservar y free para liberar.",
      validate(code) {
        if (!/malloc\s*\(\s*sizeof\s*\(\s*int\s*\)\s*\)/.test(code)) {
          return { ok: false, message: "Debes reservar espacio usando malloc(sizeof(int))." };
        }
        if (!/free\s*\(\s*ptr\s*\)\s*;/.test(code)) {
          return { ok: false, message: "No olvides liberar la memoria al final con free(ptr);." };
        }
        return { ok: true, output: "99", message: "¡Sin memory leaks! Memoria reservada, usada y liberada." };
      }
    }
  },
  {
    id: "f2-5-c-trazas",
    module: "Fase 2: Lenguaje C",
    langLabel: "C",
    title: "2.5 Taller de trazas de examen en C",
    analogy: "En 1 frase fácil: Hacer una **traza** es como hacer de árbitro apuntando el marcador en una hoja: no adivines de cabeza, anota cada cambio línea por línea.",
    explanation: "En el examen de C les encanta mezclar funciones con punteros y bucles. Solo recuerda esta regla de oro: si pasas `&x` (su dirección) a `void f(int *a)`, lo que cambie `*a` **sí cambia a `x` fuera**. Si pasas `y` normal (sin `&`), la función trabaja con una fotocopia y `y` no cambia.",
    points: 30,
    quiz: {
      question: "void f(int *a, int b) { *a += 2; b += 5; } // En main: int x=3, y=4; f(&x, y); ¿Qué imprime printf(\"%d %d\", x, y)?",
      options: [
        "3 4",
        "5 9",
        "5 4",
        "3 9"
      ],
      correctIndex: 2,
      optionExplanations: [
        "x sí cambia porque se pasó su dirección (&x).",
        "y se pasó por valor (copia), así que b += 5 no afecta a y.",
        "Correcto: x pasa por puntero (3 + 2 = 5) e y por valor (se queda en 4).",
        "Al revés: x cambia y y permanece intacta."
      ],
      successMsg: "¡Traza impecable! Distinguir puntero vs valor evita la trampa más repetida en C."
    },
    practice: {
      prompt: "Calcula mentalmente la traza y escribe el resultado exacto que imprime este bucle con punteros:\nint v[] = {2, 4, 6};\nint *p = v;\nfor(int i=0; i<2; i++) { *p += 1; p++; }\nprintf(\"%d %d %d\", v[0], v[1], v[2]);",
      starterCode: "// Escribe solo los 3 números separados por espacio\n",
      hint: "i=0 suma 1 a v[0] (queda 3) y avanza p a v[1]. i=1 suma 1 a v[1] (queda 5) y avanza a v[2]. v[2] no se toca.",
      validate(code) {
        const out = code.replace(/\/\/.*$/gm, "").trim();
        if (out === "3 5 6") {
          return { ok: true, output: "3 5 6", message: "¡Traza perfecta! v[0]=3, v[1]=5 y v[2]=6." };
        }
        return { ok: false, message: "Sigue paso a paso: p empieza en v[0], suma 1, avanza a v[1], suma 1 y para el bucle." };
      }
    }
  },
  {
    id: "f2-6-cpp-iostream",
    module: "Fase 2: Lenguaje C++",
    langLabel: "C++",
    title: "2.6 De C a C++: iostream, namespace y std::string",
    analogy: "En 1 frase fácil: **C++** es el mismo C de antes, pero con comodidades modernas: adiós a los códigos raros `%d` y al banderín `'\\0'`, hola a `std::cout <<` y textos fáciles (`std::string`).",
    explanation: "En C++ imprimes empujando cosas hacia la pantalla con flechas (`std::cout << \"Hola\"`) y lees del teclado con `std::cin >>`. El prefijo `std::` es como el apellido de la biblioteca estándar (**namespace**) para que dos herramientas con el mismo nombre no se pisen.",
    points: 20,
    quiz: {
      question: "¿Para qué sirve `namespace` (como `std::`) en C++?",
      options: [
        "Para reservar memoria dinámica en el Heap",
        "Para agrupar identificadores y evitar colisiones de nombres",
        "Para sustituir a la función main()",
        "Para compilar código de C# dentro de C++"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Para memoria dinámica en C++ se usa new/delete.",
        "Correcto: evita que dos librerías choquen si ambas definen una función llamada igual.",
        "Todo programa C++ sigue necesitando main().",
        "No tiene relación con C#."
      ],
      successMsg: "¡Muy bien! `using namespace std;` ahorra escribir `std::`, aunque en proyectos grandes se prefiere `std::` explícito."
    },
    practice: {
      prompt: "Usa std::string y std::cout para declarar lenguaje = \"C++\" e imprimir 'Hola C++'.",
      starterCode: "#include <iostream>\n#include <string>\n\nint main() {\n    std::______ lenguaje = \"C++\";\n    std::____ << \"Hola \" << lenguaje << std::endl;\n    return 0;\n}",
      hint: "Usa std::string para la variable y std::cout con << para imprimir.",
      validate(code) {
        if (!/std::string\s+lenguaje\s*=\s*"C\+\+"\s*;/.test(code)) {
          return { ok: false, message: "Declara la variable como std::string lenguaje = \"C++\";." };
        }
        if (!/std::cout\s*<<\s*"Hola "\s*<<\s*lenguaje/.test(code)) {
          return { ok: false, message: "Imprime usando std::cout << \"Hola \" << lenguaje." };
        }
        return { ok: true, output: "Hola C++", message: "¡Genial! Así de limpio se imprime texto en C++." };
      }
    }
  },
  {
    id: "f2-7-cpp-referencias",
    module: "Fase 2: Lenguaje C++",
    langLabel: "C++",
    title: "2.7 Referencias (&) vs punteros y sobrecarga",
    analogy: "En 1 frase fácil: Un puntero es un papel con la dirección de tu amigo; una **referencia (`&`)** es un apodo para la misma persona: si llamas al apodo, responde tu amigo directo.",
    explanation: "En C++, crear `int &r = x;` le pone un apodo a `x`: no puede nacer vacía ni apuntar a otro sitio, así que da muchos menos fallos que un puntero. Además, C++ permite **sobrecarga**: crear dos funciones con el mismo nombre si reciben distintos datos (por ejemplo, una para `int` y otra para `double`).",
    points: 25,
    quiz: {
      question: "¿Cuál es una diferencia clave entre una referencia (int &r) y un puntero (int *p) en C++?",
      options: [
        "La referencia debe inicializarse al declararse y no puede ser nula",
        "El puntero no puede modificar la variable original",
        "La referencia ocupa siempre 64 bytes",
        "Los punteros no existen en C++"
      ],
      correctIndex: 0,
      optionExplanations: [
        "Correcto: una referencia es un alias fijo; un puntero puede valer nullptr y reasignarse.",
        "Sí puede, mediante desreferenciación (*p).",
        "Una referencia suele no ocupar espacio extra o equivaler a una dirección interna.",
        "C++ mantiene los punteros de C por compatibilidad."
      ],
      successMsg: "¡Exacto! Y recuerda también que en C++ puedes sobrecargar funciones cambiando sus parámetros."
    },
    practice: {
      prompt: "Completa la función para recibir n por referencia y duplicar su valor original, más una sobrecarga para double.",
      starterCode: "void duplicar(int ___n) { n *= 2; }\nvoid duplicar(______ &n) { n *= 2; }",
      hint: "Usa & junto al tipo (int &n) y añade la versión double &n.",
      validate(code) {
        if (!/void\s+duplicar\s*\(\s*int\s*&\s*n\s*\)/.test(code)) {
          return { ok: false, message: "La primera función debe recibir int &n por referencia." };
        }
        if (!/void\s+duplicar\s*\(\s*double\s*&\s*n\s*\)/.test(code)) {
          return { ok: false, message: "La segunda función debe sobrecargar con double &n." };
        }
        return { ok: true, output: "Sobrecarga y referencia válidas", message: "¡Correcto! C++ elegirá la función adecuada según el tipo." };
      }
    }
  },
  {
    id: "f2-8-cpp-clases",
    module: "Fase 2: Lenguaje C++",
    langLabel: "C++",
    title: "2.8 Clases en C++: public/private, constructor y destructor",
    analogy: "En 1 frase fácil: Una **`class`** es el plano de una caja fuerte: `private` es el mecanismo escondido, `public` son los botones de fuera. El **constructor** la monta y `~Clase()` la desmonta al acabar.",
    explanation: "En C++, todo lo que pones dentro de una `class` es **privado por defecto** (nadie de fuera puede tocarlo). El **constructor** lleva el mismo nombre que la clase y prepara el objeto al nacer; el **destructor** (`~Nombre()`) se ejecuta solo al final para limpiar y cerrar lo que haya abierto.",
    points: 25,
    quiz: {
      question: "En una class de C++, ¿qué visibilidad tienen los miembros si no escribes public: ni private:?",
      options: [
        "public por defecto",
        "private por defecto",
        "protected por defecto",
        "No compila sin especificarlo"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Eso ocurre en struct, no en class (pregunta clásica de examen).",
        "Correcto: en class los miembros son private por defecto (encapsulación).",
        "protected solo aplica si se escribe explícitamente.",
        "Sí compila; el compilador asume private."
      ],
      successMsg: "¡Bien cazada! class -> private por defecto; struct -> public por defecto."
    },
    practice: {
      prompt: "Define una clase Caja con un atributo privado valor, un constructor público y su destructor ~Caja().",
      starterCode: "class Caja {\n______:\n    int valor;\n______:\n    Caja(int v) { valor = v; }\n    ___Caja() {}\n};",
      hint: "Usa private: arriba, public: abajo y ~ antes de Caja() para el destructor.",
      validate(code) {
        if (!/private\s*:\s*int\s+valor\s*;/.test(code)) {
          return { ok: false, message: "Coloca private: antes de int valor;." };
        }
        if (!/public\s*:\s*Caja\s*\(\s*int\s+v\s*\)/.test(code)) {
          return { ok: false, message: "El constructor Caja(int v) debe estar bajo public:." };
        }
        if (!/~\s*Caja\s*\(\s*\)/.test(code)) {
          return { ok: false, message: "El destructor se escribe ~Caja()." };
        }
        return { ok: true, output: "Clase Caja compilada", message: "¡Excelente! Constructor y destructor definidos correctamente." };
      }
    }
  },
  {
    id: "f2-9-cpp-memoria-templates",
    module: "Fase 2: Lenguaje C++",
    langLabel: "C++",
    title: "2.9 new/delete, plantillas (template) y traza C++",
    analogy: "En 1 frase fácil: **`new` y `delete`** son los `malloc` y `free` modernos de C++ (saben crear y destruir objetos). Un **`template`** es un molde comodín que vale para números, decimales o textos.",
    explanation: "Cuando pides memoria en C++, usas `new` (y si es una fila/array, `new int[5]`). Al terminar debes devolverla con `delete` (o **`delete[]`** con corchetes si era un array). Y si no quieres repetir la misma función para cada tipo de dato, usas `template <typename T>` como comodín.",
    points: 30,
    quiz: {
      question: "Si creas un array dinámico en C++ con `int *v = new int[10];`, ¿cómo debes liberarlo?",
      options: [
        "free(v);",
        "delete v;",
        "delete[] v;",
        "v = null;"
      ],
      correctIndex: 2,
      optionExplanations: [
        "No mezcles malloc/free con new/delete.",
        "delete sin [] solo libera un único objeto, no un array.",
        "Correcto: new[] siempre se empareja con delete[].",
        "En C++ ni siquiera existe null (es nullptr), y eso causaría un memory leak."
      ],
      successMsg: "¡Correcto! new -> delete, y new[] -> delete[]."
    },
    practice: {
      prompt: "Completa la plantilla genérica sumar y la traza:\ntemplate <typename T> T sumar(T a, T b) { return a + b; }\nSi ejecutas: int x = 2; int &r = x; r = sumar(r, 3); cout << x;",
      starterCode: "template <________ T>\nT sumar(T a, T b) { return a + b; }\n// Salida de cout << x: ___",
      hint: "Usa typename (o class) en el template. Como r es referencia a x, r = sumar(2, 3) deja x en 5.",
      validate(code) {
        if (!/template\s*<\s*(typename|class)\s+T\s*>/.test(code)) {
          return { ok: false, message: "Completa la plantilla con template <typename T>." };
        }
        if (!/\/\/\s*Salida de cout << x:\s*5\b/.test(code)) {
          return { ok: false, message: "Revisa la traza: r es alias de x, y sumar(2, 3) devuelve 5." };
        }
        return { ok: true, output: "5", message: "¡Fase 2 superada! Dominas las bases y trampas de C y C++." };
      }
    }
  }
);
