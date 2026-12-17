window.LESSON_ENRICHMENT = {
  "f1-1-compilador": {
    deepDive: [
      "**1. Compilado directo (`C` y `C++`):** un traductor llamado **compilador** (`gcc`, `clang`) coge tu código y lo convierte entero en un archivo listo para ese ordenador (`.exe`). Corre rapidísimo, pero si cambias de Windows a Mac tienes que volver a traducirlo.",
      "**2. Interpretado puro:** un **intérprete** va leyendo y traduciendo línea a línea en el momento. Es cómodo para probar, pero más lento y solo te avisa de los fallos cuando llega a esa línea.",
      "**3. El truco de `Java` y `C#` (modelo híbrido):** primero traducen tu código a un idioma intermedio universal (**Bytecode** `.class` en Java; **CIL** `.dll` en .NET). Luego, una cabina traductora instalada en cada ordenador (**JVM** en Java, **CLR** en .NET) lo pasa a ceros y unos sobre la marcha con su turbo **JIT**."
    ],
    examDefinition: "Compilación nativa: código fuente → compilador → código objeto (`.o`) → enlazador (*linker*) → ejecutable nativo. Modelo híbrido: código fuente → código intermedio (*Bytecode* / *CIL*) → máquina virtual (`JVM` / `CLR`) con compilador **JIT** (*Just-In-Time*).",
    codeExample: {
      file: "viaje_del_codigo.txt",
      code: `// 1. C y C++: traducción directa al idioma de tu ordenador
hola.c     ──[ Compilador GCC ]──►  hola.exe (listo para la CPU)

// 2. Java: idioma universal (Bytecode) + traductor JVM
Hola.java  ──[ javac ]──► Hola.class (Bytecode) ──[ JVM + JIT ]──► CPU

// 3. C# (.NET): idioma universal (CIL) + traductor CLR
Program.cs ──[ Roslyn ]──► App.dll (CIL/MSIL)   ──[ CLR + JIT ]──► CPU`
    },
    examTraps: [
      "Si en el examen ves **`javac`**, recuerda: NO crea un `.exe` directo; crea **Bytecode** (`.class`). Quien lo traduce al final es la **JVM**.",
      "Si ves **JIT (*Just-In-Time*)**, acuérdate del turbo: traduce los trozos que más se repiten justo al ejecutarse y los guarda para ir más rápido.",
      "Si ves **enlazador (*linker*)**, es el que pega tus piezas traducidas (`.o` / `.obj`) con las librerías para fabricar el ejecutable final en C/C++."
    ],
    solution: `paso1 = "codigo_fuente"\npaso2 = "compilador"\npaso3 = "codigo_maquina"`
  },
  "f1-2-variables": {
    deepDive: [
      "**Declarar** es pedir una taquilla vacía (`int edad;`). **Inicializar** es meter el primer número dentro (`int edad = 25;`). Cada taquilla tiene un nombre, un tipo y un número de puerta en la RAM (una dirección como `0x7ffee4`).",
      "Para ponerle candado a una taquilla (una **constante**), C, C++ y C# usan `const`, mientras que **Java usa `final`**. Si luego intentas cambiar su valor, el compilador te frena en seco antes de arrancar."
    ],
    examDefinition: "Una variable reserva un bloque de bytes en RAM con nombre simbólico, tipo estático y dirección de memoria. En Java las constantes se declaran con `final`; en C#, `const` se evalúa en compilación y `readonly` en tiempo de ejecución (constructor).",
    codeExample: {
      file: "taquillas_constantes.java",
      code: `// En C y C++, el candado se llama 'const':
const double IVA = 0.21;

// En Java, el candado se llama 'final' (NUNCA 'const'):
final int DIAS_SEMANA = 7;

// Una variable normal SIN candado sí puede cambiar:
int edad = 28;
edad = 29; // ¡Sin problema! Cambiamos lo que hay en la taquilla`
    },
    examTraps: [
      "Si en el examen ves **`const` en Java**, ¡es trampa! En Java la palabra correcta para constantes es siempre **`final`**.",
      "Si ves **`const` vs `readonly` en C#**: `const` fija el valor antes de compilar; `readonly` deja ponerlo una vez al nacer el objeto (en el constructor).",
      "Si en **C/C++** abres una variable local sin meter nada dentro, NO vale `0`: tiene **basura** que quedó en la RAM. Java y C# te obligan a inicializarla."
    ],
    solution: `const PI = 3.14\nedad = 25`
  },
  "f1-3-tipos": {
    deepDive: [
      "En `C`, `C++`, `Java` y `C#` cada caja tiene pegatina fija (**tipado estático**): `int` para enteros, `double` para decimales, `char` para **1 sola letra** entre comillas simples (`'A'`) y `boolean` (Java) o `bool` (C++/C#) para `true`/`false`.",
      "Pasar de una caja pequeña a una grande (`int` → `double`) ocurre solo sin perder nada. Pasar de grande a pequeña (`(int) 3.9` → `3`) se llama **casting**: lo escribes tú entre paréntesis y **corta los decimales** (no redondea)."
    ],
    examDefinition: "Tipado estático con primitivos (`byte`, `short`, `int`, `long`, `float` 32b IEEE 754, `double` 64b, `char`, `boolean`/`bool`). Conversión implícita (ensanchamiento) vs explícita (*casting*, con truncamiento).",
    codeExample: {
      file: "CajasYDecimales.java",
      code: `int a = 7, b = 2;
double mal  = a / b;          // ¡Trampa! Divide dos int -> 3 -> guarda 3.0
double bien = (double) a / b; // Casting: pasa 7 a 7.0 -> 7.0 / 2 -> 3.5

char letra   = 'R';  // Comillas SIMPLES para 1 letra
String texto = "R";  // Comillas DOBLES para texto completo
boolean ok   = true; // En C# y C++ se escribe 'bool'`
    },
    examTraps: [
      "Si ves **`double x = 7 / 2;`**, acuérdate de las tijeras: primero divide dos `int` (`3`) y luego lo guarda como **`3.0`**, NO `3.5`.",
      "Si escribes **`float n = 3.14;`** en Java o C#, falla: los decimales sueltos son `double`. Debes añadir una `f` al final (`3.14f`).",
      "Tamaño de `char` en el examen: en **Java y C#** ocupa **2 bytes** (UTF-16); en **C y C++** ocupa **1 byte**."
    ],
    solution: `double nota = 7.5;\nboolean aprobado = true;\nchar letra = 'A';`
  },
  "f1-4-operadores": {
    deepDive: [
      "El truco del **`%` (módulo)** cae muchísimo: si `n % 2 == 0`, significa que al dividir entre 2 no sobra nada, así que el número es **par**. También sirve para saber si un número es múltiplo de otro (`n % 3 == 0`).",
      "Ojo con el signo igual: **un solo `=` guarda** un valor en la caja (`x = 5`), mientras que **dos `==` preguntan** si son iguales (`x == 5` → sí o no).",
      "**El atajo inteligente (cortocircuito):** en `A && B`, si `A` ya es falso, el ordenador **ni mira `B`** porque ya sabe que no se cumplirán las dos. En `A || B`, si `A` ya es verdadero, tampoco mira `B`."
    ],
    examDefinition: "Operador módulo (`%`), igualdad (`==`) vs asignación (`=`) y operadores lógicos con evaluación en cortocircuito (*short-circuit*): `&&` y `||` frente a `&` y `|` sin cortocircuito.",
    codeExample: {
      file: "RestoYAtajo.cs",
      code: `int n = 14;
bool esPar = (n % 2 == 0); // 14 entre 2 sobra 0 -> true

// Atajo inteligente (cortocircuito):
int x = 0;
if (x != 0 && (10 / x > 1)) {
    // Como (x != 0) ya es falso, NO divide 10 / 0 y el programa NO explota
}`
    },
    examTraps: [
      "Si en el examen ves **`A && B`** y `A` es `false`, acuérdate del atajo: **`B` NO se ejecuta** (si `B` tenía un `i++`, `i` NO sube).",
      "Si ves **`&` o `|` solos** (sin doblar) entre booleanos en Java/C#, NO hacen atajo: evalúan siempre los dos lados.",
      "Si ves **`if (x = 5)`** con un solo igual: en **C** cuela y cuenta como verdadero; en **Java y C#** da error al compilar."
    ],
    solution: `int resto = 17 % 5;`
  },
  "f1-5-incremento": {
    deepDive: [
      "Piensa en un marcador de puntos. En **`b = a++` (post-incremento)**, primero apuntas en `b` el número que tenía `a` (el viejo) y justo después `a` sube 1.",
      "En **`b = ++a` (pre-incremento)**, primero sube `a` 1 punto y después apuntas ese número nuevo en `b`. Además, `x += 4` es solo una forma corta de escribir `x = x + 4`."
    ],
    examDefinition: "Operadores unarios de pre-incremento (`++i`) y post-incremento (`i++`), y operadores de asignación compuesta (`+=`, `-=`, `*=`, `/=`) que evalúan la expresión completa de la derecha antes de operar.",
    codeExample: {
      file: "TrazaRapida.c",
      code: `int a = 5;
int b = a++; // 1º b recibe 5 (el viejo) | 2º a sube a 6

int m = 5;
int n = ++m; // 1º m sube a 6            | 2º n recibe 6 (el nuevo)

int x = 10;
x += 4;      // Atajo de x = x + 4  (ahora x vale 14)
x *= 2;      // Atajo de x = x * 2  (ahora x vale 28)`
    },
    examTraps: [
      "Si ves **`x *= 2 + 3;`**, primero suma la derecha (`2 + 3 = 5`) y luego multiplica: equivale a `x = x * 5`, NO a `x * 2 + 3`.",
      "Si ves **`printf(\"%d\", i++);`** con `i = 3`, en pantalla sale **`3`** (el viejo), aunque en la línea siguiente `i` ya valga `4`.",
      "Dentro de un `for (int i = 0; i < 5; i++)`, da igual `i++` que `++i` porque va suelto al final de cada vuelta."
    ],
    solution: `valor_x = 13\nvalor_y = 11`
  },
  "f1-6-condicionales": {
    deepDive: [
      "En una cadena **`if / else if / else`**, el ordenador va probando las puertas en orden y entra **solo por la primera que sea verdadera**. Las demás las ignora.",
      "En un **`switch`**, salta directo al `case` que coincida. En `C`, `C++` y `Java` clásico, si no pones **`break;`** al final del `case`, el programa sigue cayendo por los casos de abajo (como un ascensor sin frenos)."
    ],
    examDefinition: "Estructuras de selección `if / else if / else` y `switch / case / default`. Efecto cascada (*fall-through*) en ausencia de `break` en C/C++/Java clásico frente a la prohibición en compilación de C#.",
    codeExample: {
      file: "AscensorSinFreno.java",
      code: `int dia = 2;
switch (dia) {
    case 1:
        System.out.print("Lunes ");
        break; // Freno puesto
    case 2:
        System.out.print("Martes ");
        // ¡OPS! Falta el freno (break), así que cae al case 3:
    case 3:
        System.out.print("Miércoles ");
        break;
    default:
        System.out.print("Otro");
}
// En pantalla acaba saliendo: "Martes Miércoles "`
    },
    examTraps: [
      "Si el examen compara **C# vs Java/C**: en **C#** olvidar el `break;` cuando el `case` tiene código **no compila** (te protege del descuido).",
      "En **C**, `switch` solo acepta enteros y `char` (nunca texto ni decimales). En **Java 7+** y **C#** sí acepta `String`.",
      "En **Java 14+**, si el `switch` usa flecha (`case 1 -> ...`), lleva freno automático y ya no hace cascada."
    ],
    solution: `if (nota >= 5) {\n  mostrar "Aprobado";\n}\nswitch (opcion) {\n  case 1: mostrar "Uno"; break;\n  default: mostrar "Otro";\n}`
  },
  "f1-7-bucles": {
    deepDive: [
      "Tienes 3 tipos de circuito para repetir cosas: **`while`** mira la condición antes de entrar (puede dar **0 vueltas**). **`do-while`** da **1 vuelta obligatoria** y pregunta al salir. **`for`** lleva todo en una sola línea: `(dónde empiezo; cuándo paro; cómo avanzo)`.",
      "El orden real de un `for` es fácil: 1º crea el contador una sola vez → 2º comprueba si sigue → 3º ejecuta lo de dentro → 4º suma `i++` y vuelve al paso 2."
    ],
    examDefinition: "Estructuras iterativas: bucle pretest (`while`, 0..N iteraciones), postest (`do-while`, 1..N iteraciones, terminado en `;`) y bucle controlado por contador (`for(inicialización; condición; actualización)`).",
    codeExample: {
      file: "TresBucles.c",
      code: `int a = 10;
while (a < 5) { a++; }      // 10 < 5 es falso -> da 0 vueltas (a sigue en 10)

int b = 10;
do { b++; } while (b < 5);  // Entra 1 vez sí o sí -> b sube a 11 y luego sale

for (int i = 0; i < 3; i++) { // Vueltas: i = 0, 1, 2 (3 vueltas en total)
    printf("%d ", i);
}`
    },
    examTraps: [
      "Trampa de vista de águila: si ves un punto y coma pegado al paréntesis `for (i = 0; i < 5; i++); { ... }`, el bucle da vueltas en vacío hasta `i = 5` y el bloque de llaves solo se ejecuta **1 vez**.",
      "Recuerda el **`;` obligatorio** al final de `do { ... } while (condicion);` — es el único bucle que lo lleva.",
      "Truco rápido de examen: `for (int i = 0; i < N; i++)` da exactamente **`N` vueltas** (del `0` al `N-1`)."
    ],
    solution: `for (int i = 1; i <= 3; i++) {\n  mostrar i;\n}`
  },
  "f1-8-break-continue": {
    deepDive: [
      "Cuando el ordenador ve **`break;`**, suelta todo y sale del bucle al instante. Cuando ve **`continue;`**, solo se salta el resto de esa vuelta y arranca la siguiente.",
      "Si metes un bucle dentro de otro (como filas y columnas de un tablero), el bucle de dentro se repite entero por cada paso del de fuera. Un `break` dentro solo frena el bucle pequeño."
    ],
    examDefinition: "Sentencias de salto incondicional en iteraciones: `break` finaliza el bucle más interno; `continue` salta a la siguiente iteración (actualización en `for`, condición en `while`). Dos bucles anidados de tamaño `n` tienen complejidad `O(n²)`.",
    codeExample: {
      file: "SaltarYSalir.java",
      code: `int puntos = 0;
for (int fila = 1; fila <= 3; fila++) {       // 3 filas
    for (int col = 1; col <= 3; col++) {      // 3 columnas en cada fila
        if (col == 2) break;                  // Frena SOLO las columnas
        puntos++;                             // Suma 1 vez por cada fila
    }
}
// Resultado: puntos vale 3 (1 por cada fila)`
    },
    examTraps: [
      "¡Cuidado con `continue` dentro de un **`while`**! Si lo pones antes de `i++`, el contador nunca sube y creas un **bucle infinito**.",
      "En **Java** puedes etiquetar un bucle externo (`break fuera;`) para salir de dos bucles a la vez.",
      "Si en el examen te preguntan el coste de dos bucles anidados de `0` a `n`, la respuesta es siempre **`O(n²)`**."
    ],
    solution: `salida = "1 3 5"`
  },
  "f1-9-arrays": {
    deepDive: [
      "Un **array** guarda todos sus datos pegados uno al lado del otro en la memoria. Por eso el ordenador salta al hueco `nums[2]` al instante, sin tener que ir contando desde el principio.",
      "El primer casillero es siempre **`0`** y el último es **`tamaño - 1`**. Para recorrerlo entero usa siempre `<` (menor que la longitud), nunca `<=`, o te pasarás de largo."
    ],
    examDefinition: "Estructura de datos homogénea, estática y contigua en memoria con acceso directo `O(1)` por índice (`0` a `N-1`). Fuera de rango: excepción en Java/C# vs *Buffer Overflow* en C/C++.",
    codeExample: {
      file: "Casilleros.java",
      code: `int[] notas = {8, 6, 9, 10}; // 4 casilleros: 0, 1, 2 y 3

// Cómo preguntar cuántos casilleros tiene cada lenguaje:
// Java: notas.length   (sin paréntesis)
// C#:   notas.Length   (con L mayúscula)
// C:    sizeof(notas) / sizeof(notas[0])

for (int i = 0; i < notas.length; i++) { // Usa '<', NUNCA '<='
    System.out.println(notas[i]);
}`
    },
    examTraps: [
      "Si pones `i <= notas.length`, intentas abrir un casillero que no existe: en Java salta **`ArrayIndexOutOfBoundsException`** y en C# **`IndexOutOfRangeException`**.",
      "En **C**, pasarte del último casillero NO avisa: pisas memoria ajena (**Buffer Overflow**, fallo grave de seguridad).",
      "En **Java**, no los confundas: en array es `.length`, en `String` es `.length()` (con paréntesis) y en `ArrayList` es `.size()`."
    ],
    solution: `int[] precios = {5, 12, 8, 20};\nint ultimo = precios[3];`
  },
  "f1-10-funciones": {
    deepDive: [
      "Las variables que creas dentro de una función son **locales**: nacen cuando la función arranca y se borran al terminar, así que no estorban fuera.",
      "Por defecto, `C`, `Java` y `C#` pasan números **por valor** (una fotocopia): lo que cambies dentro no afecta a la variable de fuera. Si quieres cambiar el original, necesitas pasar su dirección (`*` en C, `&` en C++, o `ref`/`out` en C#)."
    ],
    examDefinition: "Subprogramas con ámbito léxico local (*scope*) en el *Stack*. Paso por valor (copia del argumento) vs paso por referencia (alias/dirección de la variable original). Java pasa siempre por valor (en objetos, copia de la referencia).",
    codeExample: {
      file: "FotocopiaVsOriginal.cs",
      code: `void ConFotocopia(int n)     { n = 99; } // Solo cambia la copia
void ConOriginal(ref int n)  { n = 99; } // Cambia el original (C#)

int puntos = 5;
ConFotocopia(puntos);     // puntos sigue valiendo 5
ConOriginal(ref puntos);  // puntos ahora vale 99`
    },
    examTraps: [
      "Pregunta trampa sobre **Java**: *¿Java tiene paso por referencia?* **NO**, Java pasa **todo por valor** (en objetos pasa una copia del mando a distancia: puedes cambiar sus datos internos, pero no cambiar a qué objeto apunta fuera).",
      "En **C#**: **`ref`** exige que la variable ya tenga valor antes de entrar; **`out`** obliga a darle valor dentro de la función.",
      "Si una función empieza por **`void`**, significa que hace su trabajo pero **no devuelve ningún resultado**."
    ],
    solution: `int sumar(int a, int b) {\n  return a + b;\n}`
  },
  "f2-1-c-estructura": {
    deepDive: [
      "Antes de traducir tu código, C pasa por un ayudante llamado **preprocesador**: busca las líneas que empiezan por `#`, como `#include <stdio.h>` (copia herramientas estándar) o `#define MAX 100` (cambia la palabra `MAX` por `100` en todo el archivo).",
      "El programa siempre arranca en `int main(void)` y al terminar devuelve `return 0;` para decirle al sistema operativo \"todo ha ido perfecto\". Cualquier número distinto de `0` significa que hubo un error."
    ],
    examDefinition: "C es un lenguaje estructurado compilado a código nativo con fase previa de preprocesado (`#include`, `#define`). `int main(void)` devuelve código de salida `0` si termina correctamente.",
    codeExample: {
      file: "main.c",
      code: `#include <stdio.h>   // Trae printf para escribir en pantalla

int main(void) {
    int edad = 30;
    float nota = 8.75f;
    char grupo = 'A';
    // Rellena los huecos en orden: %d -> edad, %.2f -> nota, %c -> grupo
    printf("Edad: %d | Nota: %.2f | Grupo: %c\\n", edad, nota, grupo);
    return 0; // Avisa al sistema de que terminó bien
}`
    },
    examTraps: [
      "Chuleta de huecos de `printf`: **`%d`** (entero), **`%f`** (decimal), **`%c`** (1 letra), **`%s`** (texto completo), **`%p`** (dirección de puntero).",
      "Al leer del teclado con **`scanf(\"%d\", &edad);`**, acuérdate del **`&`** delante de la variable (salvo en textos `char[]`, que ya son direcciones).",
      "Si ves **`%.2f`**, significa \"muestra el decimal con solo **2 cifras** después del punto\"."
    ],
    solution: `#include <stdio.h>\n\nint main() {\n    int nota = 9;\n    printf("Nota: %d\\n", nota);\n    return 0;\n}`
  },
  "f2-2-c-cadenas-sizeof": {
    deepDive: [
      "`sizeof(...)` es como una báscula que te dice cuántos bytes ocupa una caja en memoria (`char` = 1 byte, `int` suele ser 4 bytes, `double` = 8 bytes).",
      "Como en C los textos llevan el banderín invisible `'\\0'` al final, medir con **`sizeof`** cuenta también ese banderín, mientras que **`strlen`** cuenta solo las letras que ves."
    ],
    examDefinition: "`sizeof` es un operador en tiempo de compilación que devuelve el tamaño en bytes. Las cadenas en C son arrays de `char` terminados en el carácter nulo `'\\0'`; se manipulan con `<string.h>` (`strlen`, `strcpy`, `strcmp`).",
    codeExample: {
      file: "cadenas.c",
      code: `#include <stdio.h>
#include <string.h> // Trae strlen (contar letras) y strcmp (comparar)

int main(void) {
    char palabra[] = "Hola"; // Guarda: 'H', 'o', 'l', 'a', '\\0'
    printf("sizeof: %zu\\n", sizeof(palabra)); // Sale 5 (cuenta el '\\0')
    printf("strlen: %zu\\n", strlen(palabra)); // Sale 4 (solo letras)
    return 0;
}`
    },
    examTraps: [
      "Pregunta fija de examen: **`sizeof(\"Hola\")` = 5**, pero **`strlen(\"Hola\")` = 4** (no cuenta el banderín `'\\0'`).",
      "En C **NO puedes comparar dos textos con `==`**: debes usar **`strcmp(a, b) == 0`** (da `0` cuando son iguales).",
      "Tampoco puedes cambiar un texto con `nombre = \"Ana\";`: en C se copia con `strcpy` o `strncpy`."
    ],
    solution: `const int MAX = 5;\nchar saludo[3] = "OK";\nprintf("%s %d", saludo, MAX);`
  },
  "f2-3-c-punteros": {
    deepDive: [
      "El asterisco `*` tiene dos momentos: cuando creas la variable (`int *p;`) solo avisa de que `p` guardará una dirección. Cuando ya la usas (`*p = 99;`), significa \"ve a esa casa y cambia el valor de dentro\".",
      "Los arrays y los punteros son casi lo mismo en C: el nombre de un array `v` apunta al primer casillero (`&v[0]`). Por eso `*(v + 2)` y `v[2]` son exactamente la misma casilla."
    ],
    examDefinition: "Un puntero almacena una dirección de memoria. `&` obtiene la dirección; `*` desreferencia. Por aritmética de punteros, `p + i` avanza `i * sizeof(T)` bytes y `arr[i]` equivale a `*(arr + i)`.",
    codeExample: {
      file: "punteros.c",
      code: `int v[3] = {10, 20, 30};
int *p = v;          // p guarda la dirección del primer casillero (v[0])

printf("%d\\n", *p);       // Abre el casillero 0 -> sale 10
printf("%d\\n", *(p + 2)); // Salta 2 casilleros y abre -> sale 30

*p = 99;             // Cambia v[0] de 10 a 99 a distancia`
    },
    examTraps: [
      "Si en el examen ves **`*(arr + i)`**, tradúcelo al instante por **`arr[i]`** (son idénticos).",
      "En un ordenador de **64 bits**, cualquier puntero ocupa **8 bytes**, apunte a una letra o a un número gigante (porque todas las direcciones miden lo mismo).",
      "Si abres un puntero vacío (`NULL`) con `*p`, el programa se estrella al instante (**Segmentation Fault**)."
    ],
    solution: `int edad = 18;\nint *p = &edad;\n*p = 30;\nprintf("%d", edad);`
  },
  "f2-4-c-struct-memoria": {
    deepDive: [
      "Con un `struct` normal entras a sus campos con un punto (`emp.id`). Pero si llegas a él a través de un puntero, en C se usa la **flecha** (`e->id`), que es un atajo de `(*e).id`.",
      "Recuerda las dos zonas de memoria: el **Stack** es tu mochila rápida para variables locales (se vacía sola al terminar la función). El **Heap** es el almacén gigante donde alquilas con `malloc` y devuelves con `free`."
    ],
    examDefinition: "`struct` define registros compuestos (acceso con `.` o `->` vía puntero). Memoria dinámica en el *Heap* (`<stdlib.h>`): `malloc` (sin inicializar), `calloc` (a cero), `realloc` (redimensionar) y `free` (liberar).",
    codeExample: {
      file: "memoria_heap.c",
      code: `#include <stdlib.h> // Trae malloc y free

typedef struct { int id; float salario; } Empleado;

int main(void) {
    // Alquilamos espacio en el almacén (Heap) para 1 Empleado:
    Empleado *e = (Empleado*) malloc(sizeof(Empleado));
    if (e != NULL) {         // Comprobamos que había sitio libre
        e->id = 101;         // Flecha (->) porque 'e' es un puntero
        e->salario = 2400.0f;
        free(e);             // Devolvemos el espacio (sin fugas)
        e = NULL;            // Borramos el papel viejo para no volver a usarlo
    }
    return 0;
}`
    },
    examTraps: [
      "Trío de `<stdlib.h>`: **`malloc`** alquila con basura dentro; **`calloc`** alquila limpio (todo a **`0`**); **`realloc`** cambia el tamaño.",
      "**Memory Leak** = alquilaste con `malloc` y olvidaste `free()`. **Dangling Pointer** = hiciste `free(p)` pero seguiste intentando usar `p`.",
      "Diferencia `struct` vs **`union`**: en `struct` cada campo tiene su propio hueco; en `union` todos los campos comparten el **mismo** hueco."
    ],
    solution: `int *ptr = (int*) malloc(sizeof(int));\n*ptr = 99;\nprintf("%d", *ptr);\nfree(ptr);`
  },
  "f2-5-c-trazas": {
    deepDive: [
      "Cuando veas una traza en el examen, haz una mini-tabla en el papel con los nombres de las variables y tacha el número viejo cada vez que cambie. Tardarás 15 segundos y acertarás seguro.",
      "Fíjate en dos detalles: si una función recibe `int *a`, cambia la variable de fuera; si ves `*p++`, primero usa el valor actual y luego mueve el puntero a la siguiente casilla."
    ],
    examDefinition: "En C el paso por referencia se simula pasando direcciones (`&x`) a parámetros puntero (`int *a`). Precedencia: `*p++` equivale a `*(p++)`; `(*p)++` incrementa el valor apuntado. Las locales `static` conservan su valor entre llamadas.",
    codeExample: {
      file: "traza_examen.c",
      code: `void intercambiar(int *a, int *b) {
    int temp = *a; // Guardamos el primer valor en una caja auxiliar
    *a = *b;       // Metemos el segundo dentro de la primera casa
    *b = temp;     // Metemos el guardado dentro de la segunda casa
}
// En main:
int x = 10, y = 20;
intercambiar(&x, &y); // Como pasamos direcciones (&), x=20 e y=10`
    },
    examTraps: [
      "Ojo con el orden: **`*p++`** lee el valor actual y mueve el puntero a la siguiente casilla; **`(*p)++`** suma 1 al número de dentro sin mover el puntero.",
      "Si ves una variable local con **`static`** dentro de una función en C, NO se borra al salir: **recuerda su último valor** en la siguiente llamada.",
      "Cuenta bien el `for`: `for (int i = 0; i < 2; i++)` solo entra con `i = 0` e `i = 1` (2 vueltas, NO toca la casilla 2)."
    ],
    solution: `3 5 6`
  },
  "f2-6-cpp-iostream": {
    deepDive: [
      "C++ heredó todo lo de C, pero hizo la vida más fácil: con `<iostream>`, `std::cout <<` detecta solo si le pasas un número o un texto, sin tener que memorizar `%d` o `%s`.",
      "El `std::` de delante es un **espacio de nombres (`namespace`)**: como ponerle apellido a las funciones para que tu función `ordenar()` no choque con la de la biblioteca estándar. Y `std::string` te deja juntar textos con un simple `+`."
    ],
    examDefinition: "C++ añade flujos tipados de E/S (`<iostream>`: `std::cout <<`, `std::cin >>`), espacios de nombres (`namespace` con operador `::`) y cadenas dinámicas seguras (`std::string`) dentro de la STL.",
    codeExample: {
      file: "saludo.cpp",
      code: `#include <iostream> // Pantalla y teclado modernos en C++
#include <string>   // Textos fáciles sin '\\0'

int main() {
    std::string nombre = "Ada";
    nombre += " Lovelace"; // Pegar textos es tan fácil como sumar
    std::cout << "Pionera: " << nombre << "\\n";
    return 0;
}`
    },
    examTraps: [
      "Si ves cabeceras de C en C++, pierden el `.h` y ganan una `c` delante: `<stdio.h>` pasa a **`<cstdio>`** y `<math.h>` a **`<cmath>`**.",
      "**`std::endl` vs `'\\n'`**: ambos bajan de línea, pero `std::endl` además vacía el búfer al instante (*flush*).",
      "`std::cin >> texto` se para en el primer espacio; para leer una frase entera con espacios se usa **`std::getline(std::cin, texto)`**."
    ],
    solution: `#include <iostream>\n#include <string>\n\nint main() {\n    std::string lenguaje = "C++";\n    std::cout << "Hola " << lenguaje << std::endl;\n    return 0;\n}`
  },
  "f2-7-cpp-referencias": {
    deepDive: [
      "Una **referencia (`int &r = x`)** es mucho más cómoda y segura que un puntero: se usa sin asteriscos, no puede ser nula y queda pegada a `x` para siempre.",
      "En C++ también puedes usar **referencias constantes (`const std::string &msg`)** para leer textos largos sin copiarlos ni romperlos, y **sobrecargar** funciones usando el mismo nombre con distintos parámetros."
    ],
    examDefinition: "Una referencia (`T&`) es un alias inmutable y no nulo inicializado al declararse. La sobrecarga de funciones (*overloading*) distingue funciones con el mismo nombre según número o tipo de parámetros (no solo por el tipo de retorno).",
    codeExample: {
      file: "referencias.cpp",
      code: `// Recibe el texto sin copiarlo (rápido) y sin poder cambiarlo (const):
void mostrar(const std::string &msg) {
    std::cout << msg << "\\n";
}

// Sobrecarga: mismo nombre 'area', pero distintos parámetros:
int area(int lado)             { return lado * lado; }
int area(int base, int altura) { return base * altura; }`
    },
    examTraps: [
      "Trampa de **sobrecarga** (en C++, Java y C#): cambiar **solo el tipo que devuelve** (`int f(int)` vs `double f(int)`) **NO vale** y da error.",
      "En C++ moderno el puntero vacío se escribe **`nullptr`** (mejor que el viejo `NULL` de C).",
      "Los parámetros con valor por defecto (`void f(int a, int b = 10)`) deben ir siempre **a la derecha (al final)**."
    ],
    solution: `void duplicar(int &n) { n *= 2; }\nvoid duplicar(double &n) { n *= 2; }`
  },
  "f2-8-cpp-clases": {
    deepDive: [
      "En C++, la única diferencia real entre `class` y `struct` es la puerta de entrada: en **`class`** todo nace **`private`** (cerrado) y en **`struct`** todo nace **`public`** (abierto).",
      "El **constructor** prepara el objeto al crearse y el **destructor (`~Clase()`)** se dispara automáticamente cuando el objeto desaparece. Esta limpieza automática en C++ se llama patrón **RAII**."
    ],
    examDefinition: "En C++, `class` tiene acceso `private` por defecto y `struct` `public`. El destructor (`~Clase()`, único y sin parámetros) habilita el idioma **RAII** (*Resource Acquisition Is Initialization*); en jerarquías polimórficas debe ser `virtual`.",
    codeExample: {
      file: "Conexion.cpp",
      code: `class Conexion {
private:
    int puerto; // Dato protegido: nadie fuera puede cambiarlo a lo loco
public:
    Conexion(int p) : puerto(p) { /* Al nacer guarda el puerto */ }
    ~Conexion() { /* Al terminar la función, cierra solo (RAII) */ }
}; // ¡Ojo! En C++ las clases llevan punto y coma al final`
    },
    examTraps: [
      "Un destructor en C++ (`~Clase()`) **NO puede llevar parámetros** y solo puede haber **uno** por clase.",
      "Fíjate en la sintaxis: en C++ las clases terminan en **`};`** (con punto y coma). En Java y C# no.",
      "Si una clase padre en C++ va a tener hijos, su destructor debe ser **`virtual ~Padre()`** para que se limpie bien todo."
    ],
    solution: `class Caja {\nprivate:\n    int valor;\npublic:\n    Caja(int v) { valor = v; }\n    ~Caja() {}\n};`
  },
  "f2-9-cpp-memoria-templates": {
    deepDive: [
      "A diferencia de `malloc` y `free`, **`new`** además de reservar espacio llama al constructor del objeto, y **`delete`** llama al destructor antes de devolver la memoria. En C++ moderno también existen punteros inteligentes (`std::unique_ptr`) que hacen el `delete` solos.",
      "Las **plantillas (`template <typename T>`)** son como un molde comodín: escribes la función una sola vez con una letra `T` y el compilador la adapta automáticamente a `int`, `double` o `string`."
    ],
    examDefinition: "`new`/`delete` y `new[]`/`delete[]` gestionan memoria dinámica invocando constructores/destructores (RAII moderno con `std::unique_ptr`/`std::shared_ptr`). `template <typename T>` genera código parametrizado en compilación.",
    codeExample: {
      file: "modern_cpp.cpp",
      code: `#include <memory>

// Molde comodín: funciona con int, double, char...
template <typename T>
T maximo(T a, T b) { return (a > b) ? a : b; }

int main() {
    int *arr = new int[5]; // Pedimos una fila de 5 enteros
    delete[] arr;          // Obligatorio poner [] al liberar un array

    auto ptr = std::make_unique<int>(42); // Puntero listo: se borra solo
}`
    },
    examTraps: [
      "Parejas sagradas (nunca mezclarlas): `malloc` ↔ `free`, `new` ↔ `delete`, **`new[]` ↔ `delete[]`**.",
      "En `template <typename T>` y `template <class T>`, las palabras `typename` y `class` significan **exactamente lo mismo**.",
      "Diferencia de examen: los `template` de C++ fabrican código nuevo por cada tipo; los `<T>` de Java usan **borrado de tipos (*Type Erasure*)**."
    ],
    solution: `template <typename T>\nT sumar(T a, T b) { return a + b; }\n// Salida de cout << x: 5`
  },
  "f3-1-poo-clases-objetos": {
    titleOverride: "3.1 Qué es POO: Clases, Objetos e Instanciación",
    deepDive: [
      "La POO se apoya en **4 pilares** que preguntan siempre: **Abstracción** (quedarte con lo importante), **Encapsulación** (proteger datos), **Herencia** (reutilizar de un padre) y **Polimorfismo** (un mismo botón, varias respuestas).",
      "Si solo escribes `Coche c1;` sin `new`, solo tienes un mando sin tele (`null`). Hasta que no haces `new Coche()`, no nace el objeto real en el almacén (**Heap**)."
    ],
    examDefinition: "POO combina estado (atributos) y comportamiento (métodos) bajo 4 pilares: Abstracción, Encapsulación, Herencia y Polimorfismo. `new` instancia un objeto en el *Heap* y devuelve su referencia al *Stack*.",
    codeExample: {
      file: "Coche.java",
      code: `public class Coche {
    String marca;     // Dato del coche (atributo)
    int velocidad;    // Empieza en 0 automáticamente

    void acelerar(int kmh) { // Acción del coche (método)
        velocidad += kmh;
    }
}
// Fabricamos un coche real con 'new':
Coche c1 = new Coche();
c1.acelerar(50);`
    },
    examTraps: [
      "Si intentas usar un mando vacío (`null`) con `c1.acelerar(10)`, salta **`NullPointerException`** en Java o **`NullReferenceException`** en C#.",
      "En el Heap, los atributos nacen solos en `0` / `false` / `null`. En cambio, las variables locales dentro de un método **NO** nacen con valor.",
      "En **C#**, una `class` vive en el Heap (referencia), mientras que un `struct` vive en el Stack (valor)."
    ],
    solution: `class Coche {\n    void arrancar() { System.out.println("Motor encendido"); }\n}\nCoche c = new Coche();\nc.arrancar();`
  },
  "f3-2-encapsulacion-acceso": {
    titleOverride: "3.2 Encapsulación, Modificadores y Propiedades",
    deepDive: [
      "Las 4 etiquetas de acceso son fáciles de recordar: **`public`** (entra cualquiera), **`private`** (solo dentro de la propia clase), **`protected`** (la clase y sus hijos; en Java además todo el mismo paquete).",
      "¿Y si no pones ninguna etiqueta delante? Aquí está la pregunta trampa: en **Java** se ve en todo el mismo paquete (*package-private*); en **C#** un miembro sin etiqueta es **`private`**, y para \"todo el proyecto\" C# usa **`internal`**."
    ],
    examDefinition: "Modificadores de visibilidad: `public`, `private`, `protected` (en Java incluye mismo paquete), *package-private* (defecto en Java) vs `internal` (ensamblado en C#) y `private` (defecto de miembros en C#). C# sustituye *getters/setters* por Propiedades (`{ get; set; }`).",
    codeExample: {
      file: "Cuenta.cs",
      code: `// En C#, las Propiedades son ventanillas limpias y seguras:
public class Cuenta {
    public string Titular { get; init; }      // Solo se fija al nacer
    public double Saldo { get; private set; } // Todos leen, solo la clase cambia

    public void Ingresar(double importe) {
        if (importe > 0) Saldo += importe;    // Evita ingresos negativos
    }
}`
    },
    examTraps: [
      "Sin modificador en una **clase**: en Java es visible en su paquete; en C# es **`internal`** (visible en su ensamblado `.dll`/`.exe`).",
      "Modificadores dobles solo de **C#**: **`protected internal`** (hijos **O** mismo ensamblado) y **`private protected`** (hijos **Y** mismo ensamblado).",
      "Si ves **`record`** en Java 16+ o C# 9+, acuérdate: es una clase corta para guardar datos inmutables sin escribir getters a mano."
    ],
    solution: `class Cuenta {\n    public double Saldo { get; set; }\n}`
  },
  "f3-3-constructores-this-static": {
    titleOverride: "3.3 Constructores, 'this' y Miembros 'static'",
    deepDive: [
      "Si no escribes ningún constructor, Java y C# te regalan uno vacío (`new Alumno()`). ¡Pero ojo!: en cuanto escribes un constructor con datos (`Alumno(String nombre)`), **el vacío de regalo desaparece**.",
      "Un dato **`static`** es único y compartido por toda la clase (como un contador global de cuántos usuarios se han creado). Por eso se llama con el nombre de la clase (`Usuario.totalCreados`), sin hacer `new`."
    ],
    examDefinition: "El constructor inicializa instancias (sin tipo de retorno); definir uno parametrizado suprime el constructor por defecto. `this` referencia la instancia actual. `static` asocia miembros a la clase (no puede usar `this`).",
    codeExample: {
      file: "Contador.java",
      code: `public class Usuario {
    public static int totalCreados = 0; // Único y compartido por todos
    private String nombre;              // Propio de cada usuario

    public Usuario(String nombre) {
        this.nombre = nombre;           // 'this' = el dato de este usuario
        Usuario.totalCreados++;         // Suma 1 al contador global
    }
}`
    },
    examTraps: [
      "Trampa clásica: si escribes `class A { A(int x){} }` y luego haces `new A()`, **NO compila** porque desapareció el constructor vacío.",
      "En un método **`static`** nunca puedes escribir **`this`** (ni leer atributos normales sin crear un objeto antes).",
      "En **C#** existe **`static class`** (como `Math`): prohíbe hacer `new` y solo acepta métodos `static`."
    ],
    solution: `class Alumno {\n    String nombre;\n    Alumno(String nombre) {\n        this.nombre = nombre;\n    }\n}`
  },
  "f3-4-herencia-final-sealed": {
    titleOverride: "3.4 Herencia: extends/super vs :/base y final/sealed",
    deepDive: [
      "Todas las clases tienen un abuelo común arriba del todo: **`Object`** (`java.lang.Object` en Java, `System.Object` en C#). Ni Java ni C# permiten heredar de dos padres a la vez para evitar líos.",
      "Al fabricar un hijo con `new Hijo()`, **siempre se ejecuta primero el constructor del padre** (de arriba abajo). Si el padre pide datos, el hijo debe pasárselos con `super(...)` en Java o `: base(...)` en C#."
    ],
    examDefinition: "Herencia simple con raíz `Object`: Java (`extends`, `super`, `final`) vs C# (`:`, `base`, `sealed`). Orden de construcción jerárquico: superclase → subclase.",
    codeExample: {
      file: "HerenciaComparada.cs",
      code: `// JAVA:                          |  C#:
// class Padre {}                 |  class Padre {}
// class Hijo extends Padre {     |  class Hijo : Padre {
//   Hijo() { super(); }          |    public Hijo() : base() {}
// }                              |  }
// final class Cerrada {}         |  sealed class Cerrada {}`
    },
    examTraps: [
      "Orden de constructores en `Abuelo → Padre → Hijo`: hacer `new Hijo()` imprime primero **Abuelo**, luego **Padre** y al final **Hijo**.",
      "En Java **`String` es `final`** (y en C# `string` es **`sealed`**) e inmutable: para pegar textos en un bucle usa **`StringBuilder`**.",
      "Tabla fija de examen: Java (`extends` / `super` / `final`) ↔ C# (`:` / `base` / `sealed`)."
    ],
    solution: `class Animal {\n    Animal(String tipo) {}\n}\nclass Perro extends Animal {\n    Perro() {\n        super("Canino");\n    }\n}`
  },
  "f3-5-polimorfismo-override": {
    titleOverride: "3.5 Polimorfismo: Overloading vs Overriding",
    deepDive: [
      "No mezcles las dos palabras inglesas: **Overloading (Sobrecarga)** = mismo nombre en la misma clase con distintos parámetros (se decide al compilar). **Overriding (Sobreescritura)** = el hijo reescribe un método del padre (se decide en marcha).",
      "Recuerda la diferencia clave entre lenguajes: en **Java** los métodos son sobrescribibles por defecto (`@Override`). En **C#** vienen cerrados por defecto: necesitas **`virtual`** en el padre y **`override`** en el hijo."
    ],
    examDefinition: "Polimorfismo estático (*overloading*, misma clase, distinta firma) vs polimorfismo dinámico (*overriding*, ligadura dinámica en ejecución). Java es virtual por defecto; C# exige `virtual`/`abstract` + `override`.",
    codeExample: {
      file: "Polimorfismo.cs",
      code: `public class Empleado {
    public virtual double Bonus() => 100.0;  // Padre da permiso ('virtual')
}
public class Directivo : Empleado {
    public override double Bonus() => 500.0; // Hijo lo cambia ('override')
}
Empleado emp = new Directivo();
emp.Bonus(); // Devuelve 500.0 porque el objeto real es Directivo`
    },
    examTraps: [
      "Al sobrescribir un método **nunca puedes hacerlo menos visible** (si en el padre es `public`, en el hijo no puede pasar a `private`).",
      "En **Java**, `@Override` es una pegatina de seguridad opcional; en **C#**, escribir `override` es **obligatorio**.",
      "Los métodos **`static`** y **`private`** nunca se sobrescriben con polimorfismo."
    ],
    solution: `class Animal {\n    public virtual void Sonido() { Console.WriteLine("..."); }\n}\nclass Gato : Animal {\n    public override void Sonido() { Console.WriteLine("Miau"); }\n}`
  },
  "f3-6-abstractas-vs-interfaces": {
    titleOverride: "3.6 Clases Abstractas vs Interfaces",
    deepDive: [
      "Usa una **`abstract class`** cuando varias clases son de la misma familia (*un Perro ES UN Animal*) y quieres compartir datos, constructor y código ya hecho, dejando algún método sin rellenar (`abstract`).",
      "Usa una **`interface`** cuando clases muy distintas comparten una habilidad (*un Pájaro y un Avión SABEN volar*). Una clase puede firmar **todas las interfaces que quiera**."
    ],
    examDefinition: "Ni `abstract class` ni `interface` admiten `new`. La clase abstracta admite estado, constructores y herencia simple; la interfaz define un contrato sin estado de instancia y admite implementación múltiple.",
    codeExample: {
      file: "Contratos.java",
      code: `abstract class Figura {
    protected String color;          // Puede guardar datos
    public abstract double area();   // Hueco obligatorio para los hijos
}
interface Dibujable {
    void dibujar();                  // Contrato: quien lo firme debe hacerlo
    default void limpiar() {}        // Java 8+: método opcional ya escrito
}`
    },
    examTraps: [
      "En una `interface` de Java, cualquier variable es automáticamente **`public static final`** (constante) y los métodos sin cuerpo son **`public abstract`**.",
      "Si un hijo hereda de una clase abstracta pero deja algún método abstracto sin escribir, el hijo también tiene que ser `abstract`.",
      "En **C#**, las interfaces empiezan siempre por **`I` mayúscula** (`IDisposable`, `IEnumerable`, `ILogger`)."
    ],
    solution: `class Ave {}\ninterface Volador { void volar(); }\ninterface Nadador { void nadar(); }\nclass Pato extends Ave implements Volador, Nadador {\n    public void volar() {}\n    public void nadar() {}\n}`
  },
  "f3-7-excepciones": {
    titleOverride: "3.7 Excepciones: try-catch-finally y Checked vs Unchecked",
    deepDive: [
      "En Java, las excepciones se dividen en **Checked** (fallos previsibles como un archivo que falta: `IOException`, el compilador te obliga a poner `try-catch` o `throws`) y **Unchecked** (fallos de despiste al programar como `NullPointerException` o dividir entre `0`). En C# todas son *Unchecked*.",
      "Para cerrar archivos o conexiones solos sin olvidar nada, Java usa **`try-with-resources`** (`AutoCloseable`) y C# usa **`using`** (`IDisposable`)."
    ],
    examDefinition: "Jerarquía Java: `Throwable` → `Error` y `Exception` (*Checked* vs `RuntimeException` *Unchecked*). `throw` lanza; `throws` declara (solo Java). Cierre automático: `try-with-resources` (Java) / `using` (C#).",
    codeExample: {
      file: "RedSeguridad.java",
      code: `// Orden de los catch: SIEMPRE del fallo más concreto al más general
try (var lector = new java.io.FileReader("datos.txt")) { // Se cierra solo
    int c = lector.read();
} catch (java.io.FileNotFoundException e) { // Concreto primero
    System.out.println("No existe el archivo");
} catch (java.io.IOException e) {           // General después
    System.out.println("Otro error de lectura");
} finally {
    System.out.println("Esto sale SIEMPRE");
}`
    },
    examTraps: [
      "Si pones `catch (Exception e)` **arriba** de `catch (IOException e)`, **NO compila**: la red gigante de arriba ya atraparía todo.",
      "En **C# NO existen excepciones Checked** ni la palabra `throws`.",
      "Aunque haya un `return` dentro del `try`, el bloque **`finally` se ejecuta antes** de salir."
    ],
    solution: `ACD`
  },
  "f3-8-colecciones": {
    titleOverride: "3.8 Colecciones: Listas, Conjuntos (Set) y Diccionarios (Map)",
    deepDive: [
      "Cuando en el examen te pidan elegir una colección, piensa en la vida real: **List** = lista numerada que crece; **Set** = bolsa sin repetidos; **Map/Dictionary** = agenda Clave → Valor; **Queue** = cola del súper (FIFO, primero en llegar, primero en salir); **Stack** = pila de platos (LIFO).",
      "En Java recuerda los tres sabores de `Set` y `Map`: **`Hash...`** (el más rápido, sin orden), **`LinkedHash...`** (guarda el orden en que los metiste) y **`Tree...`** (los ordena de menor a mayor)."
    ],
    examDefinition: "Colecciones dinámicas: `List` (`ArrayList` O(1) acceso / `LinkedList` enlazada), `Set` (unicidad: `HashSet`, `LinkedHashSet`, `TreeSet`) y `Map`/`Dictionary` (clave única → valor).",
    codeExample: {
      file: "ColeccionesEquivalentes.cs",
      code: `// JAVA (java.util)                         | C# (Collections.Generic)
// List<String> l = new ArrayList<>();      | List<string> l = new();
// Set<String> s  = new HashSet<>();        | HashSet<string> s = new();
// Map<Integer,String> m = new HashMap<>(); | Dictionary<int,string> m = new();

List<int> numeros = new List<int>();
numeros.Add(42); // C#: .Add() y .Count  |  Java: .add() y .size()`
    },
    examTraps: [
      "Trampa en **Java**: `ArrayList<int>` **NO compila**; debes usar el envoltorio **`ArrayList<Integer>`**. En **C#**, `List<int>` sí funciona directo.",
      "`ArrayList` es rapidísimo leyendo `lista.get(5)` (`O(1)`), mientras que `LinkedList` destaca insertando o borrando en los extremos.",
      "En un `HashMap`, si vuelves a guardar una clave que ya existía, **machaca el valor anterior**."
    ],
    solution: `List<int> numeros = new List<int>();\nnumeros.Add(42);`
  },
  "f3-9-genericos-lambda-gc": {
    titleOverride: "3.9 Genéricos <T>, Lambdas y Garbage Collector",
    deepDive: [
      "Los **Genéricos (`<T>`)** evitan meter por error una manzana en una caja de números. Las **Lambdas** te dejan filtrar listas en una línea limpia: en Java con **Streams** (`lista.stream().filter(...)`) y en C# con **LINQ** (`lista.Where(...)`).",
      "El **Garbage Collector (GC)** revisa el almacén (Heap) y borra los objetos a los que ya nadie apunta. Divide los objetos por edad (jóvenes y viejos) para limpiar rapidísimo."
    ],
    examDefinition: "Genéricos parametrizados `<T>`, expresiones lambda (`->` en Java con Stream API y `@FunctionalInterface`; `=>` en C# con LINQ) y recolección de basura generacional (GC) en JVM y CLR.",
    codeExample: {
      file: "StreamsVsLinq.java",
      code: `// JAVA (flecha simple '->' + Streams): saca los pares y multiplícalos por 10
var paresJava = nums.stream()
                    .filter(n -> n % 2 == 0)
                    .map(n -> n * 10)
                    .toList();

// C# (flecha doble '=>' + LINQ): exactamente la misma idea
// var paresCs = nums.Where(n => n % 2 == 0).Select(n => n * 10).ToList();`
    },
    examTraps: [
      "Fíjate en la flecha de las lambdas: **Java usa `->`** (simple); **C# usa `=>`** (doble).",
      "Llamar a `System.gc()` solo **sugiere** limpieza, no obliga a ejecutarla al instante ni cierra ficheros/conexiones.",
      "En Java, una **Interfaz Funcional (`@FunctionalInterface`)** es cualquier interfaz que tiene **exactamente 1 método abstracto**."
    ],
    solution: `class Caja<T> {\n    T contenido;\n}`
  },
  "f3-10-taller-trazas-poo": {
    titleOverride: "3.10 Taller de Trazas POO (Java vs C#)",
    deepDive: [
      "Ante `Padre x = new Hijo();`, aplica esta regla sencilla: **1º al compilar** solo puedes pulsar botones que existan en el mando (`Padre`). **2º al ejecutarse** responde la tele real (`Hijo`) si el método está sobrescrito.",
      "¿Cuándo NO responde el `Hijo`? En 3 trampas típicas de examen: con **atributos/variables** (nunca tienen polimorfismo), con métodos **`static`**, y en **C# cuando falta `virtual`/`override`** (o el hijo usa `new`)."
    ],
    examDefinition: "Ligadura dinámica (*dynamic dispatch*) en métodos sobrescritos frente a ligadura estática en atributos, métodos `static` y ocultación con `new` en C#. Verificación de tipo: `instanceof` (Java) vs `is`/`as` (C#).",
    codeExample: {
      file: "MandoYTele.java",
      code: `class A {
    int valor = 10;
    void metodo() { System.out.println("Método A"); }
}
class B extends A {
    int valor = 20;
    @Override void metodo() { System.out.println("Método B"); }
}
A ref = new B();
ref.metodo();                  // Sale "Método B" (manda el objeto real B)
System.out.println(ref.valor); // Sale 10 (en atributos manda la variable A)`
    },
    examTraps: [
      "Trampa reina de Java: `ref.valor` lee **`10`** (el atributo del padre `A`), pero `ref.metodo()` ejecuta **`B`**. ¡Los atributos NO se sobrescriben!",
      "Comprobar qué objeto real hay detrás antes de convertir: Java usa **`obj instanceof Hijo`**; C# usa **`obj is Hijo`** o **`obj as Hijo`** (devuelve `null` sin explotar).",
      "Si fuerzas una conversión imposible `(Hermano) obj`, compila pero explota al correr: **`ClassCastException`** (Java) / **`InvalidCastException`** (C#)."
    ],
    solution: `2, 1`
  },
  "f4-1-ecosistema-java-jakarta": {
    deepDive: [
      "Recuerda la muñeca rusa de pequeña a grande: **JVM** (ejecuta el archivo `.class`) → **JRE** (JVM + librerías para abrir programas) → **JDK** (JRE + `javac` para programar).",
      "¿Por qué se llama **Jakarta EE**? Antes se llamaba **Java EE** (Oracle), pero al pasar a la **Eclipse Foundation** tuvieron que cambiarle el nombre a todos los paquetes: desde la versión 9 todo empieza por **`jakarta.*`** en vez de `javax.*`."
    ],
    examDefinition: "Jerarquía `JVM ⊂ JRE ⊂ JDK`. Evolución `J2EE → Java EE → Jakarta EE` (Eclipse Foundation), con migración de espacio de nombres `javax.*` a `jakarta.*` desde Jakarta EE 9.",
    codeExample: {
      file: "HolaServlet.java",
      code: `// Antes (Java EE 8): import javax.servlet.http.*;
// Ahora (Jakarta EE 9+): siempre con 'jakarta.'
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/estado") // Dirección web que atiende esta clase
public class EstadoServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws java.io.IOException {
        resp.getWriter().write("Jakarta EE operativo");
    }
}`
    },
    examTraps: [
      "¿Quién manda en cada uno? **Java SE** lo lleva el **JCP** (*JSR*); **Jakarta EE** lo lleva la **Eclipse Foundation**.",
      "**Tomcat 10+** exige `jakarta.servlet.*`; si subes una app vieja con `javax.*` de Tomcat 9, falla al arrancar.",
      "Herramientas del **JDK**: `javac` (compila), `java` (ejecuta), `jar` (empaqueta), `javadoc` (crea documentación)."
    ],
    solution: `import jakarta.servlet.http.HttpServlet;\nimport jakarta.servlet.annotation.WebServlet;\n\n@WebServlet("/hola")\npublic class HolaServlet extends HttpServlet {\n  // Servlet Jakarta EE\n}`
  },
  "f4-2-arquitectura-contenedores": {
    deepDive: [
      "En el restaurante de Jakarta EE cada capa hace lo suyo: **Cliente** (pide desde el navegador), **Web** (recibe peticiones HTTP con Servlets/REST), **Negocio** (cocina las reglas con EJB/CDI) y **Datos** (despensa SQL con JDBC/JPA).",
      "Un **Contenedor** es el encargado del edificio que te ahorra trabajo sucio (seguridad, hilos, transacciones). Hay 3 tamaños de Jakarta EE 10+: **Core Profile** (microservicios), **Web Profile** (apps web) y **Full Platform** (todo incluido)."
    ],
    examDefinition: "Arquitectura multicapa (Cliente, Web, Negocio, EIS/Datos). Contenedores Web (*Tomcat*, *Jetty*) frente a Servidores de Aplicaciones completos (*WildFly*, *Payara*, *GlassFish*, *Open Liberty*, *WebLogic*). Perfiles: Core, Web y Full.",
    codeExample: {
      file: "arquitectura_capas.txt",
      code: `[Navegador] ──► [Contenedor Web: Tomcat / Jetty]
                   └── Solo zona Web: Servlets, JSP, REST

[Navegador] ──► [Servidor Completo: WildFly / Payara / GlassFish]
                   ├── Zona Web (Servlets, JSF, JAX-RS)
                   ├── Zona Negocio (EJB, CDI, Transacciones JTA)
                   └── Extras Full: colas JMS, correo, procesos Batch`
    },
    examTraps: [
      "Lista fija de examen: **Solo Contenedor Web** = *Tomcat* y *Jetty*. **Servidor Completo** = *WildFly (antes JBoss)*, *GlassFish*, *Payara*, *Open Liberty*, *WebLogic*.",
      "Si el enunciado habla de **EJB** o colas **JMS**, Tomcat solo NO basta: necesitas un Servidor de Aplicaciones completo.",
      "**JTA** (*Jakarta Transactions*) coordina transacciones entre varias bases de datos a la vez (protocolo en dos fases `2PC`)."
    ],
    solution: `const servidores = {\n  tomcat: "web",\n  wildfly: "full"\n};`
  },
  "f4-3-componentes-empaquetado": {
    deepDive: [
      "Un **Servlet** tiene una vida muy simple: nace una sola vez (`init`), atiende a todos los visitantes (`service` → `doGet`/`doPost`) y muere al apagar el servidor (`destroy`). Como la misma instancia atiende a todos, **nunca guardes datos de un usuario en un atributo del Servlet**.",
      "En la zona de negocio: **CDI (`@Inject`)** te entrega piezas ya fabricadas; los **EJB** son piezas empresariales (*Stateless* sin memoria, *Stateful* con memoria por usuario, *Singleton* uno único y **MDB** para leer colas de mensajes **JMS** sin hacer esperar al usuario)."
    ],
    examDefinition: "Ciclo Servlet (`init → service → destroy`). Componentes: JSP/JSF, CDI (`@Inject`), EJB (*Stateless*, *Stateful*, *Singleton*, *MDB*), JMS (*Queue* 1:1 / *Topic* pub-sub), JNDI y JAX-RS. Empaquetado: `.jar`, `.war` (`WEB-INF/web.xml`), `.ear` (`META-INF/application.xml`).",
    codeExample: {
      file: "UsuarioResource.java",
      code: `import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;

@Path("/usuarios")                       // Dirección de la API
@Produces(MediaType.APPLICATION_JSON)    // Responde en formato JSON
public class UsuarioResource {
    @Inject
    private UsuarioService service;      // El servidor te trae la pieza lista

    @GET
    @Path("/{id}")                       // Atiende peticiones GET /usuarios/5
    public Usuario obtener(@PathParam("id") Long id) {
        return service.buscar(id);
    }
}`
    },
    examTraps: [
      "Un Servlet es **una sola instancia compartida por muchos hilos**: guardar datos de un usuario en atributos de clase mezcla datos entre personas.",
      "Archivos clave dentro de cada caja: `.war` lleva **`WEB-INF/web.xml`**; `.ear` lleva **`META-INF/application.xml`**.",
      "En **JMS**: una **Queue (cola)** entrega el mensaje a **1 solo receptor**; un **Topic (tópico)** lo reparte a **todos los suscritos**."
    ],
    solution: `@Path("/usuarios")\npublic class UsuarioResource {\n  @Inject\n  UsuarioService service;\n\n  @GET\n  public String listar() {\n    return service.obtenerTodos();\n  }\n}`
  },
  "f4-4-arquitectura-dotnet": {
    deepDive: [
      "En .NET todo lo que compilas con **Roslyn** sale en un paquete llamado **Ensamblado (*Assembly* `.dll` o `.exe`)** que lleva dentro el código intermedio **CIL**, sus metadatos y un **Manifiesto** (la etiqueta del paquete).",
      "Al abrirlo, el motor **CLR** (el hermano de la JVM de Java) usa el turbo **JIT** para traducir a ceros y unos, limpia la RAM con el **GC** y te ofrece las herramientas básicas en la **BCL** (*Base Class Library*)."
    ],
    examDefinition: "Evolución `.NET Framework` (Windows) → `.NET Core` → `.NET 5/6/8+` (multiplataforma). Componentes: ensamblados (`.dll`/`.exe` con CIL + metadatos + manifiesto), `CLR` (`JIT` / `Native AOT` + `GC`), `CTS`, `CLS` y `BCL`.",
    codeExample: {
      file: "arquitectura_dotnet.txt",
      code: `[ C# ]   [ F# ]   [ VB.NET ]    <-- Hablan idiomas distintos pero siguen CLS
   \\       |        /
    ▼       ▼       ▼   (Compilador Roslyn)
[ Paquete .dll / .exe: Código CIL + Metadatos + Manifiesto ]
            │
            ▼
[ Motor CLR: Traductor JIT + Limpieza GC + Tipos CTS ] + [ Librería BCL ]
            │
            ▼
[ Windows / Linux / macOS ]`
    },
    examTraps: [
      "No confundas **CTS** con **CLS**: **CTS** son **todos** los tipos comunes del CLR (`int` de C# e `Integer` de VB son el mismo `Int32`); **CLS** son las **reglas mínimas** para que un código en C# se pueda usar desde VB o F#.",
      "**Código gestionado (*Managed*)** = lo vigila el CLR (tiene limpieza GC). Para llamar a DLLs viejas de C/C++ (*Unmanaged*) se usa **P/Invoke (`[DllImport]`)**.",
      "Las versiones pares de .NET (`.NET 6`, `.NET 8`, `.NET 10`) son **LTS** (*Long-Term Support*, soporte largo)."
    ],
    solution: `const dotnet = {\n  motorEjecucion: "CLR",\n  codigoIntermedio: "CIL",\n  sistemaTiposComun: "CTS"\n};`
  },
  "f4-5-elementos-web-dotnet": {
    deepDive: [
      "En .NET trabajas con la consola **`dotnet`** (`dotnet build`, `dotnet run`, `dotnet test`), el archivo **`.csproj`** y **NuGet** para descargar librerías (equivalente a Maven en Java).",
      "En **ASP.NET Core**, cada petición web entra por el servidor **Kestrel** y atraviesa en fila tus **Middlewares** (`Program.cs`). Puedes construir webs con MVC, Razor, Minimal APIs o **Blazor** (que ejecuta C# en el navegador usando WebAssembly)."
    ],
    examDefinition: "Ecosistema `.NET CLI` + `.csproj` + `NuGet`. `ASP.NET Core` sobre servidor `Kestrel`, pipeline secuencial de *Middleware*, `appsettings.json` y contenedor DI nativo (`AddTransient`, `AddScoped`, `AddSingleton`).",
    codeExample: {
      file: "Program.cs",
      code: `var builder = WebApplication.CreateBuilder(args);

// 1. Registramos piezas (1 nueva por cada petición web = AddScoped):
builder.Services.AddScoped<IPedidoRepo, PedidoRepo>();
builder.Services.AddControllers();

var app = builder.Build();

// 2. Filtros en orden (¡primero quién eres, luego qué puedes hacer!):
app.UseHttpsRedirection();
app.UseAuthentication(); // 1º DNI
app.UseAuthorization();  // 2º Pulsera VIP

app.MapGet("/salud", () => Results.Ok(new { estado = "OK" }));
app.Run();`
    },
    examTraps: [
      "Orden obligatorio en `Program.cs`: **`UseAuthentication()` va SIEMPRE antes que `UseAuthorization()`**.",
      "Los 3 tiempos de vida DI: **`Transient`** (nueva siempre), **`Scoped`** (1 por petición HTTP), **`Singleton`** (1 sola para toda la app).",
      "**Blazor** permite ejecutar código C# directamente dentro del navegador gracias a **WebAssembly (Wasm)**."
    ],
    solution: `var builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddScoped<IMiServicio, MiServicio>();\nvar app = builder.Build();\n\napp.MapGet("/salud", () => "OK");\napp.Run();`
  },
  "f4-6-persistencia-java-jpa": {
    deepDive: [
      "Con **JDBC** escribes SQL a mano: abres una `Connection` (desde un pool `DataSource`), usas `PreparedStatement` con `?` (nunca pegues texto directo) y ejecutas `executeQuery()` para leer o `executeUpdate()` para guardar/borrar.",
      "Con **JPA** pones pegatinas a tus clases (`@Entity`, `@Id`) y el **`EntityManager`** se encarga de guardar (`persist`), buscar (`find`), actualizar (`merge`) y borrar (`remove`). Para consultas usas **JPQL**, que se parece a SQL pero usa nombres de **clases Java**."
    ],
    examDefinition: "JDBC (`DataSource`, `Connection`, `PreparedStatement`, `ResultSet`) vs Jakarta Persistence / JPA (especificación ORM implementada por Hibernate/EclipseLink: `@Entity`, `@Id`, `EntityManager`, `JPQL`, `persistence.xml`).",
    codeExample: {
      file: "AlumnoEntity.java",
      code: `import jakarta.persistence.*;

@Entity                         // Esta clase equivale a una tabla
@Table(name = "alumnos")        // Nombre real de la tabla en SQL
public class Alumno {
    @Id                         // Clave primaria única
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)   // No puede quedarse vacío
    private String nombre;
}
// En JPQL preguntas a la CLASE 'Alumno', no a la tabla 'alumnos':
// em.createQuery("SELECT a FROM Alumno a WHERE a.nombre = :nom", Alumno.class)`
    },
    examTraps: [
      "**JPA vs Hibernate**: JPA es la **receta/estándar**; Hibernate es el **cocinero (implementación)** que la cumple.",
      "**SQL vs JPQL**: SQL usa nombres de tablas; **JPQL** usa nombres de **clases y atributos Java**.",
      "Carga por defecto en relaciones JPA: las que acaban en `Many` (`@OneToMany`) son **LAZY** (perezosas); las que acaban en `One` (`@ManyToOne`) son **EAGER** (ansiosas)."
    ],
    solution: `import jakarta.persistence.*;\n\n@Entity\npublic class Alumno {\n  @Id\n  private Long id;\n  private String nombre;\n}`
  },
  "f4-7-persistencia-dotnet-ef": {
    deepDive: [
      "En **ADO.NET**, si solo quieres leer rápido una lista sin parar, usa **`DataReader`** (grifo conectado). Si quieres copiar las tablas a memoria y cerrar la conexión, usa **`DataSet`** rellenado con `DataAdapter`.",
      "En **Entity Framework Core (EF Core)** creas tu `DbContext` con propiedades `DbSet<Tabla>` y haces búsquedas limpias con **LINQ** (`Where`, `OrderBy`) que EF Core traduce solo a SQL seguro."
    ],
    examDefinition: "ADO.NET conectado (`SqlConnection`, `SqlCommand`, `DataReader`) vs desconectado (`DataAdapter`, `DataSet`). EF Core: ORM oficial con `DbContext`, `DbSet<T>`, migraciones y consultas tipadas `LINQ`.",
    codeExample: {
      file: "TiendaContext.cs",
      code: `public class TiendaContext : DbContext {
    public DbSet<Producto> Productos { get; set; } // Representa la tabla
}

// Consulta LINQ: busca productos activos menores de 50€ ordenados por nombre
var oferta = await ctx.Productos
    .AsNoTracking()                      // Más rápido: solo vamos a leer
    .Where(p => p.Activo && p.Precio < 50)
    .OrderBy(p => p.Nombre)
    .ToListAsync();`
    },
    examTraps: [
      "Los 3 botones de `SqlCommand` en ADO.NET: **`ExecuteReader()`** (lee filas), **`ExecuteNonQuery()`** (INSERT/UPDATE/DELETE, devuelve cuántas filas cambió) y **`ExecuteScalar()`** (devuelve 1 solo dato, como `COUNT(*)`).",
      "En EF Core, **`.AsNoTracking()`** acelera las consultas de solo lectura porque deja de vigilar cambios.",
      "Para traer datos relacionados de golpe (*Eager Loading*) en EF Core se usa **`.Include(...)`**."
    ],
    solution: `public class TiendaContext : DbContext {\n  public DbSet<Producto> Productos { get; set; }\n}\n\nvar caros = ctx.Productos.Where(p => p.Precio > 50).ToList();`
  },
  "f4-8-seguridad-jakarta": {
    deepDive: [
      "Nunca confundas los dos controles de la puerta: **Autenticación** = comprobar quién eres (si falla → **HTTP 401**). **Autorización** = comprobar si tienes permiso para esa sala (si falla → **HTTP 403**).",
      "En Jakarta EE moderno usas **Jakarta Security** (`IdentityStore`) y pegatinas sencillas: `@RolesAllowed(\"ADMIN\")` (solo ese rol), `@PermitAll` (pasan todos) y `@DenyAll` (no pasa nadie)."
    ],
    examDefinition: "JAAS (`Subject`, `Principal`, `LoginModule`) vs Jakarta Security (`IdentityStore`, `@RolesAllowed`, `@PermitAll`, `@DenyAll`). Tokens `JWT` (`header.payload.signature` en Base64URL), `OAuth 2.0` (autorización) y `OIDC` (identidad).",
    codeExample: {
      file: "ExpedienteService.java",
      code: `import jakarta.annotation.security.*;
import jakarta.ejb.Stateless;
import jakarta.security.enterprise.SecurityContext;
import jakarta.inject.Inject;

@Stateless
public class ExpedienteService {
    @Inject SecurityContext ctx;

    @PermitAll                                // Puerta abierta a todos
    public String infoPublica() { return "Sede Electrónica"; }

    @RolesAllowed({"FUNCIONARIO", "ADMIN"})   // Solo con pulsera VIP
    public void aprobarExpediente(Long id) {
        String usuario = ctx.getCallerPrincipal().getName();
    }
}`
    },
    examTraps: [
      "Trampa sobre **JWT**: tiene **3 partes** (`header.payload.signature`) y está **firmado** para que nadie lo falsifique, pero el *payload* **NO va cifrado** (nunca metas contraseñas ahí).",
      "**OAuth 2.0** es para **autorización** (permisos); **OpenID Connect (OIDC)** va encima para **autenticación** (identidad).",
      "**401 vs 403**: `401 Unauthorized` = no te has identificado; `403 Forbidden` = sé quién eres, pero no tienes permiso."
    ],
    solution: `import jakarta.annotation.security.RolesAllowed;\n\npublic class AdminBean {\n  @RolesAllowed("ADMIN")\n  public void borrarTodo() {\n    // acción crítica\n  }\n}`
  },
  "f4-9-seguridad-dotnet-ataques": {
    deepDive: [
      "En .NET, **ASP.NET Core Identity** guarda contraseñas de forma segura y añade etiquetas llamadas **Claims** (datos verificados del usuario, como su departamento) para crear reglas (`Policies`) con **`[Authorize]`**.",
      "Los 3 ataques de examen son 3 engaños simples: en **SQLi** cuelan SQL en un campo; en **XSS** cuelan JavaScript en una página; en **CSRF** te hacen pulsar un enlace trampa aprovechando tu sesión abierta."
    ],
    examDefinition: "ASP.NET Core Identity (`ClaimsPrincipal`, `Policies`, `[Authorize]`, `IDataProtectionProvider`). Contramedidas OWASP: consultas parametrizadas (`SQLi`), escape HTML + CSP + `HttpOnly` (`XSS`), tokens Anti-CSRF + `SameSite` (`CSRF`), hash adaptativo con *Salt* (`Argon2id`/`bcrypt`/`PBKDF2`).",
    codeExample: {
      file: "ControladorSeguro.cs",
      code: `[Authorize(Roles = "Gestor")]
public class UsuariosController : Controller {

    [HttpPost]
    [ValidateAntiForgeryToken] // Pide ticket secreto (frena CSRF)
    public IActionResult Buscar(string filtro, SqlConnection conn) {
        // Parámetro @filtro separado de la orden (frena SQL Injection)
        using var cmd = new SqlCommand(
            "SELECT Id, Email FROM Users WHERE Name = @filtro", conn);
        cmd.Parameters.Add("@filtro", System.Data.SqlDbType.NVarChar, 100).Value = filtro;
        return View(); // Razor limpia el HTML solo (frena XSS)
    }
}`
    },
    examTraps: [
      "Las 3 banderas de **Cookies** (pregunta fija): **`HttpOnly`** frena robo por **XSS**; **`Secure`** exige **HTTPS**; **`SameSite`** frena **CSRF**.",
      "Las contraseñas **NUNCA** se guardan en texto ni con MD5/SHA-1: se usan hashes lentos con **Salt** (**Argon2id**, **bcrypt**, **PBKDF2**).",
      "En .NET, **Data Protection API** cifra cookies y tokens rotando las claves automáticamente."
    ],
    solution: `[Authorize]\npublic IActionResult Buscar(string nombre) {\n  var cmd = new SqlCommand("SELECT * FROM Users WHERE Name = @nombre", conn);\n  cmd.Parameters.AddWithValue("@nombre", nombre);\n  return Ok();\n}`
  },
  "f4-10-comparativa-jakarta-dotnet": {
    deepDive: [
      "El truco favorito de los tribunales es cruzar nombres de un lado al otro (por ejemplo, decir que `DbContext` es de Java o que `NuGet` es un directorio).",
      "Mira la tabla de abajo como un espejo: ambas plataformas tienen máquina virtual con JIT y limpieza GC, gestor de paquetes, SQL a mano y ORM automático."
    ],
    examDefinition: "Equivalencias arquitectónicas Jakarta EE ↔ .NET: JVM/CLR, Bytecode/CIL, `.jar/.war/.ear`/Assembly, Maven/NuGet, Servlets+JAX-RS/ASP.NET Core, CDI/DI nativa, JDBC/ADO.NET, JPA/EF Core, Jakarta Security/Identity.",
    codeExample: {
      file: "espejo_arquitectonico.txt",
      code: `FUNCIÓN                  │ JAKARTA EE (Java)          │ .NET (C#)
─────────────────────────┼────────────────────────────┼────────────────────────────
Motor / Máquina Virtual  │ JVM                        │ CLR (CoreCLR)
Código Intermedio        │ Bytecode (.class)          │ CIL / MSIL
Empaquetado              │ .jar / .war / .ear         │ Ensamblado (.dll / .exe)
Tienda de Paquetes       │ Maven / Gradle             │ NuGet
Web y APIs               │ Servlets, JSF, JAX-RS      │ ASP.NET Core MVC / Web API
Inyección Dependencias   │ CDI (@Inject)              │ DI Nativa (AddScoped...)
SQL a mano (bajo nivel)  │ JDBC (PreparedStatement)   │ ADO.NET (DataReader)
Traductor ORM            │ JPA (Hibernate)            │ Entity Framework Core
Consultas Tipadas        │ JPQL / Streams             │ LINQ
Seguridad                │ Jakarta Security / JAAS    │ ASP.NET Core Identity`
    },
    examTraps: [
      "Cruce trampa 1: *\"EntityManager es de EF Core\"* → **FALSO** (`EntityManager` es de **JPA**; en EF Core es **`DbContext`**).",
      "Cruce trampa 2: *\"NuGet equivale a JNDI\"* → **FALSO** (`NuGet` es tienda de paquetes como **Maven**).",
      "Cruce trampa 3: *\"JDBC es el ORM de Java\"* → **FALSO** (`JDBC` es SQL a mano como **ADO.NET**; el ORM es **JPA/Hibernate**)."
    ],
    solution: `const equivalencias = {\n  JVM: "CLR",\n  Maven: "NuGet",\n  JDBC: "ADO.NET",\n  JPA: "EF Core"\n};`
  },
  "f4-11-filtros-validacion-json": {
    deepDive: [
      "Tanto los **Servlet Filters** de Jakarta EE como los **Middlewares** de ASP.NET Core forman un pasillo por el que pasan todas las visitas (ideal para registrar accesos, medir tiempos o añadir cabeceras sin repetir código).",
      "Para convertir objetos a texto **JSON**: Jakarta EE tiene **JSON-B** (automático) y **JSON-P** (a mano nodo a nodo); .NET trae **`System.Text.Json`** de serie."
    ],
    examDefinition: "Intercepción HTTP: `jakarta.servlet.Filter` (`chain.doFilter`) vs Middleware ASP.NET Core. Validación declarativa: Bean Validation (`@NotNull`, `@Size`, `@Email`) vs Data Annotations (`[Required]`, `[EmailAddress]`). JSON: `JSON-B`/`JSON-P` vs `System.Text.Json`.",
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
      "En un `Filter` de Jakarta EE, si olvidas llamar a **`chain.doFilter(req, resp)`**, la petición se queda atrapada y **nunca llega** a tu Servlet.",
      "**JSON-B vs JSON-P**: **JSON-B** (*Binding*) convierte objetos automáticamente; **JSON-P** (*Processing*) arma el JSON a mano.",
      "En ASP.NET Core, **`[ApiController]`** valida los campos solo y devuelve **HTTP 400 Bad Request** si algo está mal."
    ],
    solution: `import jakarta.validation.constraints.*;\n\npublic class RegistroDTO {\n  @NotNull\n  @Email\n  public String email;\n}`
  },
  "f4-12-soap-rest-grpc": {
    deepDive: [
      "**SOAP** es un protocolo rígido muy presente en organismos públicos antiguos: manda sobres XML (`<Envelope>`, `<Header>`, `<Body>`) y publica su contrato en un archivo **WSDL**.",
      "**REST** aprovecha los verbos de la propia web (`GET` leer, `POST` crear, `PUT` actualizar, `DELETE` borrar), devuelve códigos HTTP (`200`, `201`, `404`) y manda datos ligeros en **JSON** (documentados con **OpenAPI / Swagger**)."
    ],
    examDefinition: "SOAP (protocolo XML con `WSDL`, `UDDI`, `WS-Security`, implementado con `JAX-WS` / `WCF`) vs REST (estilo arquitectónico sobre HTTP/JSON, `JAX-RS` / ASP.NET Web API, verbos idempotentes `GET`/`PUT`/`DELETE` frente a `POST`) vs gRPC (HTTP/2 + Protobuf).",
    codeExample: {
      file: "SoapVsRest.java",
      code: `// 1. Servicio SOAP en Jakarta EE (JAX-WS -> XML + WSDL):
@jakarta.jws.WebService
public class PadronSoap {
    @jakarta.jws.WebMethod
    public String consultarHabitante(String dni) { return "Activo"; }
}

// 2. Servicio REST en Jakarta EE (JAX-RS -> HTTP + JSON):
@jakarta.ws.rs.Path("/padron")
public class PadronRest {
    @jakarta.ws.rs.GET
    public String consultar() { return "{\\"estado\\":\\"Activo\\"}"; }
}`
    },
    examTraps: [
      "Cuarteto XML de examen: **SOAP** (mensaje), **WSDL** (contrato), **UDDI** (guía/directorio), **XSD** (reglas de tipos).",
      "**Idempotencia (pregunta estrella)**: repetir `GET`, `PUT` o `DELETE` deja el servidor igual; repetir **`POST` NO es idempotente** (crea varios registros).",
      "**WS-Security** mete firma digital y cifrado dentro del `<Header>` de SOAP."
    ],
    solution: `const servicios = {\n  xmlSoapContratoWsdl: "JAX-WS",\n  jsonVerbosHttp: "JAX-RS",\n  binarioProtobufHttp2: "gRPC"\n};`
  },
  "f4-13-transacciones-acid": {
    deepDive: [
      "Cuando dos personas tocan la base de datos a la vez pueden pasar **3 líos** (de menos a más difícil de frenar): **1) Lectura Sucia (*Dirty Read*)**: lees un cambio que el otro luego canceló. **2) No Repetible**: lees una fila dos veces y entre medias el otro la cambió. **3) Fantasma (*Phantom*)**: repites una búsqueda y aparecen filas nuevas.",
      "Los 4 niveles de aislamiento van cerrando estos líos paso a paso: `Read Uncommitted` (no frena nada) → `Read Committed` (frena Dirty Read) → `Repeatable Read` (frena 2) → `Serializable` (frena los 3, pero es el más lento)."
    ],
    examDefinition: "Propiedades ACID y niveles de aislamiento SQL (`Read Uncommitted`, `Read Committed`, `Repeatable Read`, `Serializable`) frente a *Dirty*, *Non-Repeatable* y *Phantom Reads*. `@Transactional` (JTA / 2PC) y bloqueo Pesimista vs Optimista (`@Version`).",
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
      "En **`@Transactional`**, un fallo *Unchecked* (`RuntimeException`) hace **Rollback solo**; un fallo *Checked* NO, salvo que pongas `rollbackOn = Exception.class`.",
      "Si una transacción toca dos sistemas a la vez (ej. Oracle + cola JMS), **JTA** usa confirmación en dos fases (**2PC**).",
      "Bloqueo **Pesimista** cierra la fila antes de tocarla (`FOR UPDATE`); bloqueo **Optimista** (`@Version`) comprueba al guardar si alguien la cambió antes."
    ],
    solution: `import jakarta.transaction.Transactional;\n\npublic class BancoService {\n  @Transactional\n  public void transferir(Long origen, Long destino, double importe) {\n    // restar de origen y sumar a destino\n  }\n}`
  },
  "f4-14-memoria-boxing-gc": {
    deepDive: [
      "En el **Stack** van las piezas pequeñas de vida corta (`int`, `bool`, `struct` en C#). En el **Heap** van los objetos grandes creados con `new` (`class`, `String`, arrays). Si envuelves un `int` del Stack en un `object` del Heap, haces **Boxing** (y cuesta tiempo extra).",
      "Tanto **JVM** como **CLR** dividen el Heap por **edades**: casi todos los objetos mueren enseguida, así que limpiar solo la **Generación 0** (*Eden* en Java) tarda microsegundos."
    ],
    examDefinition: "Tipos Valor (*Stack*) vs Referencia (*Heap*), *Boxing/Unboxing*. GC Generacional: CLR (`Gen 0`, `Gen 1`, `Gen 2`, `LOH ≥ 85 KB`) vs JVM (*Young/Eden+Survivor*, *Old/Tenured*, *Metaspace*). Liberación determinista: `IDisposable`/`using` (C#) y `AutoCloseable`/`try-with-resources` (Java).",
    codeExample: {
      file: "MemoriaBoxing.cs",
      code: `int edad = 30;         // Vive rápido en el Stack (Tipo Valor)
object caja = edad;    // BOXING: crea caja en el Heap y copia el 30
int copia = (int)caja; // UNBOXING: saca el 30 de vuelta al Stack

// El GC limpia RAM, pero NO cierra conexiones SQL al instante: usa 'using'
using var conexion = new SqlConnection(cadena);`
    },
    examTraps: [
      "Zonas de memoria de examen: en **.NET** hay `Gen 0`, `Gen 1`, `Gen 2` + **LOH** (objetos ≥ 85 KB). En **Java** hay *Young* (`Eden` + `Survivor`), *Old* y **Metaspace** (sustituyó a *PermGen* en Java 8).",
      "En **C#**, un **`struct`** es Tipo Valor (vive en el Stack y no puede heredar de clases).",
      "El **GC** solo limpia **RAM**: para cerrar ficheros o conexiones SQL usa **`using`** (`IDisposable` en C#) o **`try-with-resources`** (`AutoCloseable` en Java)."
    ],
    solution: `const memoriaNet = {\n  structLocal: "stack",\n  claseConNew: "heap",\n  generacionInicialGC: "0"\n};`
  }
};

