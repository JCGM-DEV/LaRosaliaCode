window.LESSON_ENRICHMENT = {
  "f1-1-compilador": {
    deepDive: [
      "Un ordenador solo ejecuta **código máquina** (instrucciones binarias para la CPU). Como escribir en binario es inviable, escribimos **código fuente** en lenguajes de alto nivel (`C`, `C++`, `Java`, `C#`).",
      "Existen tres modelos clásicos que debes dominar: **1) Compilación nativa (`C`, `C++`)**: un compilador (`gcc`, `clang`, `MSVC`) traduce todo el programa directamente al binario del sistema operativo (`.exe` o ELF). Es rapidísimo, pero hay que recompilar para cada sistema. **2) Interpretación pura (scripts clásicos)**: un intérprete lee y ejecuta línea a línea en tiempo real; es flexible pero más lento y descubre errores tarde. **3) Modelo híbrido / Máquina Virtual (`Java` y `.NET/C#`)**: el código fuente se compila primero a un **código intermedio universal** (*Bytecode* `.class` en Java; *CIL/MSIL* en `.dll/.exe` en .NET) y luego una máquina virtual (`JVM` o `CLR`) lo traduce a código máquina en tiempo de ejecución usando un compilador **JIT** (*Just-In-Time*)."
    ],
    codeExample: {
      file: "flujo_ejecucion.txt",
      code: `// 1. NATIVO (C / C++) -> Máxima velocidad, depende del SO
hola.c  ──[ Compilador GCC ]──►  hola.exe (Código máquina x86/ARM)

// 2. HÍBRIDO JAVA -> Portabilidad ("Write Once, Run Anywhere")
Hola.java ──[ javac ]──► Hola.class (Bytecode) ──[ JVM + JIT ]──► CPU

// 3. HÍBRIDO .NET -> Multi-lenguaje y multiplataforma
Program.cs ──[ Roslyn ]──► App.dll (CIL/MSIL) ──[ CLR + JIT ]──► CPU`
    },
    examTraps: [
      "**Pregunta fija TAI/INAP:** `javac` NO genera código máquina nativo; genera **Bytecode** (`.class`). Quien lo pasa a código máquina es la **JVM**.",
      "El compilador **JIT** (*Just-In-Time*) compila fragmentos calientes de código intermedio a código nativo **en tiempo de ejecución**, guardándolos en caché para no reinterpretarlos.",
      "**Código objeto (`.o` / `.obj`) vs Ejecutable**: en C/C++, el compilador genera código objeto y el **enlazador (*linker*)** une las librerías para producir el ejecutable final."
    ],
    solution: `paso1 = "codigo_fuente"\npaso2 = "compilador"\npaso3 = "codigo_maquina"`
  },
  "f1-2-variables": {
    deepDive: [
      "Cuando declaras una **variable**, el sistema reserva un bloque de bytes en la memoria RAM identificado por un nombre simbólico, un **tipo de dato** (que determina cuántos bytes ocupa) y una **dirección hexadecimal** (ej. `0x7ffee4`).",
      "Declarar es reservar el hueco (`int edad;`); inicializar es darle su primer valor (`int edad = 25;`). Si declaras una **constante** (`const` en C/C++/C#, `final` en Java), el compilador impide cualquier reasignación posterior, evitando errores accidentales y permitiendo optimizaciones."
    ],
    codeExample: {
      file: "constantes_comparadas.java",
      code: `// C / C++:
const double IVA = 0.21;

// Java (se usa 'final', y 'static final' para constantes de clase):
final int DIAS_SEMANA = 7;

// C# ('const' en compilación, 'readonly' en constructor):
const double PI = 3.1416;
int edad = 28; // Variable mutable: puede cambiar luego con edad = 29;`
    },
    examTraps: [
      "En **Java**, la palabra reservada `const` está reservada pero **NO se utiliza**; para declarar constantes en Java se usa siempre **`final`**.",
      "En **C#**, `const` exige conocer el valor en tiempo de compilación, mientras que `readonly` permite asignarlo en el constructor en tiempo de ejecución.",
      "En **C/C++**, leer una variable local sin inicializar NO da `0` garantizado: contiene **basura de memoria** (*undefined behavior*), mientras que Java/C# prohíben leer locales no inicializadas al compilar."
    ],
    solution: `const PI = 3.14\nedad = 25`
  },
  "f1-3-tipos": {
    deepDive: [
      "En lenguajes de **tipado estático** (`C`, `C++`, `Java`, `C#`), toda variable tiene un tipo fijo comprobado al compilar. Los primitivos esenciales son: enteros (`byte`, `short`, `int`, `long`), coma flotante IEEE 754 (`float` de 32 bits, `double` de 64 bits), carácter (`char`) y lógico (`boolean` en Java, `bool` en C++/C#).",
      "**Conversión implícita (ensanchamiento):** pasar de un tipo pequeño a uno grande sin perder precisión (`int` → `double`) es automático. **Conversión explícita (*casting*):** pasar de grande a pequeño (`(int) 3.9` → `3`) requiere escribir el tipo entre paréntesis y **trunca** los decimales (no redondea)."
    ],
    codeExample: {
      file: "TiposYCasting.java",
      code: `int a = 7, b = 2;
double divEntera = a / b;          // ¡CUIDADO! 7/2 ocurre en int -> 3.0
double divReal   = (double) a / b; // Casting previo -> 7.0 / 2 -> 3.5

char inicial = 'R';   // Comillas SIMPLES para un carácter (char)
String txt   = "R";   // Comillas DOBLES para cadena de texto (String)
boolean ok   = true;  // En C# y C++ se escribe 'bool', en Java 'boolean'`
    },
    examTraps: [
      "**Trampa estrella:** `double x = 7 / 2;` guarda **`3.0`**, NO `3.5`, porque primero divide dos `int` (`3`) y luego convierte el `3` a `double`.",
      "En Java/C#, un literal decimal como `3.14` es `double` por defecto; para asignarlo a un `float` debes añadir el sufijo `f` (`float n = 3.14f;`), si no da error de compilación.",
      "En Java y C# `char` ocupa **2 bytes (UTF-16)**; en C y C++ `char` ocupa **1 byte**."
    ],
    solution: `double nota = 7.5;\nboolean aprobado = true;\nchar letra = 'A';`
  },
  "f1-4-operadores": {
    deepDive: [
      "Además de `+`, `-`, `*`, `/`, el operador aritmético favorito de los tribunales es **`%` (módulo o resto)**: calcula cuánto sobra tras una división entera (`17 % 5` da `2` porque `5 * 3 = 15` y faltan `2`). Sirve para detectar números pares (`n % 2 == 0`), múltiplos (`n % 3 == 0`) o hacer contadores circulares.",
      "En comparaciones, **`==` compara igualdad** mientras que **`=` asigna**. Los operadores lógicos combinan booleanos: **`&&` (AND)** devuelve `true` solo si ambos lados son ciertos; **`||` (OR)** devuelve `true` si al menos uno es cierto; **`!` (NOT)** invierte el valor."
    ],
    codeExample: {
      file: "Cortocircuito.cs",
      code: `int n = 14;
bool esPar = (n % 2 == 0); // 14 % 2 es 0 -> true

// Evaluación en CORTOCIRCUITO (&& y ||):
int x = 0;
if (x != 0 && (10 / x > 1)) {
    // NO explota por división entre 0: como (x != 0) ya es false,
    // el operador && ni siquiera llega a evaluar el lado derecho.
}`
    },
    examTraps: [
      "**Evaluación en cortocircuito (*short-circuit*):** en `A && B`, si `A` es `false`, **`B` NO se ejecuta** (ojo si `B` tenía un `i++`, ¡no se incrementará!). En `A || B`, si `A` es `true`, `B` tampoco se evalúa.",
      "En Java y C#, `&` y `|` simples entre booleanos evalúan **ambos lados siempre** sin cortocircuito (además de ser operadores bit a bit entre enteros).",
      "Confundir `=` con `==` dentro de `if (x = 5)`: en C compila y evalúa `5` como verdadero; en Java y C# da error de compilación porque `if` exige un booleano puro."
    ],
    solution: `int resto = 17 % 5;`
  },
  "f1-5-incremento": {
    deepDive: [
      "Cuando `i++` o `++i` están solos en una línea (`i++;`), ambos hacen exactamente lo mismo: sumar `1` a `i`. La diferencia crítica aparece cuando forman parte de **otra expresión** (una asignación, un `printf` o el índice de un array).",
      "**Regla infalible para trazas:** lee de izquierda a derecha qué ves primero. En **`++i` (pre-incremento)** ves primero el `++`, así que **primero incrementa** y luego entrega el valor nuevo. En **`i++` (post-incremento)** ves primero la `i`, así que **primero entrega el valor antiguo** y justo después incrementa `i`."
    ],
    codeExample: {
      file: "TrazaIncremento.c",
      code: `int a = 5;
int b = a++; // 1º b recibe 5 | 2º a sube a 6  --> a=6, b=5

int m = 5;
int n = ++m; // 1º m sube a 6 | 2º n recibe 6  --> m=6, n=6

int x = 10;
x += 4;      // Asignación compuesta: equivale a x = x + 4 (14)
x *= 2;      // Equivale a x = x * 2 (28)`
    },
    examTraps: [
      "Cuidado con `x *= 2 + 3;`: las asignaciones compuestas evalúan primero toda la derecha, por lo que equivale a `x = x * (2 + 3)` (`x * 5`), **NO** a `x * 2 + 3`.",
      "Si en un test ves `printf(\"%d\", i++);` siendo `i = 3`, en pantalla se imprime **`3`**, aunque en la línea siguiente `i` ya valga `4`.",
      "En un bucle `for (int i = 0; i < 5; i++)` da igual poner `i++` o `++i` porque el incremento va en una cláusula independiente al final de cada vuelta."
    ],
    solution: `valor_x = 13\nvalor_y = 11`
  },
  "f1-6-condicionales": {
    deepDive: [
      "Las estructuras `if / else if / else` evalúan condiciones booleanas en orden descendente y ejecutan **únicamente el primer bloque** cuya condición resulte cierta; el resto se descarta.",
      "La sentencia `switch(expresion)` salta directamente a la etiqueta `case` coincidente. En `C`, `C++` y `Java` clásico, las etiquetas `case` funcionan como puntos de entrada: si no cierras el caso con `break;` (o `return;`), la ejecución **cae en cascada (*fall-through*)** ejecutando el código de los `case` inferiores aunque no coincidan, incluido `default:`."
    ],
    codeExample: {
      file: "SwitchCascada.java",
      code: `int dia = 2;
switch (dia) {
    case 1:
        System.out.print("Lunes ");
        break;
    case 2:
        System.out.print("Martes ");
        // ¡SIN BREAK! Cae al case 3:
    case 3:
        System.out.print("Miércoles ");
        break;
    default:
        System.out.print("Otro");
}
// Salida real en pantalla: "Martes Miércoles "`
    },
    examTraps: [
      "**Diferencia C# vs Java/C:** C# **prohíbe en compilación** el *fall-through* involuntario si un `case` tiene instrucciones (solo permite agrupar etiquetas vacías seguidas `case 1: case 2:`).",
      "En **C** estándar, `switch` solo admite tipos enteros y `char` (nunca `float` ni cadenas). En **Java 7+** y **C#** sí admite también `String` y `enum`.",
      "Java 14+ introdujo el `switch` con flecha (`case 1 -> ...`) que **NO hace fall-through** sin necesidad de escribir `break`."
    ],
    solution: `if (nota >= 5) {\n  mostrar "Aprobado";\n}\nswitch (opcion) {\n  case 1: mostrar "Uno"; break;\n  default: mostrar "Otro";\n}`
  },
  "f1-7-bucles": {
    deepDive: [
      "Los tres bucles fundamentales resuelven problemas distintos: **`for(inicio; condicion; paso)`** es ideal cuando conoces el rango de iteraciones; **`while(condicion)`** evalúa antes de entrar (puede ejecutarse **0 veces**); **`do { ... } while(condicion);`** evalúa al final, garantizando **como mínimo 1 ejecución**.",
      "Fíjate en la anatomía exacta del `for`: 1º ejecuta `inicio` una sola vez; 2º comprueba `condicion` (si es falsa, termina); 3º ejecuta el cuerpo `{...}`; 4º ejecuta `paso` (`i++`) y vuelve al punto 2."
    ],
    codeExample: {
      file: "BuclesComparados.c",
      code: `int a = 10;
while (a < 5) { a++; }          // 0 vueltas -> a sigue siendo 10

int b = 10;
do { b++; } while (b < 5);      // 1 vuelta garantizada -> b termina en 11

// Ojo al punto y coma obligatorio al final de do-while(condicion);
for (int i = 0; i < 3; i++) {   // i vale 0, 1, 2 (3 vueltas). Al salir, i sería 3
    printf("%d ", i);
}`
    },
    examTraps: [
      "**Trampa visual mortal:** un punto y coma suelto justo tras el paréntesis `for (i = 0; i < 5; i++); { printf(\"%d\", i); }` convierte el `for` en un bucle vacío que sube `i` hasta `5`, y luego el bloque `{}` se ejecuta **una sola vez imprimiendo `5`**.",
      "`do { ... } while (cond);` es el único bucle que lleva **`;` obligatorio** al final.",
      "Contar vueltas rápido: de `i = 0` con `i < N` y `i++` da exactamente **`N` vueltas** (índices `0` a `N-1`)."
    ],
    solution: `for (int i = 1; i <= 3; i++) {\n  mostrar i;\n}`
  },
  "f1-8-break-continue": {
    deepDive: [
      "Dentro de cualquier bucle, **`break`** aborta el bucle inmediatamente y salta a la primera línea después de la llave de cierre `}`. Por el contrario, **`continue`** aborta solo la iteración actual: en un `for`, salta directamente a ejecutar el incremento (`i++`) y reevaluar la condición.",
      "Cuando anidas un bucle dentro de otro (por ejemplo, filas `i` y columnas `j`), el total de iteraciones internas es el producto `filas * columnas`. Un `break` sin etiqueta dentro del bucle de `j` **solo sale del bucle de `j`**, y el bucle externo de `i` continúa con su siguiente vuelta."
    ],
    codeExample: {
      file: "AnidadosControl.java",
      code: `int contador = 0;
for (int i = 1; i <= 3; i++) {       // 3 filas
    for (int j = 1; j <= 3; j++) {   // 3 columnas
        if (j == 2) break;           // Rompe SOLO el bucle de j
        contador++;                  // Solo cuenta j=1 en cada fila
    }
}
// Resultado final: contador vale 3 (1 por cada vuelta de i)`
    },
    examTraps: [
      "**Peligro en `while` con `continue`:** si escribes `continue;` antes del `i++;` en un bucle `while`, el contador nunca avanza y provocas un **bucle infinito** (en un `for` no pasa porque el `i++` está en la cabecera).",
      "En **Java** existen `break etiqueta;` y `continue etiqueta;` para romper bucles exteriores; en **C#** no existe `continue etiqueta`.",
      "Complejidad algorítmica: dos bucles anidados de `0` a `n` suponen coste cuadrático **`O(n²)`**."
    ],
    solution: `salida = "1 3 5"`
  },
  "f1-9-arrays": {
    deepDive: [
      "Un **array (vector o arreglo)** almacena elementos del **mismo tipo** en posiciones **contiguas** de memoria. Gracias a esa contigüidad, acceder a cualquier posición `arr[i]` es instantáneo (**`O(1)`**): la máquina calcula `direccion_base + i * tamano_elemento`.",
      "Precisamente por esa fórmula matemática, el primer elemento tiene desplazamiento `0`, es decir, **índice `0`**. Si un array tiene `N` elementos, sus índices válidos van desde `0` hasta `N - 1`."
    ],
    codeExample: {
      file: "ArraysLongitud.java",
      code: `int[] notas = {8, 6, 9, 10}; // Tamaño 4 -> índices 0, 1, 2, 3

// Propiedad de longitud según lenguaje (¡pregunta de test!):
// Java: notas.length      (sin paréntesis, para String es texto.length())
// C#:   notas.Length      (con L mayúscula)
// C:    sizeof(notas) / sizeof(notas[0])

for (int i = 0; i < notas.length; i++) { // Usa '<', NUNCA '<='
    System.out.println(notas[i]);
}`
    },
    examTraps: [
      "Usar `i <= notas.length` en el bucle recorre hasta `notas[4]`, lanzando **`ArrayIndexOutOfBoundsException`** en Java o **`IndexOutOfRangeException`** en C#.",
      "En **C**, salirse de rango **NO lanza excepción**: lee o sobrescribe memoria vecina (*Buffer Overflow*), una vulnerabilidad crítica de seguridad.",
      "Diferencia en Java: en arrays es `.length` (atributo), en `String` es `.length()` (método) y en colecciones (`ArrayList`) es `.size()`."
    ],
    solution: `int[] precios = {5, 12, 8, 20};\nint ultimo = precios[3];`
  },
  "f1-10-funciones": {
    deepDive: [
      "Las funciones o métodos dividen un problema complejo en bloques modulares con **ámbito local** (*scope*): las variables declaradas dentro nacen al invocar la función (en la pila o **Stack**) y desaparecen al terminar.",
      "**Paso por valor vs Paso por referencia:** por defecto, `C`, `Java` y `C#` pasan los tipos primitivos **por valor** (copian el dato; modificar el parámetro no altera la variable original). Para modificar la variable original necesitas pasar un puntero (`*` en C), una referencia (`&` en C++), o las palabras clave `ref` / `out` en C#."
    ],
    codeExample: {
      file: "ValorVsReferencia.cs",
      code: `void PorValor(int n)      { n = 99; } // Modifica solo la copia local
void PorRef(ref int n)    { n = 99; } // Modifica el original (C#)

int a = 5;
PorValor(a);    // 'a' sigue valiendo 5
PorRef(ref a);  // 'a' ahora vale 99`
    },
    examTraps: [
      "**Pregunta trampa clásica sobre Java:** *¿Java tiene paso por referencia?* Estrictamente **NO**: Java pasa **todo por valor**. En objetos, lo que pasa por valor es una **copia de la referencia** (puedes mutar los atributos del objeto con `obj.nombre = \"X\"`, pero si haces `obj = new Otro()`, la referencia externa no cambia).",
      "En **C#**, `ref` exige que la variable llegue inicializada; `out` no exige inicializarla fuera pero obliga a asignarle valor dentro del método antes de salir.",
      "Una función declarada `void` no devuelve ningún valor (aunque puede usar `return;` vacío para salir antes)."
    ],
    solution: `int sumar(int a, int b) {\n  return a + b;\n}`
  },
  "f2-1-c-estructura": {
    deepDive: [
      "C (creado por Dennis Ritchie para desarrollar UNIX) es un lenguaje estructurado de nivel medio que compila directamente a código nativo. Antes de compilar pasa por el **preprocesador**, que ejecuta directivas que empiezan por `#` como `#include <stdio.h>` (copia las cabeceras estándar) o `#define MAX 100` (sustitución textual).",
      "Todo ejecutable en C empieza en `int main(void)` y devuelve al sistema operativo un código de estado: **`return 0;`** significa ejecución exitosa, y distinto de cero indica error. Para imprimir se usa `printf` con especificadores de formato."
    ],
    codeExample: {
      file: "main.c",
      code: `#include <stdio.h>   // Librería estándar de Entrada/Salida

int main(void) {
    int edad = 30;
    float nota = 8.75f;
    char grupo = 'A';
    printf("Edad: %d | Nota: %.2f | Grupo: %c\\n", edad, nota, grupo);
    return 0; // 0 = OK para el sistema operativo
}`
    },
    examTraps: [
      "Tabla de especificadores de `printf` / `scanf`: **`%d` o `%i`** (`int`), **`%u`** (`unsigned int`), **`%ld`** (`long`), **`%f`** (`float`/`double` en printf), **`%c`** (`char`), **`%s`** (cadena `char*`), **`%p`** (dirección de puntero en hexadecimal), **`%x`** (hexadecimal).",
      "En **`scanf(\"%d\", &edad);`** es obligatorio poner **`&`** delante de variables primitivas para indicar en qué dirección guardar el dato leído (salvo en arrays `char nombre[]`, que ya son direcciones).",
      "`%.2f` redondea visualmente la salida a 2 decimales."
    ],
    solution: `#include <stdio.h>\n\nint main() {\n    int nota = 9;\n    printf("Nota: %d\\n", nota);\n    return 0;\n}`
  },
  "f2-2-c-cadenas-sizeof": {
    deepDive: [
      "El operador **`sizeof`** se resuelve en **tiempo de compilación** y devuelve el número de bytes que ocupa un tipo o variable en memoria. En arquitecturas estándar de 32/64 bits: `char` = 1 byte, `short` = 2 bytes, `int` = 4 bytes, `float` = 4 bytes, `double` = 8 bytes.",
      "En C **no existe el tipo primitivo `string`**. Las cadenas son arrays de `char` rematados obligatoriamente por el carácter nulo **`'\\0'`** (valor numérico `0`). Así, `\"Sol\"` necesita **4 bytes**: `'S'`, `'o'`, `'l'` y `'\\0'`."
    ],
    codeExample: {
      file: "cadenas.c",
      code: `#include <stdio.h>
#include <string.h> // strlen, strcpy, strcmp

int main(void) {
    char palabra[] = "Hola";
    printf("sizeof: %zu\\n", sizeof(palabra)); // Imprime 5 (incluye '\\0')
    printf("strlen: %zu\\n", strlen(palabra)); // Imprime 4 (letras reales sin '\\0')
    return 0;
}`
    },
    examTraps: [
      "**Pregunta estrella INAP:** `sizeof(\"Hola\")` devuelve **`5`**, mientras que `strlen(\"Hola\")` (de `<string.h>`) devuelve **`4`**.",
      "En C **NO puedes comparar cadenas con `==`** (`a == b` solo compara si apuntan a la misma dirección de memoria). Debes usar **`strcmp(a, b) == 0`** (devuelve `0` cuando son idénticas).",
      "Tampoco puedes reasignar un array con `cad = \"Nuevo\";`: se usa `strcpy` o `strncpy`."
    ],
    solution: `const int MAX = 5;\nchar saludo[3] = "OK";\nprintf("%s %d", saludo, MAX);`
  },
  "f2-3-c-punteros": {
    deepDive: [
      "Un **puntero** es simplemente una variable cuyo contenido es la **dirección de memoria** de otra variable. Para dominarlos basta distinguir dos momentos: en la declaración `int *p;` el asterisco dice *\"p es un puntero a entero\"*; en una expresión `*p` el asterisco **desreferencia** (*\"accede al valor guardado en esa dirección\"*).",
      "Los arrays y los punteros están íntimamente ligados en C: el identificador `arr` se evalúa como la dirección del primer elemento (`&arr[0]`). Por **aritmética de punteros**, sumar `p + 1` no avanza 1 byte, sino `1 * sizeof(tipo)` bytes hasta el siguiente elemento."
    ],
    codeExample: {
      file: "punteros.c",
      code: `int v[3] = {10, 20, 30};
int *p = v;          // Equivale a: int *p = &v[0];

printf("%d\\n", *p);       // 10 (primer elemento)
printf("%d\\n", *(p + 2)); // 30 (equivale exactamente a v[2])

*p = 99;             // Cambia v[0] a 99`
    },
    examTraps: [
      "**Identidad fundamental en C:** `arr[i]` es azúcar sintáctico exacto de **`*(arr + i)`**.",
      "Un puntero `int *p` en un sistema de **64 bits** ocupa **8 bytes** (`sizeof(p) == 8`), independientemente de si apunta a `char`, `int` o `double` (porque todas las direcciones miden 64 bits).",
      "Desreferenciar un puntero `NULL` o no inicializado provoca fallo de segmentación (**Segmentation Fault**)."
    ],
    solution: `int edad = 18;\nint *p = &edad;\n*p = 30;\nprintf("%d", edad);`
  },
  "f2-4-c-struct-memoria": {
    deepDive: [
      "`struct` permite crear registros compuestos agrupando variables de distintos tipos bajo un mismo bloque. Si accedes desde una variable normal usas el operador punto (`alumno.nota`); si accedes a través de un puntero usas el **operador flecha** (`ptr->nota`, equivalente a `(*ptr).nota`).",
      "La memoria de un proceso se divide en: **Código/Texto**, **Datos globales/estáticos**, **Stack (Pila)** para variables locales automáticas (rápida, tamaño limitado, se libera sola al salir de la función) y **Heap (Montículo)** para memoria dinámica gestionada manualmente con `<stdlib.h>`: `malloc`, `calloc`, `realloc` y `free`."
    ],
    codeExample: {
      file: "memoria_heap.c",
      code: `#include <stdlib.h>

typedef struct { int id; float salario; } Empleado;

int main(void) {
    Empleado *e = (Empleado*) malloc(sizeof(Empleado));
    if (e != NULL) {         // Siempre comprobar si hubo RAM disponible
        e->id = 101;         // Flecha (->) porque 'e' es puntero
        e->salario = 2400.0f;
        free(e);             // Evita fuga de memoria (Memory Leak)
        e = NULL;            // Evita puntero colgante (Dangling Pointer)
    }
    return 0;
}`
    },
    examTraps: [
      "**Diferencia de examen `<stdlib.h>`:** `malloc(bytes)` deja basura en la memoria; **`calloc(n, tam)`** inicializa todos los bytes a **`0`**; **`realloc(ptr, nuevoTam)`** redimensiona el bloque.",
      "**Memory Leak (fuga):** perder la referencia a un bloque del Heap sin hacer `free()`. **Dangling Pointer (puntero colgante):** seguir usando `ptr` después de haber hecho `free(ptr)`.",
      "En una `union` de C (a diferencia de `struct`), todos los campos **comparten el mismo espacio de memoria** y su tamaño es el del campo más grande."
    ],
    solution: `int *ptr = (int*) malloc(sizeof(int));\n*ptr = 99;\nprintf("%d", *ptr);\nfree(ptr);`
  },
  "f2-5-c-trazas": {
    deepDive: [
      "Para resolver cualquier traza de examen sin equivocarte, dibuja una pequeña **tabla de estado** en el margen del papel con el valor actual de cada variable y hacia qué casilla apunta cada puntero.",
      "Presta especial atención a dos jugadas típicas: **1)** funciones que reciben `int *a` (cambian la variable externa) mezcladas con parámetros `int b` (solo cambian la copia local); **2)** expresiones combinadas como `*p++`, donde por precedencia avanza el puntero tras leer el elemento actual."
    ],
    codeExample: {
      file: "traza_examen.c",
      code: `void intercambiar(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}
// En main:
int x = 10, y = 20;
intercambiar(&x, &y); // x=20, y=10 (si no usara punteros, quedarían 10 y 20)`
    },
    examTraps: [
      "**Precedencia crítica:** `*p++` equivale a `*(p++)` (usa `*p` actual y mueve el puntero a la siguiente casilla), mientras que `(*p)++` incrementa el número guardado sin mover el puntero.",
      "Una variable local declarada **`static`** dentro de una función en C **conserva su valor entre llamadas sucesivas** (no se destruye al salir de la función).",
      "Revisa siempre la condición de parada del `for` (`< 2` da 2 vueltas: `0` y `1`, no llega al índice `2`)."
    ],
    solution: `3 5 6`
  },
  "f2-6-cpp-iostream": {
    deepDive: [
      "C++ (Bjarne Stroustrup) amplía C añadiendo orientación a objetos, programación genérica y una biblioteca estándar riquísima (**STL**). En lugar de `stdio.h`, la E/S estándar usa flujos tipados en `<iostream>`: `std::cout <<` (flujo de salida) y `std::cin >>` (flujo de entrada), que detectan el tipo automáticamente sin `%d` ni `%s`.",
      "El prefijo `std::` accede al espacio de nombres (**`namespace`**) estándar mediante el operador de resolución de ámbito `::`, evitando choques de nombres en proyectos grandes. Y `std::string` gestiona memoria dinámica de cadenas de forma segura y automática."
    ],
    codeExample: {
      file: "saludo.cpp",
      code: `#include <iostream>
#include <string>

int main() {
    std::string nombre = "Ada";
    nombre += " Lovelace"; // Concatenación directa con '+'
    std::cout << "Pionera: " << nombre << " (" << nombre.length() << ")\\n";
    return 0;
}`
    },
    examTraps: [
      "Las cabeceras heredadas de C en C++ pierden el `.h` y ganan una `c` delante: `<stdio.h>` → **`<cstdio>`**, `<stdlib.h>` → **`<cstdlib>`**, `<math.h>` → **`<cmath>`**.",
      "Diferencia entre `std::endl` y `'\\n'`: `std::endl` inserta salto de línea **y además fuerza el vaciado del búfer (`flush`)**.",
      "`std::cin >> texto` corta la lectura en el primer espacio en blanco; para leer una línea completa con espacios se usa **`std::getline(std::cin, texto)`**."
    ],
    solution: `#include <iostream>\n#include <string>\n\nint main() {\n    std::string lenguaje = "C++";\n    std::cout << "Hola " << lenguaje << std::endl;\n    return 0;\n}`
  },
  "f2-7-cpp-referencias": {
    deepDive: [
      "Las **referencias (`T &ref`)** son una de las mejores aportaciones de C++: crean un **alias directo** hacia una variable existente. A diferencia de los punteros, una referencia **no puede ser nula**, **debe inicializarse al declararse** y **no puede cambiar de objetivo** después.",
      "Para pasar objetos pesados (como `std::string` o `std::vector`) a funciones sin pagar el coste de copiarlos y sin permitir que la función los modifique, el estándar profesional en C++ es **`const std::string &texto`** (referencia constante). Además, C++ permite **sobrecarga de funciones** cambiando la lista de parámetros."
    ],
    codeExample: {
      file: "referencias.cpp",
      code: `// Paso por referencia constante: 0 copias + lectura segura
void mostrar(const std::string &msg) {
    std::cout << msg << "\\n";
}

// Sobrecarga: mismo nombre, distinta firma de parámetros
int area(int lado)             { return lado * lado; }
int area(int base, int altura) { return base * altura; }`
    },
    examTraps: [
      "**Regla de sobrecarga (en C++, Java y C#):** cambiar **únicamente el tipo de retorno** (`int f(int x)` vs `double f(int x)`) **NO es sobrecarga válida** y provoca error de compilación.",
      "C++11 introdujo **`nullptr`** tipado para sustituir al macro `NULL` (`0`) de C y evitar ambigüedades en funciones sobrecargadas.",
      "Los parámetros con **valores por defecto** (`void f(int a, int b = 10)`) en C++ y C# deben ir siempre **al final (a la derecha)** de la lista de parámetros."
    ],
    solution: `void duplicar(int &n) { n *= 2; }\nvoid duplicar(double &n) { n *= 2; }`
  },
  "f2-8-cpp-clases": {
    deepDive: [
      "En C++, una `class` encapsula atributos y métodos con visibilidad **`private` por defecto** (mientras que en `struct` de C++ todo es **`public` por defecto**, siendo esa su única diferencia real en C++).",
      "El **constructor** inicializa el objeto al nacer, y el **destructor (`~NombreClase()`)** se invoca automáticamente cuando un objeto del Stack sale de ámbito o cuando se aplica `delete` a un objeto del Heap. Esto habilita el patrón estrella de C++: **RAII** (*Resource Acquisition Is Initialization*), cerrando archivos o liberando memoria automáticamente sin olvidar nada."
    ],
    codeExample: {
      file: "Conexion.cpp",
      code: `class Conexion {
private:
    int puerto;
public:
    Conexion(int p) : puerto(p) { /* Lista de inicialización */ }
    ~Conexion() { /* Se ejecuta solo al salir de ámbito (RAII) */ }
}; // ¡Ojo! En C++ las definiciones de class/struct terminan en ';'`
    },
    examTraps: [
      "Un destructor en C++ **NO puede recibir parámetros** y **NO puede sobrecargarse** (solo existe un destructor por clase).",
      "En C++ las clases terminan con **`;` tras la llave `};`** (en Java y C# no hace falta).",
      "Si una clase en C++ va a tener herencia polimórfica, su destructor base debe declararse **`virtual ~Padre()`** para evitar fugas al destruir un hijo desde un puntero al padre."
    ],
    solution: `class Caja {\nprivate:\n    int valor;\npublic:\n    Caja(int v) { valor = v; }\n    ~Caja() {}\n};`
  },
  "f2-9-cpp-memoria-templates": {
    deepDive: [
      "En C++, `new` reserva memoria en el Heap **y llama al constructor**; `delete` **llama al destructor** y libera la memoria (`malloc`/`free` de C NO llaman a constructores ni destructores). En C++ moderno (C++11+) se recomiendan **punteros inteligentes** (`std::unique_ptr`, `std::shared_ptr`) en `<memory>` que hacen el `delete` automáticamente.",
      "Las **plantillas (`template <typename T>`)** permiten generar clases y funciones para cualquier tipo en tiempo de compilación (base de contenedores STL como `std::vector<int>` o `std::map<std::string, int>`)."
    ],
    codeExample: {
      file: "modern_cpp.cpp",
      code: `#include <vector>
#include <memory>

template <typename T>
T maximo(T a, T b) { return (a > b) ? a : b; }

int main() {
    int *arr = new int[5];
    delete[] arr; // Obligatorio [] para arrays creados con new[]

    auto ptr = std::make_unique<int>(42); // C++ moderno: se libera solo
}`
    },
    examTraps: [
      "**Emparejamiento estricto:** `malloc` ↔ `free`, `new` ↔ `delete`, `new[]` ↔ `delete[]`. Mezclarlos es comportamiento indefinido (*Undefined Behavior*).",
      "En `template <typename T>` y `template <class T>` las palabras `typename` y `class` significan **exactamente lo mismo** (incluso para tipos primitivos como `int`).",
      "Diferencia C++ vs Java: los `template` de C++ generan una copia compilada por cada tipo usado; los Genéricos `<T>` de Java usan **borrado de tipos (*Type Erasure*)**."
    ],
    solution: `template <typename T>\nT sumar(T a, T b) { return a + b; }\n// Salida de cout << x: 5`
  },
  "f3-1-poo-clases-objetos": {
    titleOverride: "3.1 Qué es POO: Clases, Objetos e Instanciación",
    deepDive: [
      "La **Programación Orientada a Objetos (POO)** modela el software en torno a entidades que combinan **estado** (atributos/campos) y **comportamiento** (métodos). Se apoya en **4 pilares clásicos de examen**: **Abstracción**, **Encapsulación**, **Herencia** y **Polimorfismo**.",
      "En Java y C#, declarar `Coche miCoche;` solo crea en la pila (**Stack**) una referencia vacía (`null`). Solo cuando ejecutas `new Coche()` se reserva espacio real para el objeto en el **Heap** y se devuelve su referencia."
    ],
    codeExample: {
      file: "Coche.java",
      code: `public class Coche {
    String marca;     // Atributo (estado)
    int velocidad;    // Por defecto en el Heap se inicializa a 0

    void acelerar(int kmh) { // Método (comportamiento)
        velocidad += kmh;
    }
}
// Uso:
Coche c1 = new Coche(); // Instancia en el Heap
c1.acelerar(50);`
    },
    examTraps: [
      "Si una referencia vale `null` e intentas llamar a `c1.acelerar(10)`, se lanza **`NullPointerException`** en Java o **`NullReferenceException`** en C#.",
      "Valores por defecto de **atributos en el Heap** (Java/C#): numéricos = `0`, `boolean`/`bool` = `false`, referencias = `null`. (Las variables locales de un método **NO** reciben valor por defecto).",
      "En **C#**, además de `class` (tipo referencia en Heap), `struct` crea **tipos valor** ligeros alojados directamente en el Stack."
    ],
    solution: `class Coche {\n    void arrancar() { System.out.println("Motor encendido"); }\n}\nCoche c = new Coche();\nc.arrancar();`
  },
  "f3-2-encapsulacion-acceso": {
    titleOverride: "3.2 Encapsulación, Modificadores y Propiedades",
    deepDive: [
      "**Encapsular** protege la integridad del objeto declarando sus atributos `private` y controlando cómo se leen o modifican mediante métodos públicos (*getters/setters* en Java) o **Propiedades** (`{ get; set; }` / `{ get; init; }` en C#).",
      "Memoriza la matriz de visibilidad entre Java y C#: `public` (acceso total), `private` (solo la misma clase), `protected` (subclases; ¡y en Java también todo el mismo `package`!). Cuando omites el modificador en un miembro: en **Java** es *package-private* (visible en su paquete); en **C#** es **`private`**."
    ],
    codeExample: {
      file: "Cuenta.cs",
      code: `// En C#: Propiedades limpias con validación o auto-implementadas
public class Cuenta {
    public string Titular { get; init; } // Solo lectura tras construir
    public double Saldo { get; private set; } // Lectura pública, escritura privada

    public void Ingresar(double importe) {
        if (importe > 0) Saldo += importe;
    }
}`
    },
    examTraps: [
      "**Visibilidad por defecto de una clase de primer nivel:** en Java sin modificador es de paquete; en C# sin modificador es **`internal`** (visible en todo el ensamblado `.dll`/`.exe`).",
      "C# añade dos modificadores compuestos muy preguntados: **`protected internal`** (subclases **O** mismo ensamblado) y **`private protected`** (subclases **Y** dentro del mismo ensamblado).",
      "Java 16+ incorporó **`record Punto(int x, int y) {}`** (y C# 9+ `record`) para crear portadores de datos inmutables con `equals`, `hashCode` y *getters* automáticos."
    ],
    solution: `class Cuenta {\n    public double Saldo { get; set; }\n}`
  },
  "f3-3-constructores-this-static": {
    titleOverride: "3.3 Constructores, 'this' y Miembros 'static'",
    deepDive: [
      "Si no escribes ningún constructor en una clase, el compilador genera un **constructor vacío por defecto** (`Clase()`). ¡Atención!: en cuanto defines cualquier constructor con parámetros (`Clase(int x)`), **el constructor vacío automático desaparece** salvo que lo escribas tú también.",
      "Los miembros **`static`** pertenecen a la clase en sí, no a cada objeto individual: solo existe **una copia en memoria** compartida por todas las instancias, y se invocan con `NombreClase.metodo()` (como `Math.sqrt(9)`)."
    ],
    codeExample: {
      file: "Contador.java",
      code: `public class Usuario {
    public static int totalCreados = 0; // Compartido por toda la clase
    private String nombre;              // Propio de cada instancia

    public Usuario(String nombre) {
        this.nombre = nombre;           // 'this' desambigua atributo vs parámetro
        Usuario.totalCreados++;
    }
}`
    },
    examTraps: [
      "**Trampa fija de compilación:** si creas `class A { A(int x){} }` y luego haces `new A()`, **NO compila** porque al definir `A(int)` se suprimió el constructor sin argumentos por defecto.",
      "En Java puedes encadenar un constructor con otro de la misma clase usando **`this(...)`** en la primera línea; en C# se escribe en la cabecera: `public Usuario() : this(\"Anonimo\") {}`.",
      "En C# existe **`static class`** (ej. `Math`), que no se puede instanciar con `new` y solo admite miembros `static`."
    ],
    solution: `class Alumno {\n    String nombre;\n    Alumno(String nombre) {\n        this.nombre = nombre;\n    }\n}`
  },
  "f3-4-herencia-final-sealed": {
    titleOverride: "3.4 Herencia: extends/super vs :/base y final/sealed",
    deepDive: [
      "La herencia establece una relación jerárquica **\"es-un\"** (*is-a*) donde la subclase hereda atributos y métodos no privados de la superclase. Todas las clases heredan implícitamente de una raíz universal: **`java.lang.Object`** en Java y **`System.Object` (`object`)** en C#.",
      "Al instanciar un objeto hijo, **siempre se ejecuta primero el constructor del padre** (de arriba abajo en la jerarquía). Si el padre no tiene constructor vacío, el hijo está obligado a invocar explícitamente `super(args)` (Java) o `: base(args)` (C#)."
    ],
    codeExample: {
      file: "HerenciaComparada.cs",
      code: `// JAVA:                         // C#:
// class Padre {}                class Padre {}
// class Hijo extends Padre {    class Hijo : Padre {
//   Hijo() { super(); }           public Hijo() : base() {}
// }                             }
// final class NoHeredable {}    sealed class NoHeredable {}`
    },
    examTraps: [
      "**Orden de ejecución de constructores:** en `Abuelo -> Padre -> Hijo`, hacer `new Hijo()` imprime primero `Abuelo`, luego `Padre` y por último `Hijo`.",
      "`String` en Java es una clase **`final`** (y en C# `string` es **`sealed`**) e **inmutable**: cualquier concatenación crea un objeto nuevo (para concatenar en bucle se usa `StringBuilder`).",
      "Ni Java ni C# permiten herencia múltiple de clases (en C++ sí existe, con el riesgo del *problema del diamante*)."
    ],
    solution: `class Animal {\n    Animal(String tipo) {}\n}\nclass Perro extends Animal {\n    Perro() {\n        super("Canino");\n    }\n}`
  },
  "f3-5-polimorfismo-override": {
    titleOverride: "3.5 Polimorfismo: Overloading vs Overriding",
    deepDive: [
      "Distingue siempre el polimorfismo estático (en compilación: **Sobrecarga / *Overloading***) del polimorfismo dinámico (en ejecución: **Sobreescritura / *Overriding***).",
      "La diferencia crucial entre Java y C# está en el comportamiento por defecto: en **Java**, todo método de instancia no `private` ni `final` es polimórfico (*virtual*) automáticamente. En **C#**, los métodos son cerrados al polimorfismo por defecto: la clase base debe autorizarlo con **`virtual`** (o `abstract`) y la hija confirmarlo con **`override`**."
    ],
    codeExample: {
      file: "Polimorfismo.cs",
      code: `public class Empleado {
    public virtual double CalcularBonus() => 100.0; // 'virtual' habilita override
}
public class Directivo : Empleado {
    public override double CalcularBonus() => 500.0; // Redefinición polimórfica
}
// Polimorfismo dinámico:
Empleado emp = new Directivo();
emp.CalcularBonus(); // Devuelve 500.0 (manda el tipo real en el Heap)`
    },
    examTraps: [
      "Al sobrescribir (*Override*) un método **NO puedes reducir su visibilidad** (por ejemplo, si en el padre es `public`, en el hijo no puede pasar a `protected` o `private`).",
      "En Java, `@Override` es opcional pero muy recomendable para que el compilador avise si te equivocas al escribir el nombre del método; en C#, la palabra clave `override` es **obligatoria**.",
      "Los métodos `static` y `private` **NO se sobrescriben** (si declaras uno igual en la hija, simplemente se oculta según el tipo de la variable)."
    ],
    solution: `class Animal {\n    public virtual void Sonido() { Console.WriteLine("..."); }\n}\nclass Gato : Animal {\n    public override void Sonido() { Console.WriteLine("Miau"); }\n}`
  },
  "f3-6-abstractas-vs-interfaces": {
    titleOverride: "3.6 Clases Abstractas vs Interfaces",
    deepDive: [
      "Usa una **`abstract class`** cuando quieras compartir código base, constructores y **atributos de estado** entre clases estrechamente emparentadas (*relación es-un*). Basta con que una clase tenga un solo método `abstract` (sin cuerpo `{}`) para que toda la clase deba declararse `abstract`.",
      "Usa una **`interface`** cuando quieras definir un **contrato de comportamiento** que puedan cumplir clases de familias distintas (*relación sabe-hacer*, ej. `Comparable`, `Serializable`, `IDisposable`). Una clase puede implementar **tantas interfaces como quiera**."
    ],
    codeExample: {
      file: "Contratos.java",
      code: `abstract class Figura {
    protected String color;          // Tiene estado (atributos de instancia)
    public abstract double area();   // Sin cuerpo: obliga a las hijas
}
interface Dibujable {
    void dibujar();                  // Implícitamente public abstract en Java
    default void limpiar() {}        // Java 8+: método default con cuerpo
}`
    },
    examTraps: [
      "En una `interface` de Java, todas las variables que declares son implícitamente **`public static final`** (constantes) y los métodos sin cuerpo son **`public abstract`**.",
      "Si una subclase hereda de una clase abstracta pero **no implementa todos** sus métodos abstractos, la subclase también debe declararse `abstract`.",
      "En C# por convención oficial todas las interfaces empiezan por **`I` mayúscula** (`IEnumerable`, `IDisposable`, `ILogger`)."
    ],
    solution: `class Ave {}\ninterface Volador { void volar(); }\ninterface Nadador { void nadar(); }\nclass Pato extends Ave implements Volador, Nadador {\n    public void volar() {}\n    public void nadar() {}\n}`
  },
  "f3-7-excepciones": {
    titleOverride: "3.7 Excepciones: try-catch-finally y Checked vs Unchecked",
    deepDive: [
      "En Java toda excepción hereda de `Throwable`, que se bifurca en **`Error`** (fallos graves de la JVM como `OutOfMemoryError`, no se capturan) y **`Exception`**. Dentro de `Exception`, las subclases de `RuntimeException` (`NullPointerException`, `ArithmeticException`, `IndexOutOfBoundsException`) son **Unchecked**; el resto (`IOException`, `SQLException`) son **Checked** y el compilador exige capturarlas con `try-catch` o propagarlas con `throws`.",
      "Para cerrar recursos automáticamente (archivos, conexiones BD) sin escribir `finally` manuales, Java 7+ ofrece **`try-with-resources`** (`AutoCloseable`) y C# ofrece **`using`** (`IDisposable`)."
    ],
    codeExample: {
      file: "RecursosSeguros.java",
      code: `// Orden de catch: SIEMPRE de la excepción más específica a la más general
try (var lector = new java.io.FileReader("datos.txt")) { // AutoCloseable
    int c = lector.read();
} catch (java.io.FileNotFoundException e) { // Hija (específica) primero
    System.out.println("No existe");
} catch (java.io.IOException e) {           // Padre (general) después
    System.out.println("Error E/S");
} finally {
    System.out.println("Se ejecuta SIEMPRE");
}`
    },
    examTraps: [
      "**Error de compilación clásico:** colocar `catch (Exception e)` **encima** de `catch (IOException e)` no compila en Java ni C# porque el primer bloque ya atrapa todo y deja inalcanzable al segundo.",
      "En **C# NO existen excepciones Checked** ni la palabra clave `throws`: todas las excepciones se comportan como *Unchecked*.",
      "Incluso si dentro del `try` hay un `return 10;`, el bloque **`finally` se ejecuta antes** de abandonar definitivamente el método."
    ],
    solution: `ACD`
  },
  "f3-8-colecciones": {
    titleOverride: "3.8 Colecciones: Listas, Conjuntos (Set) y Diccionarios (Map)",
    deepDive: [
      "Elegir la estructura de datos correcta según el enunciado es pregunta fija de oposición. Tienes 4 familias esenciales: **Listas** (ordenadas por índice, admiten duplicados), **Conjuntos / Set** (sin duplicados), **Mapas / Diccionarios** (pares `Clave -> Valor` con claves únicas) y **Colas / Pilas** (`Queue` FIFO vs `Stack` LIFO).",
      "Además, en Java distingue las variantes de implementación: `HashSet` / `HashMap` (basadas en tabla hash, **`O(1)`**, sin orden), `LinkedHashSet` / `LinkedHashMap` (mantienen **orden de inserción**) y `TreeSet` / `TreeMap` (árbol rojo-negro, **`O(log n)`**, ordenadas de menor a mayor)."
    ],
    codeExample: {
      file: "ColeccionesEquivalentes.cs",
      code: `// JAVA (java.util)                  |  C# (System.Collections.Generic)
// List<String> l = new ArrayList<>();|  List<string> l = new();
// Set<String> s  = new HashSet<>();  |  HashSet<string> s = new();
// Map<Integer,String> m = new HashMap<>(); | Dictionary<int,string> m = new();

List<int> numeros = new List<int>();
numeros.Add(42); // En C#: .Add() y .Count | En Java: .add() y .size()`
    },
    examTraps: [
      "En **Java**, los Genéricos no admiten tipos primitivos directos: `ArrayList<int>` **NO compila**; debes usar su clase envoltorio (*Wrapper*): **`ArrayList<Integer>`** (en **C#** `List<int>` sí es válido y eficiente).",
      "`ArrayList` es muy rápido leyendo por índice `O(1)`, mientras que `LinkedList` (lista doblemente enlazada) es `O(n)` al buscar por índice pero rápida insertando en extremos.",
      "En un `HashMap` / `Dictionary`, si insertas una clave que ya existía, **sobrescribe su valor** (en C# `.Add()` lanza excepción si existe; `dict[k] = v` sobrescribe)."
    ],
    solution: `List<int> numeros = new List<int>();\nnumeros.Add(42);`
  },
  "f3-9-genericos-lambda-gc": {
    titleOverride: "3.9 Genéricos <T>, Lambdas y Garbage Collector",
    deepDive: [
      "Los **Genéricos (`<T>`)** aportan parametrización de tipos verificada por el compilador. Las **expresiones Lambda** permiten tratar funciones como datos para procesar colecciones de forma declarativa: en Java con la **Stream API** (`lista.stream().filter(...).map(...)`) y en C# con **LINQ** (`lista.Where(...).Select(...)`).",
      "El **Garbage Collector (GC)** de la JVM y del CLR organiza el Heap por **generaciones** (objetos jóvenes de vida corta vs longevos) para recolectar automáticamente la memoria inalcanzable sin pausas largas."
    ],
    codeExample: {
      file: "StreamsVsLinq.java",
      code: `// JAVA (sintaxis flecha simple '->' + Streams):
var paresJava = nums.stream()
                    .filter(n -> n % 2 == 0)
                    .map(n -> n * 10)
                    .toList();

// C# (sintaxis flecha doble '=>' + LINQ):
// var paresCs = nums.Where(n => n % 2 == 0).Select(n => n * 10).ToList();`
    },
    examTraps: [
      "**Sintaxis Lambda exacta:** Java usa flecha simple **`->`** (`x -> x + 1`); C# y JavaScript usan flecha doble **`=>`** (`x => x + 1`).",
      "`System.gc()` en Java o `GC.Collect()` en C# **sugieren/solicitan** la recolección, pero en Java no garantizan su ejecución inmediata y **nunca sustituyen** al cierre de conexiones/archivos (`try-with-resources` / `using`).",
      "En Java, una interfaz con **un único método abstracto** se denomina **Interfaz Funcional** (`@FunctionalInterface`, ej. `Predicate<T>`, `Function<T,R>`, `Consumer<T>`, `Supplier<T>`)."
    ],
    solution: `class Caja<T> {\n    T contenido;\n}`
  },
  "f3-10-taller-trazas-poo": {
    titleOverride: "3.10 Taller de Trazas POO (Java vs C#)",
    deepDive: [
      "Ante una pregunta de traza con `Padre x = new Hijo();`, aplica siempre la **regla de los dos tiempos**: **1) En compilación** manda el tipo de la izquierda (`Padre`): solo puedes llamar a métodos declarados en `Padre`. **2) En ejecución** manda el objeto real de la derecha (`Hijo`) **siempre que haya sobreescritura polimórfica**.",
      "¿Cuándo NO manda el `Hijo`? En tres casos de oro para examen: **a)** en **atributos/campos** (los atributos nunca son polimórficos; manda `Padre`), **b)** en métodos **`static`**, y **c)** en **C# cuando falta `virtual/override`** (o se usa `public new void F()` para ocultar)."
    ],
    codeExample: {
      file: "ReglaDosTiempos.java",
      code: `class A {
    int valor = 10;
    void metodo() { System.out.println("Método A"); }
}
class B extends A {
    int valor = 20;
    @Override void metodo() { System.out.println("Método B"); }
}
A ref = new B();
ref.metodo();              // Imprime "Método B" (método -> dinámico -> B)
System.out.println(ref.valor); // Imprime 10 (atributo -> estático -> A)`
    },
    examTraps: [
      "**Trampa suprema de atributos en Java:** `ref.valor` lee el atributo de **`A` (`10`)**, mientras que `ref.metodo()` ejecuta el método de **`B`**. ¡Los atributos NO se sobrescriben!",
      "Para comprobar en ejecución el tipo real de un objeto antes de hacer *downcasting*: Java usa **`obj instanceof Hijo`**; C# usa **`obj is Hijo`** o **`obj as Hijo`** (que devuelve `null` en vez de lanzar `InvalidCastException`).",
      "Si haces `(Hermano) obj` cuando `obj` es instancia de `Hijo`, compila pero lanza **`ClassCastException`** (Java) / **`InvalidCastException`** (C#)."
    ],
    solution: `2, 1`
  },
  "f4-1-ecosistema-java-jakarta": {
    deepDive: [
      "Comprende la muñeca rusa de Java: la **JVM** ejecuta archivos `.class` (*Bytecode*) verificando seguridad y gestionando el Heap; el **JRE** envuelve la JVM añadiendo las bibliotecas base (`java.lang`, `java.util`, etc.) para ejecutar aplicaciones; el **JDK** envuelve el JRE añadiendo `javac` (compilador), `jar` (empaquetador), `javadoc` y `jdb`.",
      "En el mundo servidor/corporativo, Sun creó **J2EE** (1999), Oracle la renombró a **Java EE** (versión 5 a 8) y en 2017 cedió el estándar a la **Eclipse Foundation** bajo el nombre **Jakarta EE**. Mientras Jakarta EE 8 mantuvo `javax.*`, **Jakarta EE 9** realizó la migración obligatoria al espacio de nombres **`jakarta.*`** (y Jakarta EE 10/11 modernizaron CDI, REST y concurrencia)."
    ],
    codeExample: {
      file: "HolaServlet.java",
      code: `// Antes (Java EE 8 / Jakarta EE 8): import javax.servlet.http.*;
// Ahora (Jakarta EE 9 / 10 / 11):
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/estado")
public class EstadoServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws java.io.IOException {
        resp.getWriter().write("Jakarta EE operativo");
    }
}`
    },
    examTraps: [
      "**Gobernanza:** Java SE se gestiona mediante el **JCP** (*Java Community Process*, documentos **JSR**); Jakarta EE lo gobierna la **Eclipse Foundation**.",
      "Tomcat 10+ ya usa paquetes **`jakarta.servlet.*`**, mientras que Tomcat 9 usaba **`javax.servlet.*`** (desplegar un `.war` antiguo en Tomcat 10 sin migrar falla al arrancar).",
      "Herramientas del JDK que caen en test: `javac` (compila), `java` (lanza JVM), `jar` (empaqueta), `jdeps` (analiza dependencias), `javadoc` (documentación HTML)."
    ],
    solution: `import jakarta.servlet.http.HttpServlet;\nimport jakarta.servlet.annotation.WebServlet;\n\n@WebServlet("/hola")\npublic class HolaServlet extends HttpServlet {\n  // Servlet Jakarta EE\n}`
  },
  "f4-2-arquitectura-contenedores": {
    deepDive: [
      "Jakarta EE divide las responsabilidades en **4 capas lógicas**: **1) Capa Cliente** (navegador, móvil, app escritorio), **2) Capa Web** (gestiona HTTP y presentación: Servlets, JSP, Jakarta Faces/JSF, REST), **3) Capa de Negocio** (reglas corporativas y transacciones: EJB, CDI), **4) Capa EIS / Datos** (*Enterprise Information System*: bases de datos vía JDBC/JPA, ERPs vía Jakarta Connectors/JCA).",
      "Los **Contenedores** proporcionan servicios transversales automáticos (ciclo de vida, pool de hilos, transacciones `JTA`, seguridad, inyección `CDI`) para que el programador se centre en la lógica. Existen dos perfiles oficiales desde Java EE 6+: **Web Profile** (ligero, para apps web modernas) y **Full Platform** (incluye mensajería JMS, conectores JCA, batch, etc.) — además del nuevo **Core Profile** (Jakarta EE 10) orientado a microservicios cloud."
    ],
    codeExample: {
      file: "arquitectura_capas.txt",
      code: `[Cliente HTTP] ──► [Contenedor Web: Tomcat / Jetty]
                      └── Servlets, JSP, JSF, Jakarta REST (solo Web)

[Cliente Corp] ──► [Servidor de Aplicaciones Completo: WildFly / Payara / GlassFish / WebLogic / Open Liberty]
                      ├── Contenedor Web (Servlets, JSF, JAX-RS)
                      ├── Contenedor EJB / CDI (Negocio + Transacciones JTA)
                      └── Servicios Full: JMS (Colas), JCA, Batch, Jakarta Mail`
    },
    examTraps: [
      "**Clasificación de servidores de examen:** **Solo Contenedor Web**: *Apache Tomcat*, *Eclipse Jetty*. **Servidores Jakarta EE completos**: *WildFly / JBoss EAP*, *GlassFish*, *Payara*, *Open Liberty / WebSphere*, *Oracle WebLogic*, *Apache TomEE*.",
      "Los **3 perfiles de Jakarta EE 10+**: *Core Profile* (microservicios REST/CDI), *Web Profile* (aplicaciones web) y *Platform / Full Profile* (todo el estándar).",
      "**JTA (*Jakarta Transactions*)** coordina transacciones distribuidas (protocolo *Two-Phase Commit* `2PC`) entre varias bases de datos o colas."
    ],
    solution: `const servidores = {\n  tomcat: "web",\n  wildfly: "full"\n};`
  },
  "f4-3-componentes-empaquetado": {
    deepDive: [
      "Domina cada sigla de Jakarta EE: **Servlet** procesa peticiones/respuestas HTTP con una **única instancia multihilo** (ciclo `init()` una vez → `service()` en un hilo por petición llamando a `doGet`/`doPost` → `destroy()` al apagar). **JSP** compila plantillas HTML+Java a un Servlet; **Jakarta Faces (JSF)** usa componentes UI con *Facelets* (`.xhtml`).",
      "En negocio e integración: **CDI** (`@Inject`, ámbitos `@RequestScoped`, `@SessionScoped`, `@ApplicationScoped`) es el motor central de inyección de dependencias; **EJB** ofrece componentes transaccionales (*Stateless*, *Stateful*, *Singleton*, *MDB*); **JMS** gestiona mensajería asíncrona **Punto a Punto (*Queue*)** o **Publicar/Suscribir (*Topic*)**; **JNDI** localiza recursos (`java:comp/env/jdbc/MiDB`); **Jakarta REST (JAX-RS)** crea APIs REST (`@Path`, `@GET`, `@POST`, `@Produces`, `@Consumes`)."
    ],
    codeExample: {
      file: "UsuarioResource.java",
      code: `import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;

@Path("/usuarios")
@Produces(MediaType.APPLICATION_JSON)
public class UsuarioResource {
    @Inject
    private UsuarioService service; // Inyectado por el contenedor CDI

    @GET
    @Path("/{id}")
    public Usuario obtener(@PathParam("id") Long id) {
        return service.buscar(id);
    }
}`
    },
    examTraps: [
      "**Seguridad de hilos en Servlets:** como el contenedor crea **una sola instancia** del Servlet compartida por todos los usuarios simultáneos, guardar datos de un usuario en un atributo de instancia del Servlet provoca **condiciones de carrera**.",
      "**Estructura interna de paquetes:** un `.jar` lleva `META-INF/MANIFEST.MF`; un `.war` lleva **`WEB-INF/web.xml`**, `WEB-INF/classes` y `WEB-INF/lib`; un `.ear` lleva `META-INF/application.xml`.",
      "**JMS Queue vs Topic:** en una *Queue* (cola) cada mensaje lo consume **un único receptor**; en un *Topic* (tópico) el mensaje llega a **todos los suscriptores activos**."
    ],
    solution: `@Path("/usuarios")\npublic class UsuarioResource {\n  @Inject\n  UsuarioService service;\n\n  @GET\n  public String listar() {\n    return service.obtenerTodos();\n  }\n}`
  },
  "f4-4-arquitectura-dotnet": {
    deepDive: [
      "Microsoft lanzó `.NET Framework` (2002, exclusivo de Windows), luego creó `.NET Core` (2016, código abierto, modular y multiplataforma para Linux, macOS y Windows) y desde **`.NET 5` (2020) → `.NET 6 / 8 / 9`** unificó todo bajo el nombre **`.NET`** (las versiones pares `6`, `8`, `10` son **LTS** — *Long-Term Support*).",
      "Arquitectura interna: cualquier lenguaje `.NET` (`C#`, `F#`, `VB.NET`) compila con **Roslyn** a un **Ensamblado (*Assembly* `.dll` o `.exe`)** que contiene **CIL/MSIL** + **Metadatos** + **Manifiesto**. Al ejecutarse, el **CLR** (*Common Language Runtime*) carga el ensamblado, verifica tipos mediante el **CTS** (*Common Type System*), compila el CIL a código nativo con el **JIT** (o **Native AOT** anticipado) y gestiona el *Garbage Collector*."
    ],
    codeExample: {
      file: "arquitectura_dotnet.txt",
      code: `[ C# ]   [ F# ]   [ VB.NET ]     <-- Cumplen CLS (interoperabilidad)
   \\       |        /
    ▼       ▼       ▼   (Compilador Roslyn)
[ Ensamblado .dll / .exe: Código CIL + Metadatos + Manifiesto ]
            │
            ▼
[ CLR (Common Language Runtime): JIT + GC + CTS + Seguridad ] + [ BCL ]
            │
            ▼
[ Windows / Linux / macOS / Contenedores Docker ]`
    },
    examTraps: [
      "**No confundir CTS con CLS:** **CTS** (*Common Type System*) es el conjunto total de tipos que soporta el CLR (ej. `int` de C# e `Integer` de VB son el mismo `System.Int32`); **CLS** (*Common Language Specification*) es el **subconjunto mínimo de reglas** que debe cumplir una librería pública para ser usable desde cualquier lenguaje .NET.",
      "**Código gestionado (*Managed*) vs No gestionado (*Unmanaged*):** el código gestionado corre bajo control del CLR (GC, verificación de memoria); para invocar DLLs nativas en C/C++ desde .NET se usa **P/Invoke (`[DllImport]`)**.",
      "En `.NET Framework` clásico existía la **GAC** (*Global Assembly Cache*) para compartir ensamblados firmados con *Strong Name*; en `.NET` moderno las dependencias viajan aisladas con la app o vía NuGet."
    ],
    solution: `const dotnet = {\n  motorEjecucion: "CLR",\n  codigoIntermedio: "CIL",\n  sistemaTiposComun: "CTS"\n};`
  },
  "f4-5-elementos-web-dotnet": {
    deepDive: [
      "El ecosistema `.NET` se gestiona desde terminal con la **`.NET CLI`** (`dotnet new`, `dotnet restore`, `dotnet build`, `dotnet run`, `dotnet test`, `dotnet publish`), archivos de proyecto XML **`.csproj`** y el gestor de paquetes **NuGet**.",
      "En la capa web, **ASP.NET Core** corre por defecto sobre **Kestrel** (servidor web multiplataforma ultrarrápido, habitualmente detrás de Nginx, IIS o YARP como proxy inverso). Permite elegir entre **Controladores MVC / Web API**, **Razor Pages / Blazor** (UI interactiva en C# con WebAssembly o Server) y **Minimal APIs**. Su configuración se centraliza en `Program.cs` y **`appsettings.json`**."
    ],
    codeExample: {
      file: "Program.cs",
      code: `var builder = WebApplication.CreateBuilder(args);

// 1. Contenedor DI nativo (Singleton | Scoped | Transient):
builder.Services.AddScoped<IPedidoRepo, PedidoRepo>();
builder.Services.AddControllers();

var app = builder.Build();

// 2. Pipeline de Middleware (¡EL ORDEN IMPORTA!):
app.UseHttpsRedirection();
app.UseAuthentication(); // Primero quién eres
app.UseAuthorization();  // Después qué permisos tienes

app.MapGet("/salud", () => Results.Ok(new { estado = "OK" }));
app.MapControllers();
app.Run();`
    },
    examTraps: [
      "**Pregunta trampa sobre el orden del Middleware:** en `Program.cs`, **`app.UseAuthentication()` DEBE ir siempre ANTES que `app.UseAuthorization()`**; si los inviertes, rechazará las peticiones porque aún no habrá leído la identidad del usuario.",
      "**Los 3 ciclos de vida DI en .NET:** `AddTransient` (nueva cada vez que se inyecta), `AddScoped` (una misma instancia durante toda una petición HTTP), `AddSingleton` (una única instancia para toda la ejecución de la app).",
      "**Blazor** permite ejecutar C# en el navegador gracias a **WebAssembly (Wasm)** sin depender de JavaScript."
    ],
    solution: `var builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddScoped<IMiServicio, MiServicio>();\nvar app = builder.Build();\n\napp.MapGet("/salud", () => "OK");\napp.Run();`
  },
  "f4-6-persistencia-java-jpa": {
    deepDive: [
      "Con **JDBC** (`java.sql.*`) trabajas cerca del metal: abres `Connection` (en producción desde un pool **`DataSource`** vía JNDI o HikariCP), preparas el SQL con `PreparedStatement` usando `?` para los parámetros, ejecutas `executeQuery()` (para `SELECT`, devuelve `ResultSet`) o `executeUpdate()` (para `INSERT/UPDATE/DELETE`, devuelve filas afectadas).",
      "Con **Jakarta Persistence (JPA)** trabajas con objetos: mapeas clases con `@Entity`, `@Table`, `@Id`, `@GeneratedValue`, `@Column` y relaciones (`@OneToMany`, `@ManyToOne`, `@ManyToMany`). El **`EntityManager`** gestiona el **Contexto de Persistencia** (ciclo de vida: *New/Transient* → *Managed* → *Detached* → *Removed*) y ejecuta consultas orientadas a objetos con **JPQL** o **Criteria API**."
    ],
    codeExample: {
      file: "AlumnoEntity.java",
      code: `import jakarta.persistence.*;

@Entity
@Table(name = "alumnos")
public class Alumno {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombre;
}
// Consulta JPQL (usa el nombre de la CLASE 'Alumno', no el de la tabla):
// em.createQuery("SELECT a FROM Alumno a WHERE a.nombre = :nom", Alumno.class)`
    },
    examTraps: [
      "**Diferencia SQL vs JPQL:** en SQL consultas tablas y columnas (`SELECT * FROM alumnos`); en **JPQL** consultas **clases entidad y sus atributos Java** (`SELECT a FROM Alumno a WHERE a.id = :id`).",
      "**Carga perezosa (*Lazy*) vs ansiosa (*Eager*) en JPA:** por defecto, las relaciones acabadas en `Many` (`@OneToMany`, `@ManyToMany`) son **`LAZY`**, y las acabadas en `One` (`@ManyToOne`, `@OneToOne`) son **`EAGER`**.",
      "Métodos clave de `EntityManager`: `persist()` (inserta nuevo), `find()` (busca por PK), `merge()` (sincroniza entidad *detached*), `remove()` (borra)."
    ],
    solution: `import jakarta.persistence.*;\n\n@Entity\npublic class Alumno {\n  @Id\n  private Long id;\n  private String nombre;\n}`
  },
  "f4-7-persistencia-dotnet-ef": {
    deepDive: [
      "**ADO.NET** divide sus clases en dos mundos: **Proveedores conectados** (`SqlConnection`, `SqlCommand`, `SqlDataReader`, `SqlTransaction`) pensados para máximo rendimiento leyendo secuencias rápidas, y el **modelo desconectado** (`DataSet` y `DataTable` rellenados mediante `DataAdapter.Fill()`), que mantiene una copia relacional en memoria sin retener la conexión de base de datos.",
      "**Entity Framework Core (EF Core)** es el ORM moderno sobre ADO.NET. Defines tu `DbContext` con `DbSet<Entidad>`, configuras mapeos mediante **Data Annotations** (`[Key]`, `[Required]`, `[MaxLength]`) o **Fluent API** (`OnModelCreating`), versionas el esquema con **Migraciones** (`dotnet ef migrations add`) y consultas con **LINQ**."
    ],
    codeExample: {
      file: "TiendaContext.cs",
      code: `public class TiendaContext : DbContext {
    public DbSet<Producto> Productos { get; set; }
}

// Consulta LINQ asíncrona optimizada (AsNoTracking para solo lectura):
var oferta = await ctx.Productos
    .AsNoTracking()
    .Where(p => p.Activo && p.Precio < 50)
    .OrderBy(p => p.Nombre)
    .ToListAsync();`
    },
    examTraps: [
      "**Métodos de `SqlCommand` en ADO.NET (muy preguntados):** `ExecuteReader()` (devuelve varias filas en `DataReader`), **`ExecuteNonQuery()`** (`INSERT/UPDATE/DELETE`, devuelve el `int` de filas afectadas) y **`ExecuteScalar()`** (devuelve un único valor: fila 1, columna 1, ideal para `SELECT COUNT(*)`).",
      "En EF Core, **`.AsNoTracking()`** desactiva el seguimiento de cambios (*Change Tracker*) en consultas de solo lectura, mejorando mucho la memoria y velocidad.",
      "Para cargar relaciones explícitamente (*Eager Loading*) en EF Core se usa **`.Include(p => p.Categoria)`**."
    ],
    solution: `public class TiendaContext : DbContext {\n  public DbSet<Producto> Productos { get; set; }\n}\n\nvar caros = ctx.Productos.Where(p => p.Precio > 50).ToList();`
  },
  "f4-8-seguridad-jakarta": {
    deepDive: [
      "Toda arquitectura de seguridad empresarial cubre 4 principios: **Autenticación** (¿quién eres?), **Autorización** (¿qué puedes hacer?), **Confidencialidad/Integridad en tránsito** (TLS/HTTPS) y **Auditoría/Trazabilidad**.",
      "En Jakarta EE, **JAAS** introdujo el modelo `Subject` (usuario autenticado), `Principal` (identidades/roles asociados) y `LoginModule`. Hoy **Jakarta Security** simplifica esto con `@BasicAuthenticationMechanismDefinition`, `@FormAuthenticationMechanismDefinition` o `@OpenIdAuthenticationMechanismDefinition` + **`IdentityStore`** (validación contra BBDD o LDAP), combinados con anotaciones declarativas `@RolesAllowed`, `@PermitAll`, `@DenyAll` y `@RunAs`."
    ],
    codeExample: {
      file: "ExpedienteService.java",
      code: `import jakarta.annotation.security.*;
import jakarta.ejb.Stateless;
import jakarta.security.enterprise.SecurityContext;
import jakarta.inject.Inject;

@Stateless
public class ExpedienteService {
    @Inject SecurityContext ctx;

    @PermitAll
    public String infoPublica() { return "Sede Electrónica"; }

    @RolesAllowed({"FUNCIONARIO", "ADMIN"})
    public void aprobarExpediente(Long id) {
        String usuario = ctx.getCallerPrincipal().getName();
    }
}`
    },
    examTraps: [
      "**Estructura de un token JWT (`header.payload.signature`):** consta de **3 partes codificadas en Base64URL** separadas por puntos. ¡OJO DE EXAMEN!: un JWT firmado (JWS) garantiza **integridad y autenticidad**, pero su *payload* **NO va cifrado** (cualquiera puede decodificar el Base64 y leerlo, por lo que nunca debes meter contraseñas dentro).",
      "**OAuth 2.0 vs OpenID Connect (OIDC):** **OAuth 2.0** es un marco de **autorización** delegada (*Access Token*); **OIDC** es la capa de **autenticación/identidad** construida encima de OAuth 2.0 (*ID Token*).",
      "Si una petición **no está autenticada** el servidor devuelve **HTTP `401 Unauthorized`**; si está autenticada pero **no tiene rol/permisos**, devuelve **HTTP `403 Forbidden`**."
    ],
    solution: `import jakarta.annotation.security.RolesAllowed;\n\npublic class AdminBean {\n  @RolesAllowed("ADMIN")\n  public void borrarTodo() {\n    // acción crítica\n  }\n}`
  },
  "f4-9-seguridad-dotnet-ataques": {
    deepDive: [
      "En `.NET`, **ASP.NET Core Identity** gestiona cuentas, bloqueo ante fuerza bruta, 2FA y contraseñas hasheadas con sal. Su modelo moderno es **Claims-based** (`ClaimsPrincipal` / `ClaimsIdentity`): cada usuario porta declaraciones verificadas (`Claim`, ej. `dni=12345678A`, `departamento=Informatica`), sobre las cuales defines **Policies** (`RequireClaim`, `RequireRole`) aplicadas con **`[Authorize(Policy = \"...\")]`**.",
      "Además, debes dominar las contramedidas exactas del **OWASP Top 10** que caen en todos los exámenes de oposición: **SQL Injection**, **XSS** (*Reflected, Stored y DOM-based*) y **CSRF**."
    ],
    codeExample: {
      file: "ControladorSeguro.cs",
      code: `[Authorize(Roles = "Gestor")]
public class UsuariosController : Controller {

    [HttpPost]
    [ValidateAntiForgeryToken] // Protege frente a CSRF en formularios
    public IActionResult Buscar(string filtro, SqlConnection conn) {
        // Parámetro @filtro -> Inmune a SQL Injection (ej. ' OR '1'='1)
        using var cmd = new SqlCommand(
            "SELECT Id, Email FROM Users WHERE Name = @filtro", conn);
        cmd.Parameters.Add("@filtro", System.Data.SqlDbType.NVarChar, 100).Value = filtro;
        return View(); // Razor escapa HTML automáticamente contra XSS
    }
}`
    },
    examTraps: [
      "**Flags de seguridad en Cookies de sesión (pregunta estrella):** **`HttpOnly`** impide que `document.cookie` en JavaScript lea la cookie (mitiga robo de sesión por **XSS**); **`Secure`** obliga a enviarla solo por **HTTPS**; **`SameSite=Strict/Lax`** mitiga **CSRF**.",
      "**Almacenamiento de contraseñas:** NUNCA cifrado reversible ni MD5/SHA-1 simples; se usan funciones hash adaptativas lentas con **Salt** único: **Argon2id**, **bcrypt** o **PBKDF2**.",
      "En `.NET`, la **Data Protection API (`IDataProtectionProvider`)** gestiona automáticamente la rotación de claves para proteger cookies y tokens."
    ],
    solution: `[Authorize]\npublic IActionResult Buscar(string nombre) {\n  var cmd = new SqlCommand("SELECT * FROM Users WHERE Name = @nombre", conn);\n  cmd.Parameters.AddWithValue("@nombre", nombre);\n  return Ok();\n}`
  },
  "f4-10-comparativa-jakarta-dotnet": {
    deepDive: [
      "En los exámenes tipo test del Estado y Comunidades Autónomas, una táctica habitual del tribunal es mezclar siglas de Jakarta EE dentro de una pregunta de `.NET` (o viceversa) para hacerte dudar.",
      "Estudia ambas plataformas como **espejos arquitectónicos**: ambas compilan a un lenguaje intermedio ejecutado por una máquina virtual con JIT y Garbage Collector, ambas tienen inyección de dependencias integrada, una capa de acceso a datos de bajo nivel y un ORM oficial basado en entidades."
    ],
    codeExample: {
      file: "espejo_arquitectonico.txt",
      code: `CONCEPTO                 │ JAKARTA EE / JAVA          │ PLATAFORMA .NET
─────────────────────────┼────────────────────────────┼────────────────────────────
Runtime / Máquina Virtual│ JVM                        │ CLR (CoreCLR)
Código Intermedio        │ Bytecode (.class)          │ CIL / MSIL
Empaquetado              │ .jar / .war / .ear         │ Ensamblado (.dll / .exe)
Gestor de Paquetes       │ Maven (pom.xml) / Gradle   │ NuGet (.csproj)
Web y Vistas             │ Servlets, JSP, JSF         │ ASP.NET Core MVC, Razor, Blazor
APIs REST                │ Jakarta REST (JAX-RS)      │ ASP.NET Core Web API / Minimal API
Inyección Dependencias   │ Jakarta CDI (@Inject)      │ Microsoft.Extensions.DependencyInjection
Datos Bajo Nivel         │ JDBC (PreparedStatement)   │ ADO.NET (SqlCommand / DataReader)
ORM Estándar             │ JPA (Hibernate/EclipseLink)│ Entity Framework Core (DbContext)
Consultas Tipadas        │ JPQL / Criteria / Streams  │ LINQ
Seguridad                │ Jakarta Security / JAAS    │ ASP.NET Core Identity`
    },
    examTraps: [
      "**Cruce trampa habitual 1:** *\"EntityManager pertenece a Entity Framework Core\"* → **FALSO** (`EntityManager` es de **JPA**; en EF Core es **`DbContext`**).",
      "**Cruce trampa habitual 2:** *\"NuGet es el directorio de recursos equivalente a JNDI\"* → **FALSO** (`NuGet` es gestor de paquetes como **Maven**).",
      "**Cruce trampa habitual 3:** *\"JDBC es el ORM de Java\"* → **FALSO** (`JDBC` es SQL de bajo nivel equivalente a **ADO.NET**; el ORM es **JPA/Hibernate**)."
    ],
    solution: `const equivalencias = {\n  JVM: "CLR",\n  Maven: "NuGet",\n  JDBC: "ADO.NET",\n  JPA: "EF Core"\n};`
  },
  "f4-11-filtros-validacion-json": {
    deepDive: [
      "Piensa en una tubería antes de tu lógica: tanto los **Servlet Filters** (`jakarta.servlet.Filter`) como los **Middlewares** de ASP.NET Core permiten registrar peticiones (logging), medir tiempos, comprimir respuestas o añadir cabeceras CORS sin repetir código en cada pantalla.",
      "Para transformar objetos a texto JSON en APIs REST: en **Jakarta EE** el estándar de anotaciones de alto nivel es **Jakarta JSON Binding (`JSON-B`, ej. `@JsonbProperty`)** y el de bajo nivel (árbol/streaming) es **JSON-P**; en **.NET** el motor oficial ultrarrápido es **`System.Text.Json`** (`JsonSerializer.Serialize`)."
    ],
    codeExample: {
      file: "ValidacionComparada.java",
      code: `// JAKARTA BEAN VALIDATION:         |  .NET DATA ANNOTATIONS:
// public class UsuarioDTO {        |  public class UsuarioDTO {
//   @NotNull                       |    [Required]
//   @Size(min = 3, max = 50)       |    [StringLength(50, MinimumLength = 3)]
//   public String nombre;          |    public string Nombre { get; set; }
//   @Email                         |    [EmailAddress]
//   public String correo;          |    public string Correo { get; set; }
// }                                |  }`
    },
    examTraps: [
      "En un `Filter` de Jakarta EE, si olvidas llamar a **`chain.doFilter(request, response)`**, la petición **se detiene ahí** y nunca llega al Servlet.",
      "Diferencia **JSON-B vs JSON-P** en Jakarta EE: **JSON-B** (*Binding*) convierte automáticamente objetos Java ↔ JSON; **JSON-P** (*Processing*) construye o lee nodos JSON manualmente (equivalente a **JAXB** vs **JAXP** en XML).",
      "En ASP.NET Core, los controladores marcados con **`[ApiController]`** validan automáticamente las *Data Annotations* y devuelven **HTTP `400 Bad Request`** si algún campo falla."
    ],
    solution: `import jakarta.validation.constraints.*;\n\npublic class RegistroDTO {\n  @NotNull\n  @Email\n  public String email;\n}`
  },
  "f4-12-soap-rest-grpc": {
    deepDive: [
      "En la Administración Pública conviven sistemas modernos con sistemas históricos, por eso **SOAP vs REST** cae casi todos los años. **SOAP** es un **protocolo** rígido: todo mensaje es un XML con `<Envelope>`, `<Header>` opcional y `<Body>` obligatorio, y el servicio publica un archivo XML llamado **WSDL** que describe qué métodos ofrece y cómo llamarlos.",
      "**REST** no es un protocolo sino un **estilo arquitectónico** que aprovecha el propio HTTP: `GET` (leer), `POST` (crear), `PUT`/`PATCH` (actualizar), `DELETE` (borrar), devolviendo códigos de estado (`200`, `201`, `400`, `404`, `500`) y datos ligeros en **JSON** (descritos habitualmente con **OpenAPI / Swagger**)."
    ],
    codeExample: {
      file: "SoapVsRest.java",
      code: `// 1. Servicio SOAP en Jakarta EE (JAX-WS):
@jakarta.jws.WebService
public class PadronSoap {
    @jakarta.jws.WebMethod
    public String consultarHabitante(String dni) { return "Activo"; }
}

// 2. Servicio REST en Jakarta EE (JAX-RS):
@jakarta.ws.rs.Path("/padron")
public class PadronRest {
    @jakarta.ws.rs.GET
    public String consultar() { return "{\\"estado\\":\\"Activo\\"}"; }
}`
    },
    examTraps: [
      "**Siglas de Servicios Web XML que debes reconocer al vuelo:** **SOAP** (protocolo de mensajes XML), **WSDL** (lenguaje XML que describe el contrato del servicio), **UDDI** (directorio para publicar/descubrir servicios), **XSD** (esquema de tipos XML).",
      "**Idempotencia en HTTP/REST (pregunta estrella):** `GET`, `PUT` y `DELETE` son **idempotentes** (repetir la misma petición N veces deja el servidor en el mismo estado que hacerla 1 vez); **`POST` NO es idempotente** (repetirlo crea varios registros).",
      "**WS-Security** añade firma digital y cifrado dentro de la cabecera `<Header>` de los mensajes SOAP."
    ],
    solution: `const servicios = {\n  xmlSoapContratoWsdl: "JAX-WS",\n  jsonVerbosHttp: "JAX-RS",\n  binarioProtobufHttp2: "gRPC"\n};`
  },
  "f4-13-transacciones-acid": {
    deepDive: [
      "Memoriza esta escalera de problemas de concurrencia cuando dos usuarios tocan la misma fila a la vez: **1) Lectura Sucia (*Dirty Read*)**: lees un dato que otro modificó pero que finalmente canceló con *Rollback* (leíste un dato falso que nunca existió). **2) Lectura No Repetible (*Non-Repeatable Read*)**: lees la misma fila dos veces en tu transacción y entre medias otro hizo *Update + Commit*, dándote dos valores distintos. **3) Lectura Fantasma (*Phantom Read*)**: repites un `SELECT WHERE...` y aparecen filas nuevas porque otro hizo *Insert + Commit*.",
      "Cada nivel de aislamiento sube un peldaño de seguridad a cambio de restar velocidad/concurrencia: `Read Uncommitted` (no evita nada) → `Read Committed` (evita Dirty Read) → `Repeatable Read` (evita Dirty y Non-Repeatable) → `Serializable` (evita los 3)."
    ],
    codeExample: {
      file: "tabla_aislamiento.txt",
      code: `NIVEL DE AISLAMIENTO │ Dirty Read │ Non-Repeatable │ Phantom Read
─────────────────────┼────────────┼────────────────┼─────────────
1. Read Uncommitted  │   Posible  │    Posible     │   Posible
2. Read Committed    │  EVITADO ✓ │    Posible     │   Posible
3. Repeatable Read   │  EVITADO ✓ │   EVITADO ✓    │   Posible
4. Serializable      │  EVITADO ✓ │   EVITADO ✓    │  EVITADO ✓`
    },
    examTraps: [
      "En `@Transactional` de Jakarta EE (y Spring), por defecto una **Unchecked Exception (`RuntimeException`)** dispara **Rollback automático**, mientras que una *Checked Exception* no hace rollback salvo que indiques `rollbackOn = Exception.class`.",
      "En transacciones distribuidas entre varios gestores (ej. Oracle + cola JMS), **JTA** utiliza recursos **XA** y el protocolo de confirmación en dos fases (**2PC — *Two-Phase Commit***).",
      "Bloqueo **Pesimista** (`SELECT ... FOR UPDATE`, bloquea la fila antes de editar) vs **Optimista** (`@Version` en JPA / `[Timestamp]` en EF Core, comprueba al guardar si alguien cambió la versión)."
    ],
    solution: `import jakarta.transaction.Transactional;\n\npublic class BancoService {\n  @Transactional\n  public void transferir(Long origen, Long destino, double importe) {\n    // restar de origen y sumar a destino\n  }\n}`
  },
  "f4-14-memoria-boxing-gc": {
    deepDive: [
      "Para que nunca más te líes entre **Stack** y **Heap**: en el **Stack** van las cajas pequeñas de tamaño fijo y vida corta (variables locales `int`, `double`, `bool`, los `struct` de C# y las direcciones que apuntan al Heap). En el **Heap** viven los objetos grandes creados con `new` (`class`, `String`, arrays).",
      "Tanto el **CLR (.NET)** como la **JVM (Java)** dividen el Heap en **edades** porque el 90 % de los objetos mueren enseguida (ej. los datos de una petición web que dura 20 milisegundos). Limpiar solo la **Generación 0** (*Eden* en Java) lleva microsegundos en lugar de escanear gigabytes enteros de RAM."
    ],
    codeExample: {
      file: "MemoriaBoxing.cs",
      code: `int edad = 30;         // Stack directo (rápido, tipo Valor)
object caja = edad;    // BOXING: crea objeto en el Heap y copia el 30
int copia = (int)caja; // UNBOXING: extrae el 30 del Heap de vuelta al Stack

// En .NET: liberar recursos NO gestionados (archivos, sockets, conexiones SQL)
// usa la interfaz IDisposable + sentencia 'using' (no esperes al GC):
using var conexion = new SqlConnection(cadena);`
    },
    examTraps: [
      "**Estructura de generaciones:** en **.NET (CLR)** existen **3 generaciones (`Gen 0`, `Gen 1`, `Gen 2`)** más el **LOH** (*Large Object Heap* para objetos ≥ 85.000 bytes). En **Java (JVM)** se divide en **Young Generation** (*Eden* + *Survivor S0/S1*), **Old/Tenured Generation** y **Metaspace** (metadatos de clases, que sustituyó al antiguo *PermGen* en Java 8).",
      "**Diferencia crucial entre C++ y C# en `struct`:** en C++ un `struct` es casi idéntico a una `class`; en **C# un `struct` es un Tipo por Valor** (vive en el Stack, no admite herencia de clases y no puede valer `null` salvo `Nullable<T>` / `int?`).",
      "El recolector de basura (**GC**) solo libera **memoria RAM**; **NO cierra ficheros ni conexiones SQL** al instante: para eso existen `IDisposable` (`using` en C#) y `AutoCloseable` (`try-with-resources` en Java)."
    ],
    solution: `const memoriaNet = {\n  structLocal: "stack",\n  claseConNew: "heap",\n  generacionInicialGC: "0"\n};`
  }
};

