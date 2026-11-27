window.CURRICULUM.push(
  {
    id: "f3-1-poo-clases-objetos",
    module: "Fase 3: POO, Java y C#",
    langLabel: "POO",
    title: "1. Qué es POO: Clases, Objetos e Instanciación",
    analogy: "Una clase es el molde de galletas (el plano en papel); cada objeto es una galleta real horneada con ese molde usando 'new'.",
    explanation: "La Programación Orientada a Objetos (POO) agrupa datos (atributos) y acciones (métodos) dentro de una entidad. Una clase define la plantilla; instanciar con 'new' reserva memoria para crear un objeto concreto (instancia) con su propio estado independiente.",
    points: 20,
    quiz: {
      question: "En Java y C#, ¿qué relación existe entre una clase y un objeto creado con 'new'?",
      options: [
        "La clase es la plantilla o tipo, y el objeto es una instancia concreta en memoria",
        "La clase y el objeto son exactamente lo mismo; solo cambia el nombre",
        "Un objeto solo puede tener métodos y nunca atributos",
        "Solo se puede crear un único objeto por cada clase"
      ],
      correctIndex: 0,
      optionExplanations: [
        "Correcto: la clase define estructura y comportamiento, y 'new' crea instancias independientes en memoria (Heap).",
        "Incorrecto: la clase es la definición estática en código; el objeto existe en tiempo de ejecución.",
        "Incorrecto: los objetos combinan estado (atributos) y comportamiento (métodos).",
        "Incorrecto: puedes instanciar tantos objetos como necesites de una misma clase."
      ]
    },
    practice: {
      prompt: "Completa el código Java para crear un objeto 'c' de la clase 'Coche' e invocar su método 'arrancar()'.",
      starterCode: "class Coche {\n    void arrancar() { System.out.println(\"Motor encendido\"); }\n}\n// Crea el objeto c y llama a arrancar():\n",
      hint: "Usa: Coche c = new Coche(); c.arrancar();",
      validate(code) {
        const hasNew = /Coche\s+\w+\s*=\s*new\s+Coche\s*\(\s*\)\s*;/.test(code);
        const hasCall = /\w+\.arrancar\s*\(\s*\)\s*;/.test(code);
        if (hasNew && hasCall) {
          return { ok: true, output: "Motor encendido", message: "¡Perfecto! Has instanciado el objeto en el Heap con 'new' y llamado a su método." };
        }
        return { ok: false, message: "Declara el objeto con 'Coche c = new Coche();' y llama a 'c.arrancar();'." };
      }
    }
  },
  {
    id: "f3-2-encapsulacion-acceso",
    module: "Fase 3: POO, Java y C#",
    langLabel: "Java / C#",
    title: "2. Encapsulación, Modificadores y Propiedades",
    analogy: "El salpicadero del coche te deja pisar el freno (método público), pero tapa los cables del motor (atributos private) para que nadie los rompa.",
    explanation: "Encapsular es ocultar el estado interno ('private') y exponer solo lo seguro. Modificadores: 'public' (todos), 'private' (solo la propia clase), 'protected' (clase y subclases; en Java también el mismo paquete). Por defecto sin modificador: en Java es package-private (mismo paquete); en C# es 'private' (en miembros) o 'internal' (mismo ensamblado/proyecto). Java usa getters/setters; C# ofrece Propiedades '{ get; set; }'.",
    points: 20,
    quiz: {
      question: "¿Cuál es una diferencia clave de visibilidad por defecto o modificadores entre Java y C#?",
      options: [
        "En Java, sin modificador en un miembro es package-private; en C#, es private (y 'internal' equivale al mismo ensamblado)",
        "En C# no existe el modificador 'private'",
        "En Java 'protected' impide el acceso desde clases del mismo paquete",
        "En Java existen las propiedades automáticas '{ get; set; }' igual que en C#"
      ],
      correctIndex: 0,
      optionExplanations: [
        "Correcto: pregunta clásica de oposición. Java default = paquete; C# default en miembros = private, e 'internal' = ensamblado.",
        "Incorrecto: ambos lenguajes usan 'private' con el mismo significado.",
        "Incorrecto: en Java 'protected' da acceso a subclases Y a todo el mismo paquete.",
        "Incorrecto: las propiedades '{ get; set; }' son de C#; Java usa métodos getX()/setX()."
      ]
    },
    practice: {
      prompt: "En C#, encapsula 'saldo' con una propiedad pública autoimplementada llamada 'Saldo' de tipo 'double' (con get y set).",
      starterCode: "class Cuenta {\n    // Define aquí la propiedad pública Saldo\n    \n}",
      hint: "Escribe: public double Saldo { get; set; }",
      validate(code) {
        if (/public\s+double\s+Saldo\s*\{\s*get\s*;\s*set\s*;\s*\}/.test(code)) {
          return { ok: true, output: "Propiedad Cuenta.Saldo compilada (C#).", message: "¡Exacto! En C# las propiedades combinan la comodidad de un atributo con el control de get/set." };
        }
        return { ok: false, message: "Usa la sintaxis exacta de C#: public double Saldo { get; set; }" };
      }
    }
  },
  {
    id: "f3-3-constructores-this-static",
    module: "Fase 3: POO, Java y C#",
    langLabel: "Java / C#",
    title: "3. Constructores, 'this' y Miembros 'static'",
    analogy: "El constructor es la puesta a punto al salir de fábrica. 'static' es el cartel del concesionario: pertenece a la marca, no a un coche individual.",
    explanation: "Un constructor lleva el mismo nombre que la clase y no tiene tipo de retorno; se ejecuta automáticamente con 'new'. 'this' apunta al objeto actual para distinguir atributos de parámetros. Un miembro 'static' pertenece a la clase y se comparte entre todas las instancias; un método 'static' NO puede usar 'this' ni acceder directamente a atributos de instancia.",
    points: 20,
    quiz: {
      question: "¿Qué ocurre si intentas usar 'this' dentro de un método 'static' en Java o C#?",
      options: [
        "Error de compilación, porque 'static' pertenece a la clase y no existe ninguna instancia 'this'",
        "Devuelve null en tiempo de ejecución",
        "Apunta al primer objeto creado en el programa",
        "Funciona solo si la variable es public"
      ],
      correctIndex: 0,
      optionExplanations: [
        "Correcto: un método static puede llamarse sin crear objetos (Clase.metodo()), por eso 'this' no existe.",
        "Incorrecto: ni siquiera compila.",
        "Incorrecto: no existe referencia automática a instancias previas.",
        "Incorrecto: el modificador de acceso no cambia la naturaleza estática del método."
      ]
    },
    practice: {
      prompt: "Completa el constructor de 'Alumno' en Java usando 'this' para asignar el parámetro 'nombre' al atributo 'nombre'.",
      starterCode: "class Alumno {\n    String nombre;\n    Alumno(String nombre) {\n        // Asigna el atributo usando this\n        \n    }\n}",
      hint: "Escribe: this.nombre = nombre;",
      validate(code) {
        if (/this\.nombre\s*=\s*nombre\s*;/.test(code)) {
          return { ok: true, output: "Alumno inicializado correctamente.", message: "¡Bien! Sin 'this.', 'nombre = nombre' solo reasignaría el parámetro local sin tocar el atributo." };
        }
        return { ok: false, message: "Dentro del constructor escribe: this.nombre = nombre;" };
      }
    }
  },
  {
    id: "f3-4-herencia-final-sealed",
    module: "Fase 3: POO, Java y C#",
    langLabel: "Java / C#",
    title: "4. Herencia: extends/super vs :/base y final/sealed",
    analogy: "Un 'CocheElectrico' hereda ruedas y volante de 'Coche', y añade batería. Si marcas 'Coche' como final/sealed, prohíbes crear subclases.",
    explanation: "La herencia reutiliza código mediante relación 'es-un'. Java usa 'extends' y 'super' (para llamar al padre); C# usa ':' y 'base'. Ninguno permite herencia múltiple de clases para evitar ambigüedades (problema del diamante). Para prohibir que una clase sea heredada: Java usa 'final class' y C# usa 'sealed class'.",
    points: 25,
    quiz: {
      question: "¿Qué parejas de palabras clave representan [heredar, llamar al padre, impedir herencia] en Java y C# respectivamente?",
      options: [
        "Java: extends, super, final  |  C#: ':', base, sealed",
        "Java: implements, base, sealed  |  C#: extends, super, final",
        "Java: ':', super, const  |  C#: inherits, base, final",
        "Ambos usan extends, super y sealed"
      ],
      correctIndex: 0,
      optionExplanations: [
        "Correcto: memoriza esta tabla comparativa, cae muchísimo en exámenes tipo test.",
        "Incorrecto: están cruzadas y 'implements' en Java es solo para interfaces.",
        "Incorrecto: 'inherits' es de VB.NET y 'const' no impide herencia.",
        "Incorrecto: Java y C# tienen palabras reservadas distintas aquí."
      ]
    },
    practice: {
      prompt: "Declara la clase 'Perro' en Java que herede de 'Animal' e invoque el constructor del padre pasándole \"Canino\".",
      starterCode: "class Animal {\n    Animal(String tipo) {}\n}\n// Completa Perro:\nclass Perro /* hereda de Animal */ {\n    Perro() {\n        /* llama al constructor padre */\n    }\n}",
      hint: "Usa 'extends Animal' y dentro del constructor 'super(\"Canino\");'.",
      validate(code) {
        const hasExtends = /class\s+Perro\s+extends\s+Animal/.test(code);
        const hasSuper = /super\s*\(\s*"Canino"\s*\)\s*;/.test(code);
        if (hasExtends && hasSuper) {
          return { ok: true, output: "Perro heredado de Animal con super(\"Canino\").", message: "¡Clavado! Recuerda que 'super(...)' debe ser la primera línea del constructor hijo." };
        }
        return { ok: false, message: "Asegúrate de poner 'extends Animal' y 'super(\"Canino\");' dentro de Perro()." };
      }
    }
  },
  {
    id: "f3-5-polimorfismo-override",
    module: "Fase 3: POO, Java y C#",
    langLabel: "Java / C#",
    title: "5. Polimorfismo: Overloading vs Overriding",
    analogy: "Overloading es tener 2 botones de 'Imprimir' (uno para texto, otro para foto). Overriding es que Perro y Gato respondan distinto al mismo mensaje 'hablar()'.",
    explanation: "Sobrecarga (Overloading): mismo nombre en la misma clase con distintos parámetros (se resuelve al compilar). Sobreescritura (Overriding): la subclase redefine un método del padre con la misma firma (polimorfismo en ejecución). ¡OJO DE EXAMEN!: En Java todos los métodos no-static/no-final son polimórficos por defecto (se usa @Override por seguridad). En C#, los métodos NO son sobrescribibles por defecto: el padre DEBE marcarlo como 'virtual' y el hijo usar 'override'.",
    points: 25,
    quiz: {
      question: "En C#, si un método del padre NO lleva 'virtual' (ni 'abstract'/'override'), ¿puede la clase hija sobrescribirlo polimórficamente con 'override'?",
      options: [
        "No, dará error de compilación; en C# el método padre debe ser virtual/abstract para usar override",
        "Sí, igual que en Java todos los métodos son virtuales por defecto",
        "Sí, basta con poner @Override encima del método en C#",
        "Solo si el método devuelve void"
      ],
      correctIndex: 0,
      optionExplanations: [
        "Correcto: en C# el enlace es estático por defecto; necesitas 'virtual' en el padre y 'override' en el hijo.",
        "Incorrecto: eso pasa en Java, NO en C#.",
        "Incorrecto: '@Override' es una anotación de Java, no existe en C#.",
        "Incorrecto: el tipo de retorno no habilita la sobreescritura."
      ]
    },
    practice: {
      prompt: "En C#, corrige la clase Padre e Hija para permitir polimorfismo real en 'Sonido()' usando 'virtual' y 'override'.",
      starterCode: "class Animal {\n    public /* ? */ void Sonido() { Console.WriteLine(\"...\"); }\n}\nclass Gato : Animal {\n    public /* ? */ void Sonido() { Console.WriteLine(\"Miau\"); }\n}",
      hint: "Añade 'virtual' en Animal.Sonido y 'override' en Gato.Sonido.",
      validate(code) {
        const hasVirtual = /public\s+virtual\s+void\s+Sonido/.test(code);
        const hasOverride = /public\s+override\s+void\s+Sonido/.test(code);
        if (hasVirtual && hasOverride) {
          return { ok: true, output: "Miau", message: "¡Excelente! Con 'virtual' y 'override', una variable Animal que contenga un Gato imprimirá 'Miau'." };
        }
        return { ok: false, message: "Pon 'public virtual void Sonido()' en Animal y 'public override void Sonido()' en Gato." };
      }
    }
  },
  {
    id: "f3-6-abstractas-vs-interfaces",
    module: "Fase 3: POO, Java y C#",
    langLabel: "POO",
    title: "6. Clases Abstractas vs Interfaces",
    analogy: "Una clase abstracta es un 'Vehículo' a medio construir (ya tiene motor, pero le falta definir cómo se conduce). Una interfaz es un contrato 'Volador': quien lo firme (Avión o Pájaro) promete tener el método volar().",
    explanation: "Ninguna de las dos se puede instanciar con 'new'. Clase abstracta ('abstract class'): puede tener estado (atributos de instancia), constructores y métodos concretos + abstractos; una clase solo hereda de UNA. Interfaz ('interface'): define un contrato de capacidades; una clase puede implementar MÚLTIPLES interfaces (Java usa 'implements', C# usa ':'). En Java moderno/C# pueden tener métodos 'default' con implementación, pero no estado de instancia propio.",
    points: 20,
    quiz: {
      question: "¿Cuál es una ventaja clave de las interfaces frente a las clases abstractas tanto en Java como en C#?",
      options: [
        "Una clase puede implementar múltiples interfaces a la vez, pero solo heredar de una clase (abstracta o no)",
        "Las interfaces permiten crear objetos directamente con 'new Interfaz()'",
        "Las interfaces pueden tener constructores privados y atributos de instancia mutables",
        "Las clases abstractas no pueden tener métodos con código implementado"
      ],
      correctIndex: 0,
      optionExplanations: [
        "Correcto: la implementación múltiple de interfaces evita la herencia múltiple de clases manteniendo el polimorfismo.",
        "Incorrecto: ni interfaces ni clases abstractas pueden instanciarse directamente con 'new'.",
        "Incorrecto: las interfaces no tienen constructores ni estado de instancia.",
        "Incorrecto: las clases abstractas sí pueden mezclar métodos ya implementados con métodos abstractos."
      ]
    },
    practice: {
      prompt: "En Java, haz que la clase 'Pato' herede de 'Ave' e implemente las interfaces 'Volador' y 'Nadador'.",
      starterCode: "class Ave {}\ninterface Volador { void volar(); }\ninterface Nadador { void nadar(); }\n// Completa la cabecera de Pato:\nclass Pato ",
      hint: "En Java primero va 'extends Ave' y luego 'implements Volador, Nadador'.",
      validate(code) {
        if (/class\s+Pato\s+extends\s+Ave\s+implements\s+(Volador\s*,\s*Nadador|Nadador\s*,\s*Volador)/.test(code)) {
          return { ok: true, output: "Clase Pato válida (1 herencia + 2 contratos).", message: "¡Muy bien! En Java 'extends' siempre va antes que 'implements'." };
        }
        return { ok: false, message: "Usa: class Pato extends Ave implements Volador, Nadador {}" };
      }
    }
  },
  {
    id: "f3-7-excepciones",
    module: "Fase 3: POO, Java y C#",
    langLabel: "Java / C#",
    title: "7. Excepciones: try-catch-finally y Checked vs Unchecked",
    analogy: "El bloque 'try' es hacer un truco de circo; 'catch' es la red de seguridad si caes; 'finally' es apagar las luces del circo pase lo que pase (caigas o no).",
    explanation: "Las excepciones evitan que el programa rompa bruscamente ante errores (división por cero, archivo inexistente). 'finally' se ejecuta SIEMPRE (haya error o no, incluso si hay un 'return' dentro del try). 'throw' lanza una excepción; 'throws' (solo Java) avisa en la firma del método. Pregunta de oro: Java distingue Checked (obligatorio capturar o declarar con throws, ej. IOException) y Unchecked (RuntimeException, ej. NullPointerException). C# solo tiene Unchecked.",
    points: 25,
    quiz: {
      question: "En Java, ¿qué diferencia hay entre 'throw' y 'throws', y qué es una excepción Checked?",
      options: [
        "'throw' lanza la excepción en el código; 'throws' la declara en el método. Checked obliga a tratarla con try-catch o throws",
        "Son sinónimos intercambiables en Java y C#",
        "Unchecked significa que el compilador obliga a poner try-catch siempre",
        "El bloque finally solo se ejecuta si ocurre una excepción en el try"
      ],
      correctIndex: 0,
      optionExplanations: [
        "Correcto: 'throw new Exception()' ejecuta el lanzamiento; 'void f() throws IOException' avisa al llamador.",
        "Incorrecto: 'throws' ni siquiera existe en C#.",
        "Incorrecto: es al revés; las Checked (como IOException) son las que el compilador obliga a gestionar.",
        "Incorrecto: 'finally' se ejecuta SIEMPRE, haya o no excepción (salvo cierre abrupto de la JVM/proceso)."
      ]
    },
    practice: {
      prompt: "Traza mental: escribe en la consola qué imprime este bloque (una palabra por línea o separada por espacio): try { print(\"A\"); int x = 1/0; print(\"B\"); } catch (Exception e) { print(\"C\"); } finally { print(\"D\"); }",
      starterCode: "// Escribe exactamente las letras que se imprimen en orden:\n",
      hint: "Imprime A, falla en 1/0 (salta B), entra al catch (C) y siempre pasa por finally (D).",
      validate(code) {
        const clean = code.replace(/\/\/.*$/gm, "").replace(/[^A-Za-z]/g, "").toUpperCase();
        if (clean === "ACD") {
          return { ok: true, output: "A -> C -> D", message: "¡Correcto! Al fallar 1/0 se salta la B, entra al catch (C) y finally (D) se ejecuta siempre." };
        }
        return { ok: false, message: "Revisa la traza: tras 1/0 no se imprime B, salta directo al catch y luego al finally." };
      }
    }
  },
  {
    id: "f3-8-colecciones",
    module: "Fase 3: POO, Java y C#",
    langLabel: "Java / C#",
    title: "8. Colecciones: Listas, Conjuntos (Set) y Diccionarios (Map)",
    analogy: "Un Array es una huevera fija de 6 huecos. Una List es un tren al que enganchas vagones. Un Set es una bolsa donde no caben cromos repetidos. Un Map/Dictionary es una agenda: buscas por clave (nombre) y te da el valor (teléfono).",
    explanation: "Arrays ('int[]'): tamaño fijo tras crearse, acceso O(1) por índice. Listas ('ArrayList<T>' en Java, 'List<T>' en C#): tamaño dinámico, permiten duplicados y mantienen orden. Conjuntos ('HashSet<T>'): NO permiten elementos duplicados y no garantizan orden. Mapas/Diccionarios ('HashMap<K,V>' en Java, 'Dictionary<K,V>' en C#): pares clave-valor donde las claves son únicas.",
    points: 20,
    quiz: {
      question: "Necesitas almacenar DNIs de usuarios garantizando automáticamente que no haya duplicados y comprobar rápido si uno existe. ¿Qué estructura eliges?",
      options: [
        "HashSet<String>",
        "ArrayList<String> / List<string>",
        "Un array fijo String[10]",
        "Una cola FIFO sin verificación"
      ],
      correctIndex: 0,
      optionExplanations: [
        "Correcto: Set/HashSet prohíbe duplicados por definición y ofrece búsquedas en O(1) promedio mediante hash.",
        "Incorrecto: las listas permiten duplicados y buscar si existe requiere recorrerla O(n).",
        "Incorrecto: tiene tamaño fijo y permite duplicados.",
        "Incorrecto: una cola no impide duplicados ni permite búsqueda directa eficiente."
      ]
    },
    practice: {
      prompt: "En C#, crea una lista dinámica de enteros llamada 'numeros' usando List<int> y añade el número 42.",
      starterCode: "// Declara List<int> numeros y añade 42:\n",
      hint: "List<int> numeros = new List<int>(); numeros.Add(42);",
      validate(code) {
        const hasList = /List<\s*int\s*>\s+numeros\s*=\s*new\s+List<\s*int\s*>\s*\(\s*\)\s*;/.test(code);
        const hasAdd = /numeros\.Add\s*\(\s*42\s*\)\s*;/.test(code);
        if (hasList && hasAdd) {
          return { ok: true, output: "List<int> creada con 1 elemento: [42]", message: "¡Genial! En C# es .Add() y .Count; en Java sería ArrayList<Integer> con .add() y .size()." };
        }
        return { ok: false, message: "Usa: List<int> numeros = new List<int>(); numeros.Add(42);" };
      }
    }
  },
  {
    id: "f3-9-genericos-lambda-gc",
    module: "Fase 3: POO, Java y C#",
    langLabel: "Java / C#",
    title: "9. Genéricos <T>, Lambdas y Garbage Collector",
    analogy: "Una caja genérica <T> es una etiqueta transparente: vale para guardar 'SoloZapatos' o 'SoloLibros' con seguridad. El Garbage Collector es el servicio de limpieza automático que vacía las cajas que ya nadie usa.",
    explanation: "Genéricos ('Caja<T>'): evitan duplicar código para cada tipo y garantizan seguridad de tipos al compilar (sin casts peligrosos). Expresiones Lambda ('x -> x * 2' en Java, 'x => x * 2' en C#): funciones anónimas cortas muy usadas en colecciones/LINQ/Streams. Garbage Collector (GC): libera automáticamente objetos del Heap sin referencias activas, evitando 'free/delete' manuales y muchos memory leaks típicos de C/C++.",
    points: 20,
    quiz: {
      question: "¿Cuál es la función principal del Garbage Collector (GC) en la JVM (Java) y el CLR (.NET/C#)?",
      options: [
        "Liberar automáticamente en el Heap la memoria de objetos que ya no son alcanzables por ninguna referencia",
        "Convertir el código fuente directamente a código máquina antes de escribirlo",
        "Ordenar alfabéticamente los elementos de un ArrayList",
        "Evitar que el programador necesite usar try-catch"
      ],
      correctIndex: 0,
      optionExplanations: [
        "Correcto: a diferencia de C (free) y C++ (delete), Java y C# gestionan la liberación del Heap automáticamente.",
        "Incorrecto: eso es tarea del compilador/JIT.",
        "Incorrecto: el GC gestiona memoria, no ordena colecciones.",
        "Incorrecto: el GC no tiene relación con la gestión de excepciones."
      ]
    },
    practice: {
      prompt: "Define una clase genérica 'Caja' con parámetro de tipo <T> que tenga un atributo 'T contenido;'.",
      starterCode: "// Define la clase genérica Caja<T>:\n",
      hint: "class Caja<T> { T contenido; }",
      validate(code) {
        if (/class\s+Caja\s*<\s*T\s*>\s*\{[\s\S]*T\s+contenido\s*;[\s\S]*\}/.test(code)) {
          return { ok: true, output: "Clase genérica Caja<T> válida.", message: "¡Perfecto! Ahora podrás crear Caja<String> o Caja<Integer> reutilizando la misma clase." };
        }
        return { ok: false, message: "Escribe: class Caja<T> { T contenido; }" };
      }
    }
  },
  {
    id: "f3-10-taller-trazas-poo",
    module: "Fase 3: POO, Java y C#",
    langLabel: "Examen POO",
    title: "10. Taller de Trazas POO (Java vs C#)",
    analogy: "El tipo de la variable es el mando a distancia; el objeto creado con 'new' es la tele real. En Java y C# (con virtual/override), manda la tele real en tiempo de ejecución.",
    explanation: "En una asignación polimórfica 'Padre obj = new Hijo();': el compilador comprueba que el método exista en 'Padre', pero en ejecución (ligadura dinámica) se ejecuta la versión sobrescrita de 'Hijo'. ¡CUIDADO CON LA TRAMPA DE C#!: si en C# falta 'virtual/override' (o se usa 'new' ocultando el método), se ejecuta la versión del tipo de la variable ('Padre').",
    points: 30,
    quiz: {
      question: "En Java: class A { void f(){print(1);} } class B extends A { @Override void f(){print(2);} } En main: A x = new B(); x.f(); ¿Qué imprime?",
      options: [
        "2",
        "1",
        "12",
        "Error de compilación porque A y B son tipos distintos"
      ],
      correctIndex: 0,
      optionExplanations: [
        "Correcto: polimorfismo (ligadura dinámica). Aunque la referencia es tipo A, la instancia real es B, así que ejecuta B.f() -> 2.",
        "Incorrecto: imprimiría 1 en C# si f() NO fuera virtual/override, pero en Java los métodos de instancia son virtuales por defecto.",
        "Incorrecto: B.f() no llama a super.f(), así que solo imprime 2.",
        "Incorrecto: es totalmente válido asignar un subtipo (B) a una referencia supertipo (A)."
      ]
    },
    practice: {
      prompt: "Traza doble de oposición: En Java, A x = new B(); imprime '2'. En C#, si A tiene 'public void F() { print(1); }' (SIN virtual) y B tiene 'public new void F() { print(2); }', ¿qué imprime 'A x = new B(); x.F();'? Escribe ambos resultados separados por coma (ej: 2, 1).",
      starterCode: "// Resultado Java, Resultado C# (ej: 2, 1):\n",
      hint: "Java usa enlace dinámico (manda el objeto B -> 2). C# sin virtual/override usa enlace estático (manda la variable A -> 1).",
      validate(code) {
        const nums = code.replace(/\/\/.*$/gm, "").match(/\d+/g);
        if (nums && nums[0] === "2" && nums[1] === "1") {
          return { ok: true, output: "Java: 2 | C# (sin virtual): 1", message: "¡Nivel oposición desbloqueado! Dominas la trampa clásica entre enlace dinámico y estático." };
        }
        return { ok: false, message: "Piénsalo bien: Java -> 2; C# sin virtual -> manda el tipo de la variable A -> 1. Escribe: 2, 1" };
      }
    }
  }
);