window.CHEATSHEETS = {
  languages: [
    { feature: "Cómo se traduce a la CPU", c: "Directo al ordenador (rapidísimo)", cpp: "Directo al ordenador (rapidísimo)", java: "Paso intermedio **Bytecode** → **JVM**", csharp: "Paso intermedio **CIL** → **CLR**" },
    { feature: "Limpieza de memoria (Heap)", c: "A mano: `malloc` (pedir) y `free` (devolver)", cpp: "A mano (`new`/`delete`) o punteros listos (RAII)", java: "Automática (**Garbage Collector**)", csharp: "Automática (**Garbage Collector**)" },
    { feature: "Punteros (direcciones)", c: "Sí, a mano (`*` y `&`)", cpp: "Punteros (`*`) y apodos seguros (`&`)", java: "Sin punteros peligrosos (solo referencias)", csharp: "Referencias seguras (punteros solo en `unsafe`)" },
    { feature: "Herencia de padres", c: "No tiene clases (solo fichas `struct`)", cpp: "Permite heredar de varios padres", java: "1 padre (`extends`) + varias interfaces (`implements`)", csharp: "1 padre (`:`) + varias interfaces (`:`)" },
    { feature: "Sobrescribir métodos (Override)", c: "No aplica (no tiene POO)", cpp: "El padre debe llevar `virtual`", java: "Permitido por defecto (`@Override`)", csharp: "Cerrado por defecto: exige `virtual` + `override`" },
    { feature: "Candado anti-herencia", c: "—", cpp: "`final`", java: "`final class` / `final` método", csharp: "`sealed class` / `sealed override`" },
    { feature: "Excepciones obligatorias (Checked)", c: "No tiene `try-catch`", cpp: "No obliga (solo *Unchecked*)", java: "**Sí**: *Checked* (`throws`) + *Unchecked*", csharp: "No obliga (solo *Unchecked*, sin `throws`)" }
  ],
  platforms: [
    { area: "Motor / Cabina traductora", jakarta: "**JVM** (Java Virtual Machine)", dotnet: "**CLR** (Common Language Runtime)" },
    { area: "Idioma intermedio universal", jakarta: "**Bytecode** (`.class`)", dotnet: "**CIL / MSIL** (dentro de `.dll` / `.exe`)" },
    { area: "Caja de herramientas base", jakarta: "Java SE API (`java.lang`, `java.util`...)", dotnet: "**BCL** (Base Class Library)" },
    { area: "Cajas de envío (Empaquetado)", jakarta: "`.jar` (piezas), `.war` (web), `.ear` (centro comercial)", dotnet: "**Assembly** (`.dll` / `.exe`) con Metadatos y Manifiesto" },
    { area: "Tienda de librerías", jakarta: "**Maven** (`pom.xml`) / **Gradle**", dotnet: "`dotnet` CLI (`.csproj`) + **NuGet** (`.nupkg`)" },
    { area: "Servidores donde corre", jakarta: "Tomcat/Jetty (solo Web) · WildFly/Payara/GlassFish (Full)", dotnet: "**Kestrel** (detrás de IIS / Nginx)" },
    { area: "Páginas web", jakarta: "Servlets, JSP, Jakarta Faces (JSF)", dotnet: "ASP.NET Core MVC, Razor Pages, **Blazor**" },
    { area: "APIs REST (JSON)", jakarta: "Jakarta REST / **JAX-RS** (`@Path`, `@GET`)", dotnet: "ASP.NET Core Web API / Minimal APIs (`MapGet`)" },
    { area: "Entrega automática de piezas (DI)", jakarta: "Jakarta **CDI** (`@Inject`, `@RequestScoped`...)", dotnet: "DI Nativa (`AddTransient`, `AddScoped`, `AddSingleton`)" },
    { area: "SQL a mano (bajo nivel)", jakarta: "**JDBC** (`Connection`, `PreparedStatement`, `ResultSet`)", dotnet: "**ADO.NET** (`DataReader` conectado, `DataSet` desconectado)" },
    { area: "Traductor Objeto ↔ Tabla (ORM)", jakarta: "**JPA** (implementado por **Hibernate**, `EntityManager`, `JPQL`)", dotnet: "**Entity Framework Core** (`DbContext`, `DbSet<T>`, **LINQ**)" },
    { area: "Portero y permisos (Seguridad)", jakarta: "**Jakarta Security** / JAAS (`@RolesAllowed`, `IdentityStore`)", dotnet: "**ASP.NET Core Identity** (`[Authorize]`, *Claims*, *Policies*)" }
  ],
  glossary: [
    { term: "JVM", cat: "Java", def: "La cabina traductora de Java: lee el **Bytecode** (`.class`), lo pasa a ceros y unos y limpia la RAM sola con el GC." },
    { term: "JRE vs JDK", cat: "Java", def: "**JRE** = solo para abrir/ejecutar programas Java. **JDK** = JRE + herramientas para programar (`javac`, `jar`)." },
    { term: "Jakarta EE", cat: "Jakarta EE", def: "El nuevo nombre de Java EE (ahora en Eclipse Foundation). Desde la versión 9 todo pasó de `javax.*` a **`jakarta.*`**." },
    { term: "Servlet", cat: "Jakarta EE", def: "El camarero web de Java: atiende peticiones HTTP siguiendo el ciclo `init()` → `service()` (`doGet`/`doPost`) → `destroy()`." },
    { term: "EJB", cat: "Jakarta EE", def: "Piezas de lógica de negocio: *Stateless* (sin memoria), *Stateful* (con memoria por usuario), *Singleton* (único) y *MDB* (colas)." },
    { term: "CDI", cat: "Jakarta EE", def: "El repartidor de piezas de Java: pones **`@Inject`** y el servidor te trae el objeto listo sin hacer `new` a mano." },
    { term: "JNDI", cat: "Jakarta EE", def: "La guía telefónica del servidor: buscas bases de datos o colas por un nombre lógico en vez de escribir su dirección física." },
    { term: "JMS", cat: "Jakarta EE", def: "Sistema de recados en segundo plano: **Queue** (cola, lo coge 1 receptor) o **Topic** (megáfono, llega a todos los suscritos)." },
    { term: "JAX-RS", cat: "Jakarta EE", def: "Las pegatinas de Java (`@Path`, `@GET`, `@POST`) para crear APIs REST ligeras que hablan en JSON." },
    { term: "JDBC", cat: "Persistencia", def: "Hablar con la base de datos en SQL a mano desde Java (`Connection`, `PreparedStatement` para evitar SQLi y `ResultSet`)." },
    { term: "JPA / JPQL", cat: "Persistencia", def: "El traductor mágico Objeto ↔ Tabla en Java (lo suele implementar **Hibernate**). Usa `@Entity`, `EntityManager` y consultas `JPQL`." },
    { term: "JAAS", cat: "Seguridad", def: "El sistema clásico de login en Java (usa `Subject`, `Principal` y `LoginModule`). Hoy lo simplifica **Jakarta Security**." },
    { term: "CLR", cat: ".NET", def: "El hermano de la JVM en Microsoft .NET: ejecuta el código **CIL**, usa el turbo **JIT** y limpia la RAM con el **GC**." },
    { term: "CIL / MSIL", cat: ".NET", def: "El idioma intermedio universal de .NET que va dentro de los archivos `.dll` y `.exe` (equivalente al Bytecode de Java)." },
    { term: "CTS y CLS", cat: ".NET", def: "**CTS** unifica todos los tipos de datos del CLR; **CLS** fija las reglas mínimas para que C#, F# y VB.NET puedan colaborar." },
    { term: "BCL", cat: ".NET", def: "La caja de herramientas estándar que trae .NET de serie (`System.*`, listas, ficheros, internet, seguridad)." },
    { term: "Assembly", cat: ".NET", def: "El paquete desplegable de .NET (`.dll` o `.exe`) que lleva dentro el código CIL, sus metadatos y su etiqueta (Manifiesto)." },
    { term: "NuGet", cat: ".NET", def: "La tienda oficial de librerías (`.nupkg`) para proyectos .NET (el equivalente exacto a Maven en Java)." },
    { term: "Kestrel", cat: ".NET", def: "El servidor web rápido y multiplataforma que trae ASP.NET Core encendido por defecto." },
    { term: "Middleware", cat: ".NET", def: "Los arcos de control en fila de ASP.NET Core por los que pasa cada petición web en orden (el equivalente a los `Filter` de Java)." },
    { term: "ADO.NET", cat: "Persistencia", def: "SQL a mano en .NET: **`DataReader`** (grifo conectado y rápido) y **`DataSet`** (garrafa desconectada en memoria)." },
    { term: "EF Core & LINQ", cat: "Persistencia", def: "El traductor Objeto ↔ Tabla oficial de .NET: `DbContext` + `DbSet<T>` + búsquedas limpias con **LINQ**." },
    { term: "JWT", cat: "Seguridad", def: "Pulsera VIP digital de 3 trozos (`header.payload.signature`). Está firmada, pero su contenido **NO va cifrado**." },
    { term: "SQLi / XSS / CSRF", cat: "Seguridad", def: "**SQLi** se frena con consultas parametrizadas; **XSS** escapando HTML + `HttpOnly`; **CSRF** con token Anti-CSRF + `SameSite`." },
    { term: "RAII", cat: "C/C++", def: "Truco de C++: el constructor abre el recurso al nacer y el destructor (`~Clase`) lo cierra solo al salir del bloque." }
  ]
};