window.CHEATSHEETS = {
  languages: [
    { feature: "Modelo de ejecución", c: "Compilado directo a nativo", cpp: "Compilado directo a nativo", java: "Bytecode (.class) → JVM (JIT)", csharp: "CIL/MSIL (.dll) → CLR (JIT / AOT)" },
    { feature: "Gestión de memoria Heap", c: "Manual: malloc / calloc / free", cpp: "Manual (new/delete) + RAII / Smart Pointers", java: "Automática (Garbage Collector)", csharp: "Automática (Garbage Collector)" },
    { feature: "Punteros / Referencias", c: "Punteros explícitos (* y &)", cpp: "Punteros (*) y Referencias (&)", java: "Sin punteros aritméticos; referencias seguras", csharp: "Referencias seguras (punteros solo en bloque unsafe)" },
    { feature: "Herencia de clases", c: "No tiene POO nativa (solo struct)", cpp: "Herencia múltiple de clases permitida", java: "Simple (extends) + múltiples interfaces (implements)", csharp: "Simple (:) + múltiples interfaces (:)" },
    { feature: "Polimorfismo (Override)", c: "No aplica (punteros a función)", cpp: "Requiere virtual en padre", java: "Virtual por defecto (salvo final/static/private)", csharp: "Cerrado por defecto: exige virtual + override" },
    { feature: "Bloquear herencia", c: "—", cpp: "final (C++11+)", java: "final class / final método", csharp: "sealed class / sealed override" },
    { feature: "Excepciones Checked", c: "No tiene try-catch (códigos retorno/errno)", cpp: "Solo Unchecked (try / catch)", java: "Sí: Checked (throws obligatorio) + Unchecked", csharp: "Solo Unchecked (no existe throws)" }
  ],
  platforms: [
    { area: "Máquina Virtual / Runtime", jakarta: "JVM (Java Virtual Machine)", dotnet: "CLR (Common Language Runtime)" },
    { area: "Código Intermedio", jakarta: "Bytecode (.class)", dotnet: "CIL / MSIL (dentro de .dll / .exe)" },
    { area: "Biblioteca Base", jakarta: "Java SE API (java.lang, java.util...)", dotnet: "BCL (Base Class Library)" },
    { area: "Empaquetado y Despliegue", jakarta: ".jar (librería/EJB), .war (web), .ear (empresa)", dotnet: "Assembly (.dll / .exe) con Metadatos + Manifiesto" },
    { area: " Construcción y Paquetes", jakarta: "Maven (pom.xml) / Gradle", dotnet: "dotnet CLI (.csproj) + NuGet (.nupkg)" },
    { area: "Servidores / Contenedores", jakarta: "Tomcat/Jetty (Web) · WildFly/Payara/GlassFish (Full)", dotnet: "Kestrel (+ IIS / Nginx / YARP reverse proxy)" },
    { area: "Capa Web / UI Servidor", jakarta: "Servlets, JSP, Jakarta Faces (JSF)", dotnet: "ASP.NET Core MVC, Razor Pages, Blazor" },
    { area: "APIs REST", jakarta: "Jakarta REST / JAX-RS (@Path, @GET)", dotnet: "ASP.NET Core Web API / Minimal APIs (MapGet)" },
    { area: "Inyección de Dependencias", jakarta: "Jakarta CDI (@Inject, @RequestScoped...)", dotnet: "DI Nativa (AddTransient, AddScoped, AddSingleton)" },
    { area: "Acceso a Datos Bajo Nivel", jakarta: "JDBC (Connection, PreparedStatement, ResultSet)", dotnet: "ADO.NET (SqlConnection, DataReader, DataSet)" },
    { area: "ORM (Mapeo Objeto-Relacional)", jakarta: "Jakarta Persistence / JPA (Hibernate, EntityManager, JPQL)", dotnet: "Entity Framework Core (DbContext, DbSet<T>, LINQ)" },
    { area: "Seguridad y Control de Acceso", jakarta: "Jakarta Security / JAAS (@RolesAllowed, IdentityStore)", dotnet: "ASP.NET Core Identity ([Authorize], Claims, Policies)" }
  ],
  glossary: [
    { term: "JVM", cat: "Java", def: "Java Virtual Machine: ejecuta Bytecode (.class), gestiona memoria con GC y aísla del sistema operativo." },
    { term: "JRE vs JDK", cat: "Java", def: "JRE = JVM + librerías para ejecutar. JDK = JRE + compilador (javac) y herramientas de desarrollo." },
    { term: "Jakarta EE", cat: "Jakarta EE", def: "Evolución de Java EE bajo Eclipse Foundation; desde la v9 renombra los paquetes javax.* a jakarta.*." },
    { term: "Servlet", cat: "Jakarta EE", def: "Componente Java web que atiende peticiones HTTP; ciclo de vida: init() -> service() (doGet/doPost) -> destroy()." },
    { term: "EJB", cat: "Jakarta EE", def: "Enterprise JavaBeans: componentes de negocio transaccionales (Stateless, Stateful, Singleton y MDB asíncrono)." },
    { term: "CDI", cat: "Jakarta EE", def: "Contexts and Dependency Injection: estándar de inyección de dependencias (@Inject) y gestión de ciclo de vida." },
    { term: "JNDI", cat: "Jakarta EE", def: "Java Naming and Directory Interface: directorio para localizar DataSources, colas JMS o EJBs por nombre lógico." },
    { term: "JMS", cat: "Jakarta EE", def: "Jakarta Messaging: mensajería asíncrona mediante colas (Queue, 1 a 1) o tópicos (Topic, pub/sub)." },
    { term: "JAX-RS", cat: "Jakarta EE", def: "Jakarta RESTful Web Services: especificación de anotaciones (@Path, @GET, @POST) para crear APIs REST." },
    { term: "JDBC", cat: "Persistencia", def: "API Java de bajo nivel para ejecutar SQL mediante Connection, PreparedStatement y ResultSet." },
    { term: "JPA / JPQL", cat: "Persistencia", def: "Especificación ORM de Jakarta (implementada por Hibernate). Usa @Entity, EntityManager, persistence.xml y consultas JPQL." },
    { term: "JAAS", cat: "Seguridad", def: "Java Authentication and Authorization Service: autenticación enchufable con Subject, Principal y LoginModule." },
    { term: "CLR", cat: ".NET", def: "Common Language Runtime: motor de ejecución de .NET (compilación JIT, Garbage Collector, seguridad y manejo de excepciones)." },
    { term: "CIL / MSIL", cat: ".NET", def: "Common Intermediate Language: código intermedio dentro de los ensamblados .NET (.dll/.exe) compilado luego por el JIT." },
    { term: "CTS y CLS", cat: ".NET", def: "CTS unifica todos los tipos de datos del CLR; CLS fija las reglas mínimas para interoperabilidad entre lenguajes .NET." },
    { term: "BCL", cat: ".NET", def: "Base Class Library: librería estándar fundamental de .NET (System.*, colecciones, E/S, red, criptografía)." },
    { term: "Assembly", cat: ".NET", def: "Unidad de despliegue en .NET (.dll o .exe) que agrupa CIL, metadatos de tipos y un Manifiesto autodescriptivo." },
    { term: "NuGet", cat: ".NET", def: "Gestor oficial de paquetes (.nupkg) para proyectos .NET (equivalente a Maven/Gradle en Java)." },
    { term: "Kestrel", cat: ".NET", def: "Servidor web multiplataforma de alto rendimiento integrado por defecto en ASP.NET Core." },
    { term: "Middleware", cat: ".NET", def: "Piezas encadenadas en el pipeline HTTP de ASP.NET Core que procesan cada petición y respuesta en orden." },
    { term: "ADO.NET", cat: "Persistencia", def: "Acceso a datos base en .NET: modo conectado rápido (DataReader) y modo desconectado en memoria (DataSet/DataAdapter)." },
    { term: "EF Core & LINQ", cat: "Persistencia", def: "Entity Framework Core: ORM oficial de .NET basado en DbContext, DbSet<T>, migraciones y consultas tipadas LINQ." },
    { term: "JWT", cat: "Seguridad", def: "JSON Web Token (header.payload.signature en Base64URL): token firmado sin estado para autenticación en APIs REST." },
    { term: "SQLi / XSS / CSRF", cat: "Seguridad", def: "SQLi se frena con consultas parametrizadas; XSS escapando salida + CSP + HttpOnly; CSRF con tokens Anti-Forgery + SameSite." },
    { term: "RAII", cat: "C/C++", def: "Resource Acquisition Is Initialization: técnica C++ donde el constructor adquiere el recurso y el destructor (~Clase) lo libera." }
  ]
};

