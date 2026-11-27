window.CURRICULUM.push(
  {
    id: "f2-1-c-estructura",
    module: "Fase 2: Lenguaje C",
    langLabel: "C",
    title: "2.1 Estructura en C, compilación nativa y printf",
    analogy: "Programar en C es como entregar un libro ya traducido al idioma nativo del lector: el compilador traduce todo a código máquina antes de ejecutarlo, por eso vuela.",
    explanation: "`#include <stdio.h>` importa la caja de herramientas de entrada/salida. Todo programa arranca en `int main(void)` y acaba con `return 0;` (0 = todo OK). `printf` usa especificadores: `%d` (entero), `%f` (decimal), `%c` (carácter), `%s` (texto).",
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
    analogy: "Una cadena en C es como un tren de letras donde el último vagón siempre lleva una bandera invisible ('\\0') para avisar a printf dónde parar.",
    explanation: "`const` bloquea una variable para que no cambie. `sizeof(tipo)` devuelve cuántos bytes ocupa en memoria (en examen: `char`=1 byte, `int` suele ser 4 bytes). En C no existe el tipo `string`: un texto es `char nombre[] = \"Ana\";`, que ocupa 4 bytes (`'A','n','a','\\0'`).",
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
    analogy: "Una variable es una casa con un número dentro. El operador `&` te da la dirección postal de la casa, y `*` significa: 've a esa dirección y abre la puerta'.",
    explanation: "`int *p;` declara un puntero (guarda direcciones de enteros). `p = &x;` guarda la dirección de `x`. `*p = 20;` cambia el valor de `x` a distancia. Relación clave con arrays: el nombre de un array `arr` actúa como un puntero a su primer elemento (`&arr[0]`), así que `*(arr + 1)` equivale a `arr[1]`.",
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
    analogy: "Un `struct` es una ficha con varios campos juntos. El Stack es una pizarra rápida que se borra sola al salir de la función; el Heap es un almacén que alquilas con `malloc` y debes devolver con `free`.",
    explanation: "`struct Punto { int x; int y; };` agrupa datos distintos. Con un puntero a struct usas flecha (`p->x`) en vez de punto (`p.x`). En el Heap, `malloc(n)` reserva bytes dinámicos; si olvidas llamar a `free(p)`, produces una fuga de memoria (*memory leak*).",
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
    analogy: "Hacer una traza es como ser el árbitro anotando el marcador jugada a jugada: no adivines de golpe, sigue cada línea y cada puntero.",
    explanation: "En oposiciones suelen mezclar funciones con punteros (paso por referencia simulado en C) y bucles `for`. Recuerda: si pasas `&x` a `void f(int *a)`, los cambios en `*a` sobreviven fuera de `f`. Si pasas `x` por valor, la original no cambia.",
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
    analogy: "C++ es como C con una caja de herramientas moderna: en lugar de usar códigos crípticos como `%d`, enchufas los datos a un flujo (`std::cout <<`) y usas textos de verdad (`std::string`).",
    explanation: "En C++ incluimos `<iostream>`. `std::cout <<` imprime (inserción) y `std::cin >>` lee teclado (extracción). `std::` es un *namespace* (apellido para evitar choques de nombres). `std::string` gestiona el texto automáticamente sin pelear con `'\\0'`.",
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
    analogy: "Un puntero es una nota con la dirección de tu amigo; una referencia (`int &ref`) es un apodo para la misma persona: si llamas al apodo, responde tu amigo al instante.",
    explanation: "Una referencia (`int &r = x;`) es un alias obligatorio al nacer y nunca nulo, más seguro que un puntero. Además, C++ permite **sobrecarga de funciones**: dos funciones con el mismo nombre pero distinto número o tipo de parámetros (en C esto da error).",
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
    analogy: "Una `class` es el plano de una caja fuerte: `private` es el mecanismo oculto que nadie toca desde fuera, `public` son los botones permitidos. El constructor monta la caja y `~Clase()` la desmonta al acabar.",
    explanation: "En `class` todo es `private` por defecto (en `struct` de C++ es `public`). El **constructor** tiene el mismo nombre que la clase y se ejecuta al crear el objeto; el **destructor** (`~Nombre()`) se ejecuta automáticamente al destruirse el objeto para liberar recursos.",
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
    analogy: "`new` y `delete` son la versión inteligente de `malloc` y `free`: además de dar espacio, llaman al constructor y destructor. Un `template` es un molde de galletas que vale para cualquier tipo de masa.",
    explanation: "Si reservas un array con `new int[5]`, debes liberarlo con `delete[] arr;` (con corchetes, si no hay error/fuga). `template <typename T>` permite escribir una función genérica (`T max(T a, T b)`) sin repetir código para `int`, `double`, etc.",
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