window.LANGUAGE_UNBLOCKER = {
  siblings: [
    {
      lang: "C",
      year: "1972",
      role: "El Abuelo Mecánico (Todo manual)",
      color: "amber",
      who: "Como un coche clásico sin ayudas electrónicas: corre muchísimo, pero tú cambias de marcha, alquilas y devuelves la memoria a mano (`malloc`/`free`) y no tiene objetos.",
      where: "Sistemas operativos (Linux, Windows), drivers y electrónica.",
      keyRule: "NO tiene clases ni objetos. Si ves `printf`, `struct` o punteros (`*` y `&`), es **C**."
    },
    {
      lang: "C++",
      year: "1985",
      role: "El Hermano Mayor con Turbo (C + Objetos)",
      color: "cyan",
      who: "Es el mismo coche C pero con objetos (`class`), textos fáciles (`std::string`) y apodos seguros (`&`). Sigue dándote control manual de memoria (`new`/`delete`).",
      where: "Videojuegos, navegadores (Chrome) y programas que necesitan máxima velocidad.",
      keyRule: "Si ves `std::cout <<`, `#include <iostream>` o un destructor `~Clase()`, es **C++**."
    },
    {
      lang: "Java",
      year: "1995",
      role: "El Primo Automático de Empresa (Jakarta EE)",
      color: "violet",
      who: "Quitó los punteros peligrosos, puso un camión de limpieza automático (**Garbage Collector**) y una cabina traductora (**JVM**) para funcionar en cualquier ordenador.",
      where: "Sedes electrónicas, banca, servidores **Jakarta EE** y Android.",
      keyRule: "Todo va dentro de una `class`. Usa `extends`, pegatinas `@Anotacion`, `jakarta.*` y `System.out.println`."
    },
    {
      lang: "C#",
      year: "2000",
      role: "El Gemelo Moderno de Microsoft (.NET)",
      color: "emerald",
      who: "Se parece un 85 % a Java: también tiene máquina virtual (**CLR**) y limpieza automática (**GC**), pero con detalles muy cómodos como propiedades `{ get; set; }` y **LINQ**.",
      where: "Webs y APIs (**ASP.NET Core**), Windows y videojuegos (Unity).",
      keyRule: "Igual que Java pero con iniciales en Mayúscula (`Console.WriteLine`), `:` para heredar y `[Etiquetas]` entre corchetes."
    }
  ],
  symbols: [
    { sym: ";", name: "El punto final", plain: "Igual que terminas una frase en español con un punto `.`, en C, C++, Java y C# casi cada orden acaba en `;`." },
    { sym: "{ }", name: "Las paredes de una habitación", plain: "Todo lo que está entre `{` y `}` va junto dentro del mismo bloque (un `if`, un bucle o una clase)." },
    { sym: "=  vs  ==", name: "Guardar vs Preguntar", plain: "Un solo `=` **guarda** (`edad = 20`). Dos `==` **preguntan** si son iguales (`edad == 20` → sí o no)." },
    { sym: "( )", name: "El buzón de ingredientes", plain: "Detrás de un nombre (`sumar(2, 3)`) indican una acción (función) y los datos que le metes dentro." },
    { sym: "[ ]", name: "Número de casillero (o etiqueta C#)", plain: "En `notas[0]` abre el casillero 0 de una fila. En C# arriba de un método (`[Authorize]`) es una pegatina de regla." },
    { sym: "<T>", name: "Pegatina de tipo", plain: "`List<String>` se lee en español normal: *\"Una lista donde SOLO caben textos\"*." },
    { sym: "@Algo", name: "Post-it mágico en Java", plain: "En Java/Jakarta EE, `@Entity`, `@GET` o `@Inject` son pegatinas que piden al servidor que haga el trabajo por ti." },
    { sym: "& y *", name: "Portal vs Abrir puerta (C/C++)", plain: "`&x` pregunta *\"¿en qué portal vive x?\"*. `*p` dice *\"ve a ese portal, abre y cambia lo de dentro\"*." },
    { sym: "-> y =>", name: "Flechas rápidas", plain: "En C `p->edad` entra a una ficha desde un puntero. En Java (`x -> x*2`) y C# (`x => x*2`) escriben mini-funciones en 1 línea." }
  ],
  rosetta: [
    {
      id: "hola",
      label: "1. Escribir en pantalla",
      takeaway: "¡No te asustes por el envoltorio! Solo cambia el nombre del \"altavoz\" que escribe en pantalla: `printf`, `std::cout`, `System.out.println` o `Console.WriteLine`.",
      c: `#include <stdio.h>\nint main() {\n  printf("Hola mundo\\n");\n  return 0;\n}`,
      cpp: `#include <iostream>\nint main() {\n  std::cout << "Hola mundo\\n";\n  return 0;\n}`,
      java: `class App {\n  public static void main(String[] a) {\n    System.out.println("Hola mundo");\n  }\n}`,
      csharp: `using System;\nclass App {\n  static void Main() {\n    Console.WriteLine("Hola mundo");\n  }\n}`
    },
    {
      id: "vars",
      label: "2. Cajas, decisiones (if) y bucles (for)",
      takeaway: "🎁 ¡BUENA NOTICIA! El 90 % de la lógica (`int`, `double`, `if`, `else`, `for`, `while`) se escribe **EXACTAMENTE IGUAL** en los 4 lenguajes. Aprendes uno y ya entiendes los cuatro.",
      c: `int nota = 7;\nif (nota >= 5) {\n  for (int i = 0; i < 3; i++) {\n    // ¡Idéntico en los 4!\n  }\n}`,
      cpp: `int nota = 7;\nif (nota >= 5) {\n  for (int i = 0; i < 3; i++) {\n    // ¡Idéntico en los 4!\n  }\n}`,
      java: `int nota = 7;\nif (nota >= 5) {\n  for (int i = 0; i < 3; i++) {\n    // ¡Idéntico en los 4!\n  }\n}`,
      csharp: `int nota = 7;\nif (nota >= 5) {\n  for (int i = 0; i < 3; i++) {\n    // ¡Idéntico en los 4!\n  }\n}`
    },
    {
      id: "texto",
      label: "3. Guardar textos y candados (constantes)",
      takeaway: "Solo C es incómodo para textos (fila de letras acabada en `'\\0'`). C++, Java y C# tienen tipo texto directo. Recuerda: en Java el candado es **`final`**.",
      c: `const int MAX = 10;\nchar nombre[] = "Ana"; // + '\\0'`,
      cpp: `const int MAX = 10;\nstd::string nombre = "Ana";`,
      java: `final int MAX = 10; // En Java es 'final'\nString nombre = "Ana";`,
      csharp: `const int MAX = 10;\nstring nombre = "Ana";`
    },
    {
      id: "poo",
      label: "4. Moldes (Clases) y Herencia",
      takeaway: "C no tiene clases. Entre Java y C# solo cambia la palabra para heredar (`extends` vs `:`) y sobrescribir (`@Override` vs `virtual` + `override`).",
      c: `// C NO tiene clases ni herencia.\n// Solo agrupa datos en fichas (struct):\nstruct Persona {\n  int edad;\n};`,
      cpp: `class Animal {\npublic:\n  virtual void hablar() {}\n};\nclass Perro : public Animal {};`,
      java: `class Animal {\n  void hablar() {}\n}\nclass Perro extends Animal {\n  @Override void hablar() {}\n}`,
      csharp: `class Animal {\n  public virtual void Hablar() {}\n}\nclass Perro : Animal {\n  public override void Hablar() {}\n}`
    },
    {
      id: "web",
      label: "5. Web de Empresa: Jakarta EE vs .NET",
      takeaway: "Mira qué espejo tan limpio: donde Jakarta EE usa pegatinas con arroba (`@Path`, `@GET`, `@Inject`), .NET usa corchetes (`[Route]`, `[HttpGet]`) e inyecta en el constructor.",
      c: `// C no se usa para crear\n// portales web de empresa\n// tipo Jakarta EE o .NET.`,
      cpp: `// C++ tampoco forma parte\n// de las plataformas web\n// Jakarta EE ni .NET.`,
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
      lesson.examDefinition = extra.examDefinition;
      lesson.codeExample = extra.codeExample;
      lesson.examTraps = extra.examTraps;
      lesson.solution = extra.solution;
    }
  });
}