window.LANGUAGE_UNBLOCKER = {
  siblings: [
    {
      lang: "C",
      year: "1972",
      role: "El Abuelo Mecánico (Todo manual)",
      color: "amber",
      who: "Imagina un coche clásico sin electrónica: corre muchísimo, pero tú cambias de marcha, vigilas el aceite (memoria con malloc/free) y si te sales de la curva nadie frena por ti.",
      where: "Sistemas operativos (Linux, Windows), drivers, microcontroladores.",
      keyRule: "NO tiene clases ni objetos (POO). Usa funciones sueltas, `printf`, `struct` y punteros (`*` y `&`)."
    },
    {
      lang: "C++",
      year: "1985",
      role: "El Hermano Mayor Ingeniero (C + Objetos)",
      color: "cyan",
      who: "Es literalmente el coche C al que le pusieron turbo: conserva toda la velocidad y control manual (`new/delete`), pero añade Clases (`class`), referencias (`&`), `std::cout` y textos cómodos (`std::string`).",
      where: "Motores de videojuegos, navegadores (Chrome), programas de altísimo rendimiento.",
      keyRule: "Cuando veas `std::cout <<`, `#include <iostream>` o un destructor `~Clase()`, estás 100% ante C++."
    },
    {
      lang: "Java",
      year: "1995",
      role: "El Primo Corporativo Automático (Jakarta EE)",
      color: "violet",
      who: "Dijo: 'Basta de accidentes con punteros y fugas de memoria'. Quitó los punteros peligrosos, puso un camión de limpieza automático (Garbage Collector) y una máquina virtual (JVM) para funcionar en cualquier ordenador.",
      where: "Sedes electrónicas, banca, grandes servidores empresariales (**Jakarta EE**) y Android.",
      keyRule: "Todo va dentro de una `class`. Usa `extends`, `@Anotaciones` con arroba, paquetes `jakarta.*` y `System.out.println`."
    },
    {
      lang: "C#",
      year: "2000",
      role: "El Gemelo Moderno de Microsoft (.NET)",
      color: "emerald",
      who: "Microsoft vio el éxito de Java y creó a su hermano gemelo aún más elegante para la plataforma **.NET**. Se parece un 85% a Java: también tiene máquina virtual (CLR) y limpieza automática (GC).",
      where: "Aplicaciones web y APIs empresariales (**ASP.NET Core**), escritorio Windows y videojuegos (Unity).",
      keyRule: "Casi igual que Java pero con iniciales en Mayúscula (`Console.WriteLine`, `String`/`string` con propiedades `{ get; set; }`), `:` para heredar y `[Atributos]` entre corchetes."
    }
  ],
  symbols: [
    { sym: ";", name: "El punto final", plain: "Igual que terminas una frase en español con un punto '.', en C, C++, Java y C# casi cada orden termina con ';'." },
    { sym: "{ }", name: "Las paredes de una habitación", plain: "Todo lo que está entre `{` y `}` pertenece al mismo bloque (una función, un `if` o una clase)." },
    { sym: "=  vs  ==", name: "Meter en caja vs Preguntar", plain: "Un solo `=` GUARDA (`edad = 20`). Dos `==` PREGUNTAN si son iguales (`edad == 20` -> sí o no)." },
    { sym: "( )", name: "El buzón de ingredientes", plain: "Si van tras un nombre (`sumar(2, 3)`), indican que es una ACCIÓN (función/método) y le pasas datos dentro." },
    { sym: "[ ]", name: "El número de taquilla (o etiqueta C#)", plain: "En `notas[0]` eligen el buzón 0 de una fila. En C# encima de un método (`[Authorize]`) son una etiqueta de configuración." },
    { sym: "<T>", name: "Envase para un tipo concreto", plain: "`List<String>` se lee en español: 'Una lista donde SOLO caben textos String'." },
    { sym: "@Algo", name: "Post-it mágico en Java", plain: "En Java/Jakarta EE, `@Entity`, `@GET` o `@Inject` son etiquetas que le piden al servidor que haga el trabajo sucio por ti." },
    { sym: "& y *", name: "Dirección vs Casa (solo C/C++)", plain: "`&x` pregunta '¿en qué calle vive x?'. `*p` dice 've a esa calle, abre la puerta y toca el valor'." },
    { sym: "-> y =>", name: "Flechas rápidas", plain: "En C `p->edad` entra a un struct desde un puntero. En Java (`x -> x*2`) y C# (`x => x*2`) crean mini-funciones rápidas (lambdas)." }
  ],
  rosetta: [
    {
      id: "hola",
      label: "1. Escribir en pantalla",
      takeaway: "¡No te asustes por el envoltorio! Solo cambia el nombre del 'altavoz' que imprime: `printf`, `std::cout`, `System.out.println` o `Console.WriteLine`.",
      c: `#include <stdio.h>\nint main() {\n  printf("Hola mundo\\n");\n  return 0;\n}`,
      cpp: `#include <iostream>\nint main() {\n  std::cout << "Hola mundo\\n";\n  return 0;\n}`,
      java: `class App {\n  public static void main(String[] a) {\n    System.out.println("Hola mundo");\n  }\n}`,
      csharp: `using System;\nclass App {\n  static void Main() {\n    Console.WriteLine("Hola mundo");\n  }\n}`
    },
    {
      id: "vars",
      label: "2. Variables, decisiones (if) y bucles (for)",
      takeaway: "🎁 ¡SORPRESA! El 90 % de la lógica (`int`, `double`, `if`, `else`, `for`, `while`) se escribe **EXACTAMENTE IGUAL** en los 4 lenguajes. Aprendes uno y ya sabes leer los cuatro.",
      c: `int nota = 7;\nif (nota >= 5) {\n  for (int i = 0; i < 3; i++) {\n    // ¡Idéntico en los 4!\n  }\n}`,
      cpp: `int nota = 7;\nif (nota >= 5) {\n  for (int i = 0; i < 3; i++) {\n    // ¡Idéntico en los 4!\n  }\n}`,
      java: `int nota = 7;\nif (nota >= 5) {\n  for (int i = 0; i < 3; i++) {\n    // ¡Idéntico en los 4!\n  }\n}`,
      csharp: `int nota = 7;\nif (nota >= 5) {\n  for (int i = 0; i < 3; i++) {\n    // ¡Idéntico en los 4!\n  }\n}`
    },
    {
      id: "texto",
      label: "3. Guardar textos y constantes",
      takeaway: "C es el único incómodo para textos (`char[]` acabado en `\\0`). C++, Java y C# tienen tipo texto directo (`std::string`, `String`, `string`).",
      c: `const int MAX = 10;\nchar nombre[] = "Ana"; // + '\\0'`,
      cpp: `const int MAX = 10;\nstd::string nombre = "Ana";`,
      java: `final int MAX = 10; // 'final' en Java\nString nombre = "Ana";`,
      csharp: `const int MAX = 10;\nstring nombre = "Ana";`
    },
    {
      id: "poo",
      label: "4. Clases y Herencia",
      takeaway: "C no tiene clases. Entre Java y C# solo cambia la palabra para heredar (`extends` en Java vs `:` en C#) y sobrescribir (`@Override` vs `virtual / override`).",
      c: `// C NO tiene clases ni herencia.\n// Solo agrupa datos con struct:\nstruct Persona {\n  int edad;\n};`,
      cpp: `class Animal {\npublic:\n  virtual void hablar() {}\n};\nclass Perro : public Animal {};`,
      java: `class Animal {\n  void hablar() {}\n}\nclass Perro extends Animal {\n  @Override void hablar() {}\n}`,
      csharp: `class Animal {\n  public virtual void Hablar() {}\n}\nclass Perro : Animal {\n  public override void Hablar() {}\n}`
    },
    {
      id: "web",
      label: "5. Web Empresarial: Jakarta EE vs .NET",
      takeaway: "Mira qué parecido: donde Jakarta EE pone arrobas (`@Path`, `@GET`, `@Inject`), .NET pone corchetes (`[Route]`, `[HttpGet]`) e inyecta en el constructor.",
      c: `// C no se usa para hacer\n// portales web corporativos\n// tipo Jakarta EE / .NET.`,
      cpp: `// C++ tampoco forma parte\n// del estándar empresarial\n// Jakarta EE ni .NET.`,
      java: `@Path("/citas") // Jakarta REST\npublic class CitaApi {\n  @Inject CitaService srv;\n  @GET\n  public String ver() { return "OK"; }\n}`,
      csharp: `[Route("citas")] // ASP.NET Core\npublic class CitaController {\n  public CitaController(ICitaSrv s){}\n  [HttpGet]\n  public string Ver() => "OK";\n}`
    }
  ]
};

if (Array.isArray(window.CURRICULUM)) {
  window.CURRICULUM.forEach((lesson) => {
    const extra = window.LESSON_ENRICHMENT[lesson.id];
    if (extra) {
      if (extra.titleOverride) lesson.title = extra.titleOverride;
      lesson.deepDive = extra.deepDive;
      lesson.codeExample = extra.codeExample;
      lesson.examTraps = extra.examTraps;
      lesson.solution = extra.solution;
    }
  });
}
