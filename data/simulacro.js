window.SIMULACRO_QUESTIONS = [
  {
    id: "sim-01",
    topic: "C",
    question: "En lenguaje C, si tenemos `int x = 5; int y = x++;`, ¿qué valores tendrán `x` e `y` tras ejecutarse?",
    options: ["x = 6, y = 6", "x = 5, y = 6", "x = 6, y = 5", "x = 5, y = 5"],
    correctIndex: 2,
    optionExplanations: [
      "Incorrecto. Eso ocurriría con preincremento (++x).",
      "Incorrecto. El incremento afecta a x, no a y antes de la asignación.",
      "Correcto. Con postincremento (x++), primero se asigna el valor actual (5) a y, y después x se incrementa a 6.",
      "Incorrecto. x sí se incrementa a 6."
    ]
  },
  {
    id: "sim-02",
    topic: "C",
    question: "En C, ¿qué carácter marca obligatoriamente el final de una cadena de texto (string) almacenada en un array de char?",
    options: ["\\n", "\\0", "EOF", "NULL"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. \\n representa un salto de línea.",
      "Correcto. El carácter nulo '\\0' indica el fin de la cadena en C.",
      "Incorrecto. EOF indica fin de fichero, no fin de cadena en memoria.",
      "Incorrecto. NULL es un puntero nulo, no el carácter terminador '\\0'."
    ]
  },
  {
    id: "sim-03",
    topic: "C",
    question: "En C, ¿qué operador obtiene la dirección de memoria de una variable?",
    options: ["*", "&", "->", "::"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. * declara un puntero o lo desreferencia.",
      "Correcto. El operador & devuelve la dirección de memoria de la variable.",
      "Incorrecto. -> accede a miembros mediante un puntero a struct.",
      "Incorrecto. :: es el operador de resolución de ámbito en C++."
    ]
  },
  {
    id: "sim-04",
    topic: "C",
    question: "¿Qué función de la biblioteca estándar de C reserva memoria dinámica en el Heap sin inicializarla a cero?",
    options: ["calloc", "malloc", "free", "sizeof"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. calloc sí inicializa los bytes reservados a cero.",
      "Correcto. malloc reserva el bloque de bytes indicado en el Heap sin limpiar su contenido.",
      "Incorrecto. free libera memoria previamente reservada.",
      "Incorrecto. sizeof es un operador de compilación que devuelve el tamaño en bytes."
    ]
  },
  {
    id: "sim-05",
    topic: "C",
    question: "En un bloque `switch` de C, C# o Java, ¿qué ocurre si se omite la sentencia `break` al final de un `case` coincidente?",
    options: [
      "Produce un error de compilación obligatorio en C y Java",
      "Se produce 'fall-through': continúa ejecutando los casos siguientes hasta hallar un break o el fin del switch",
      "Sale automáticamente del switch tras ejecutar ese case",
      "Lanza una excepción NullPointerException"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. En C y Java compila (en C# sí prohíbe fall-through con código en el case).",
      "Correcto. En C y Java se produce caída en cascada (fall-through) ejecutando los siguientes case.",
      "Incorrecto. Solo sale si hay break o return.",
      "Incorrecto. No tiene relación con referencias nulas."
    ]
  },
  {
    id: "sim-06",
    topic: "C++",
    question: "En C++, ¿cómo se declara correctamente el destructor de una clase llamada `Archivo`?",
    options: ["void delete Archivo()", "~Archivo()", "destroy Archivo()", "!Archivo()"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. No existe esa sintaxis en C++.",
      "Correcto. El destructor lleva la virgulilla (~) delante del nombre exacto de la clase y sin tipo de retorno.",
      "Incorrecto. destroy no es palabra reservada para destructores en C++.",
      "Incorrecto. ! es el operador lógico NOT."
    ]
  },
  {
    id: "sim-07",
    topic: "C++",
    question: "¿Qué afirmación sobre las referencias (`int &r = x;`) frente a los punteros (`int *p = &x;`) en C++ es verdadera?",
    options: [
      "Una referencia puede ser nula (nullptr) y reasignarse a otra variable",
      "Una referencia debe inicializarse al declararse y no puede reasignarse a otra variable distinta",
      "Un puntero no puede apuntar a null",
      "Las referencias requieren usar el operador * para leer el valor"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Eso describe a un puntero, no a una referencia.",
      "Correcto. Las referencias actúan como alias obligatoriamente inicializados y fijos.",
      "Incorrecto. Un puntero sí puede valer nullptr.",
      "Incorrecto. Las referencias se usan directamente sin desreferenciar con *."
    ]
  },
  {
    id: "sim-08",
    topic: "C++",
    question: "En C++, si reservamos un array dinámico con `int *v = new int[10];`, ¿cómo debemos liberarlo correctamente?",
    options: ["free(v);", "delete v;", "delete[] v;", "remove v;"],
    correctIndex: 2,
    optionExplanations: [
      "Incorrecto. free() es de C (para malloc/calloc), no debe mezclarse con new.",
      "Incorrecto. delete sin corchetes solo libera un objeto único, provocando comportamiento indefinido en arrays.",
      "Correcto. Todo new[] debe emparejarse con delete[].",
      "Incorrecto. remove no libera memoria dinámica en C++."
    ]
  },
  {
    id: "sim-09",
    topic: "C++",
    question: "¿Para qué sirven las plantillas (`template <typename T>`) en C++?",
    options: [
      "Para definir hojas de estilo HTML en C++",
      "Para escribir programación genérica independiente del tipo de dato concreto",
      "Para gestionar hilos del sistema operativo",
      "Para evitar la compilación a código máquina"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. No tiene relación con HTML.",
      "Correcto. Las plantillas permiten parametrizar funciones y clases por tipo en tiempo de compilación.",
      "Incorrecto. Los hilos se gestionan con std::thread.",
      "Incorrecto. C++ sigue compilando a código máquina nativo."
    ]
  },
  {
    id: "sim-10",
    topic: "POO / Java",
    question: "En Java, ¿qué palabra clave impide que una clase pueda ser heredada por otra?",
    options: ["static", "abstract", "final", "sealed"],
    correctIndex: 2,
    optionExplanations: [
      "Incorrecto. static indica pertenencia a la clase, no prohíbe herencia.",
      "Incorrecto. abstract obliga precisamente a heredar para implementar.",
      "Correcto. En Java, una clase final no puede tener subclases (en C# el equivalente es sealed).",
      "Incorrecto. En C# es sealed; en Java 17+ sealed restringe qué subclases concretas pueden heredar, no prohíbe toda herencia."
    ]
  },
  {
    id: "sim-11",
    topic: "POO / C#",
    question: "En C#, para que un método de una clase base pueda ser sobrescrito en una subclase usando `override`, ¿cómo debe declararse en la clase base?",
    options: ["final", "static", "virtual (o abstract)", "private"],
    correctIndex: 2,
    optionExplanations: [
      "Incorrecto. final no existe como modificador de método en C#.",
      "Incorrecto. Los métodos static no participan en polimorfismo de instancia.",
      "Correcto. En C# los métodos no son polimórficos por defecto; requieren virtual o abstract.",
      "Incorrecto. Un método private ni siquiera es visible desde la subclase."
    ]
  },
  {
    id: "sim-12",
    topic: "POO / Java",
    question: "¿Cuál es la diferencia correcta entre sobrecarga (Overloading) y sobreescritura (Overriding)?",
    options: [
      "Sobrecarga ocurre en herencia cambiando el cuerpo; sobreescritura en la misma clase cambiando parámetros",
      "Sobrecarga es mismo nombre con distinta firma (parámetros); sobreescritura es redefinir un método heredado con la misma firma",
      "No existe diferencia, son sinónimos en POO",
      "La sobrecarga solo existe en C y la sobreescritura en C#"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Están intercambiadas.",
      "Correcto. Overloading = distinta lista de parámetros; Overriding = misma firma en subclase para polimorfismo.",
      "Incorrecto. Son mecanismos distintos.",
      "Incorrecto. C no soporta ninguno de los dos de forma nativa."
    ]
  },
  {
    id: "sim-13",
    topic: "POO / Java & C#",
    question: "¿Cuál es el modificador de acceso en C# que permite visibilidad solo dentro del mismo ensamblado (assembly), equivalente aproximado al package-private de Java?",
    options: ["protected", "internal", "private", "sealed"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. protected limita a la clase y sus subclases.",
      "Correcto. internal hace visible el tipo o miembro únicamente dentro del mismo ensamblado.",
      "Incorrecto. private limita solo a la propia clase.",
      "Incorrecto. sealed impide herencia, no es modificador de visibilidad."
    ]
  },
  {
    id: "sim-14",
    topic: "POO / Java",
    question: "En Java, dentro de un bloque `try-catch-finally`, ¿cuándo se ejecuta el bloque `finally`?",
    options: [
      "Solo cuando se lanza una excepción",
      "Solo cuando NO se lanza ninguna excepción",
      "Siempre, haya o no excepción (salvo cierre abrupto de la JVM)",
      "Únicamente con excepciones Checked"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Incorrecto. También se ejecuta si el try termina sin errores.",
      "Incorrecto. También se ejecuta tras entrar al catch.",
      "Correcto. finally garantiza la liberación de recursos ejecutándose siempre.",
      "Incorrecto. Funciona igual para Checked y Unchecked."
    ]
  },
  {
    id: "sim-15",
    topic: "POO / Colecciones",
    question: "¿Qué colección de Java/C# garantiza que NO haya elementos duplicados y permite búsquedas rápidas por hash?",
    options: ["ArrayList / List<T>", "HashSet", "LinkedList", "Queue"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Las listas permiten elementos repetidos.",
      "Correcto. Un Set/HashSet no admite duplicados.",
      "Incorrecto. LinkedList es una lista enlazada y permite duplicados.",
      "Incorrecto. Queue es una cola FIFO que permite duplicados."
    ]
  },
  {
    id: "sim-16",
    topic: "Jakarta EE",
    question: "¿Qué relación de inclusión es correcta en el ecosistema Java?",
    options: [
      "JDK ⊂ JRE ⊂ JVM",
      "JVM ⊂ JRE ⊂ JDK",
      "JRE ⊂ JVM ⊂ JDK",
      "JVM ⊂ JDK ⊂ JRE"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Está al revés.",
      "Correcto. La JVM está dentro del JRE, y el JRE está dentro del JDK (que añade compilador y herramientas).",
      "Incorrecto. El JRE contiene a la JVM, no al revés.",
      "Incorrecto. El JDK contiene al JRE, no al revés."
    ]
  },
  {
    id: "sim-17",
    topic: "Jakarta EE",
    question: "¿A partir de qué versión de Jakarta EE se produjo el cambio obligatorio de espacio de nombres de `javax.*` a `jakarta.*`?",
    options: ["Jakarta EE 8", "Jakarta EE 9", "Java EE 7", "J2EE 1.4"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Jakarta EE 8 mantuvo javax.* por compatibilidad.",
      "Correcto. Jakarta EE 9 ejecutó el llamado 'Big Bang' cambiando javax.* a jakarta.*.",
      "Incorrecto. Java EE 7 era aún de Oracle con javax.*.",
      "Incorrecto. J2EE 1.4 es muy anterior."
    ]
  },
  {
    id: "sim-18",
    topic: "Jakarta EE",
    question: "¿Cuál es el orden correcto del ciclo de vida de un Servlet en Jakarta EE?",
    options: [
      "service() → init() → destroy()",
      "init() → service() → destroy()",
      "doGet() → init() → finalize()",
      "create() → run() → close()"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. No puede atender peticiones sin inicializarse antes.",
      "Correcto. El contenedor llama a init() al cargarlo, service() en cada petición (delegando en doGet/doPost) y destroy() al descargarlo.",
      "Incorrecto. finalize() es un método obsoleto de Object, no del ciclo Servlet.",
      "Incorrecto. Esos métodos no pertenecen a la interfaz Servlet."
    ]
  },
  {
    id: "sim-19",
    topic: "Jakarta EE",
    question: "¿Qué tipo de archivo empaqueta una aplicación web Java (Servlets, JSP, HTML, WEB-INF) lista para desplegar en Tomcat o WildFly?",
    options: [".jar", ".war", ".ear", ".dll"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. .jar empaqueta librerías o clases Java estándar.",
      "Correcto. .war (Web Application Archive) es el formato estándar para aplicaciones web Jakarta EE.",
      "Incorrecto. .ear agrupa múltiples módulos (.war y .jar de EJB) de una aplicación empresarial completa.",
      "Incorrecto. .dll es un ensamblado de Windows/.NET."
    ]
  },
  {
    id: "sim-20",
    topic: "Jakarta EE",
    question: "En Jakarta EE, ¿para qué se utiliza principalmente JNDI (Java Naming and Directory Interface)?",
    options: [
      "Para compilar páginas JSP a HTML",
      "Para localizar recursos y objetos (como DataSources o EJBs) por su nombre lógico en un directorio",
      "Para mapear clases Java a tablas SQL",
      "Para cifrar contraseñas con SHA-256"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Eso lo hace el motor JSP del contenedor.",
      "Correcto. JNDI actúa como servicio de nombres/directorio para desacoplar la localización de recursos.",
      "Incorrecto. Eso es función de JPA.",
      "Incorrecto. El cifrado/hashing lo hacen JCA/Jakarta Security."
    ]
  },
  {
    id: "sim-21",
    topic: "Jakarta EE",
    question: "En JDBC, ¿por qué se recomienda `PreparedStatement` frente a `Statement` al construir consultas con datos del usuario?",
    options: [
      "Porque PreparedStatement no necesita conexión a la base de datos",
      "Porque precompila la consulta y parametriza los valores, evitando ataques de SQL Injection",
      "Porque devuelve siempre objetos JSON automáticamente",
      "Porque solo funciona con Hibernate"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Siempre requiere una Connection activa.",
      "Correcto. Separa la estructura SQL de los parámetros, bloqueando SQL Injection y mejorando rendimiento.",
      "Incorrecto. Devuelve un ResultSet.",
      "Incorrecto. PreparedStatement es nativo de JDBC estándar."
    ]
  },
  {
    id: "sim-22",
    topic: "Jakarta EE",
    question: "¿Qué archivo XML de configuración sitúa JPA en `META-INF/` para definir la unidad de persistencia, proveedor y conexión?",
    options: ["web.xml", "persistence.xml", "pom.xml", "appsettings.json"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. web.xml es el descriptor de despliegue de una aplicación web (Servlets).",
      "Correcto. META-INF/persistence.xml configura las persistence-unit de JPA.",
      "Incorrecto. pom.xml es el archivo de proyecto de Apache Maven.",
      "Incorrecto. appsettings.json es el archivo de configuración típico de ASP.NET Core."
    ]
  },
  {
    id: "sim-23",
    topic: ".NET",
    question: "En la plataforma .NET, ¿qué siglas corresponden al sistema común que define cómo se declaran y gestionan los tipos de datos entre todos los lenguajes .NET?",
    options: ["CLR", "CTS", "BCL", "JIT"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. CLR es el entorno de ejecución (Common Language Runtime).",
      "Correcto. CTS (Common Type System) unifica los tipos de datos entre C#, VB.NET, F#, etc.",
      "Incorrecto. BCL es la biblioteca de clases base.",
      "Incorrecto. JIT es el compilador Just-In-Time."
    ]
  },
  {
    id: "sim-24",
    topic: ".NET",
    question: "¿Qué contiene un ensamblado (Assembly `.dll` o `.exe`) compilado en .NET?",
    options: [
      "Código fuente C# sin compilar y archivos .class",
      "Código intermedio CIL/MSIL, metadatos de tipos y el manifiesto del ensamblado",
      "Únicamente código máquina nativo sin metadatos",
      "Solo archivos de configuración XML"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. .class pertenece a Java.",
      "Correcto. Un ensamblado .NET empaqueta CIL, metadatos y el manifiesto (versión, dependencias, identidad).",
      "Incorrecto. Los ensamblados gestionados llevan CIL y metadatos autodescriptivos.",
      "Incorrecto. Contiene código ejecutable intermedio, no solo XML."
    ]
  },
  {
    id: "sim-25",
    topic: ".NET",
    question: "¿Qué herramienta es el gestor oficial de paquetes y dependencias del ecosistema .NET?",
    options: ["Maven", "Gradle", "NuGet", "npm"],
    correctIndex: 2,
    optionExplanations: [
      "Incorrecto. Maven es del ecosistema Java.",
      "Incorrecto. Gradle es principalmente del ecosistema Java/JVM.",
      "Correcto. NuGet gestiona los paquetes (.nupkg) en .NET.",
      "Incorrecto. npm pertenece al ecosistema Node.js/JavaScript."
    ]
  },
  {
    id: "sim-26",
    topic: ".NET",
    question: "En ASP.NET Core, ¿qué nombre reciben los componentes encadenados que procesan cada petición y respuesta HTTP en un pipeline?",
    options: ["Servlets", "Middleware", "EJBs", "DataAdapters"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Servlets son de Jakarta EE.",
      "Correcto. El pipeline de ASP.NET Core se compone de Middleware (ej. UseRouting, UseAuthentication).",
      "Incorrecto. EJBs son componentes de negocio en Jakarta EE.",
      "Incorrecto. DataAdapter pertenece a ADO.NET."
    ]
  },
  {
    id: "sim-27",
    topic: ".NET",
    question: "En Entity Framework Core, ¿qué clase representa la sesión con la base de datos y expone las tablas mediante propiedades `DbSet<T>`?",
    options: ["EntityManager", "DbContext", "SqlDataReader", "IdentityStore"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. EntityManager es de JPA (Java).",
      "Correcto. DbContext coordina las consultas LINQ y el seguimiento de cambios en EF Core.",
      "Incorrecto. SqlDataReader es de ADO.NET en modo conectado.",
      "Incorrecto. IdentityStore es de Jakarta Security."
    ]
  },
  {
    id: "sim-28",
    topic: "Seguridad",
    question: "¿Cuál es la diferencia fundamental entre Autenticación y Autorización?",
    options: [
      "Autenticación verifica qué permisos tienes; Autorización verifica quién eres",
      "Autenticación verifica quién eres (identidad); Autorización verifica qué puedes hacer (permisos)",
      "Son exactamente el mismo proceso",
      "La autenticación solo existe en .NET y la autorización solo en Java"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Están invertidas.",
      "Correcto. Autenticación = identidad (login); Autorización = control de acceso/roles.",
      "Incorrecto. Son fases consecutivas y distintas.",
      "Incorrecto. Ambos conceptos son universales."
    ]
  },
  {
    id: "sim-29",
    topic: "Seguridad",
    question: "¿Qué ataque consiste en engañar al navegador de un usuario ya autenticado para que envíe una petición maliciosa no deseada aprovechando su cookie de sesión?",
    options: ["SQL Injection", "XSS (Cross-Site Scripting)", "CSRF (Cross-Site Request Forgery)", "Buffer Overflow"],
    correctIndex: 2,
    optionExplanations: [
      "Incorrecto. SQL Injection inyecta código SQL en consultas de base de datos.",
      "Incorrecto. XSS inyecta scripts maliciosos en páginas vistas por otros usuarios.",
      "Correcto. CSRF falsifica peticiones desde otro sitio aprovechando la sesión activa; se mitiga con tokens Anti-CSRF y SameSite.",
      "Incorrecto. Buffer Overflow es un desbordamiento de memoria típico de C/C++."
    ]
  },
  {
    id: "sim-30",
    topic: "Comparativa",
    question: "¿Cuál es la pareja de equivalencia correcta entre Jakarta EE y .NET?",
    options: [
      "CDI (@Inject) ↔ Entity Framework Core",
      "JPA (Hibernate) ↔ Entity Framework Core",
      "JAAS ↔ NuGet",
      "CLR ↔ JDBC"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. CDI equivale a la Inyección de Dependencias nativa de .NET.",
      "Correcto. Ambos son los ORM estándar de sus respectivos ecosistemas.",
      "Incorrecto. JAAS es seguridad (equivale a Identity); NuGet es gestor de paquetes (equivale a Maven).",
      "Incorrecto. CLR equivale a la JVM; JDBC equivale a ADO.NET."
    ]
  },
  {
    id: "sim-31",
    topic: "Fundamentos / Traza",
    question: "¿Qué valor se almacena en `double res = 7 / 2;` en Java, C o C#?",
    options: ["3.5", "3.0", "4.0", "Error de compilación"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Para obtener 3.5 al menos uno de los operandos debe ser decimal, p. ej. (double)7 / 2.",
      "Correcto. Primero se ejecuta la división entera 7 / 2 (= 3) y luego se promociona a double (3.0).",
      "Incorrecto. La división entera trunca, nunca redondea hacia arriba.",
      "Incorrecto. La conversión implícita de int a double es totalmente válida."
    ]
  },
  {
    id: "sim-32",
    topic: "Fundamentos / Traza",
    question: "Si `int x = 0;` y se evalúa `if (x != 0 && (10 / x > 1))`, ¿qué sucede en tiempo de ejecución?",
    options: [
      "Lanza ArithmeticException por división entre cero",
      "No lanza excepción y no entra en el if gracias a la evaluación en cortocircuito de &&",
      "Entra en el if porque 10 / 0 tiende a infinito",
      "No compila en Java ni en C#"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Eso pasaría con el operador & simple (sin cortocircuito), no con &&.",
      "Correcto. Como x != 0 ya es false, && aplica cortocircuito y jamás evalúa (10 / x > 1).",
      "Incorrecto. La condición es falsa y dividir int entre 0 lanzaría excepción si llegase a evaluarse.",
      "Incorrecto. Compila perfectamente."
    ]
  },
  {
    id: "sim-33",
    topic: "C",
    question: "En lenguaje C, dado `char s[] = \"TAI\";`, ¿qué devuelven `sizeof(s)` y `strlen(s)` respectivamente?",
    options: ["3 y 3", "4 y 3", "3 y 4", "4 y 4"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. sizeof cuenta también el byte del carácter nulo terminador '\\0'.",
      "Correcto. sizeof(s) mide el array completo en memoria (4 bytes: 'T','A','I','\\0'); strlen(s) cuenta caracteres hasta '\\0' sin incluirlo (3).",
      "Incorrecto. Están invertidos.",
      "Incorrecto. strlen nunca suma el carácter '\\0'."
    ]
  },
  {
    id: "sim-34",
    topic: "C",
    question: "En C, dado `int v[] = {10, 20, 30}; int *p = v;`, ¿a qué equivale la expresión `*(p + 2)`?",
    options: ["12", "20", "30", "Dirección de memoria de v[0] + 2 bytes"],
    correctIndex: 2,
    optionExplanations: [
      "Incorrecto. Eso sería (*p) + 2 = 10 + 2 = 12.",
      "Incorrecto. 20 corresponde a *(p + 1).",
      "Correcto. Por aritmética de punteros, *(p + 2) equivale exactamente a v[2], cuyo valor es 30.",
      "Incorrecto. Al llevar el operador * delante desreferencia el valor, y además avanza 2 * sizeof(int) bytes."
    ]
  },
  {
    id: "sim-35",
    topic: "C++",
    question: "¿Cuál es la diferencia por defecto entre `class` y `struct` en C++?",
    options: [
      "struct no puede tener métodos ni constructores en C++",
      "En class la visibilidad por defecto es private; en struct es public",
      "struct solo puede alojarse en el Heap y class solo en el Stack",
      "No existe struct en C++"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. En C++ (a diferencia de C) un struct sí puede tener métodos, constructores y herencia.",
      "Correcto. En C++ la única diferencia técnica entre class y struct es la visibilidad por defecto (private vs public).",
      "Incorrecto. Ambos pueden crearse tanto en Stack como en Heap.",
      "Incorrecto. C++ mantiene y amplía struct."
    ]
  },
  {
    id: "sim-36",
    topic: "POO / Java vs C#",
    question: "Traza de examen: En Java `class A { int n = 1; int f(){return 1;} } class B extends A { int n = 2; @Override int f(){return 2;} }`. Si hacemos `A obj = new B();`, ¿qué imprimen `obj.n` y `obj.f()`?",
    options: ["2 y 2", "1 y 2", "1 y 1", "2 y 1"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Los atributos en Java NO son polimórficos; se resuelven según el tipo de la referencia (A -> 1).",
      "Correcto. El atributo obj.n se enlaza estáticamente a A (1), mientras que el método obj.f() se enlaza dinámicamente a B (2).",
      "Incorrecto. El método f() está sobrescrito, por lo que ejecuta la versión de B.",
      "Incorrecto. Están al revés."
    ]
  },
  {
    id: "sim-37",
    topic: "POO / Java vs C#",
    question: "¿Qué diferencia existe respecto a las excepciones *Checked* entre Java y C#?",
    options: [
      "C# obliga a usar la cláusula throws en todos los métodos y Java no",
      "Java tiene excepciones Checked (obligatorio capturar o declarar con throws) y Unchecked; C# solo tiene Unchecked",
      "En Java no existen excepciones Unchecked",
      "En C# no existe el bloque finally"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. La palabra reservada throws ni siquiera existe en C#.",
      "Correcto. Java exige gestionar en compilación las Checked (ej. IOException, SQLException); C# prescindió de Checked exceptions.",
      "Incorrecto. RuntimeException y sus hijas (NullPointerException, etc.) son Unchecked en Java.",
      "Incorrecto. C# soporta try, catch, finally y using."
    ]
  },
  {
    id: "sim-38",
    topic: "POO / Java",
    question: "¿Por qué `ArrayList<int> lista = new ArrayList<>();` produce error de compilación en Java?",
    options: [
      "Porque ArrayList solo admite cadenas String",
      "Porque los Genéricos en Java no aceptan tipos primitivos directos; debe usarse la clase envoltorio `ArrayList<Integer>`",
      "Porque falta indicar el tamaño fijo entre paréntesis",
      "Porque ArrayList es una interfaz abstracta no instanciable"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Admite cualquier tipo de referencia.",
      "Correcto. Por el Type Erasure de Java, los parámetros genéricos exigen objetos (Integer, Double, Boolean), a diferencia de List<int> en C#.",
      "Incorrecto. ArrayList redimensiona su capacidad dinámicamente.",
      "Incorrecto. List es la interfaz; ArrayList es la clase concreta instanciable."
    ]
  },
  {
    id: "sim-39",
    topic: "Jakarta EE",
    question: "Respecto a la concurrencia en un Servlet estándar de Jakarta EE, ¿cuál es el comportamiento por defecto del contenedor web?",
    options: [
      "Crea un proceso del sistema operativo distinto por cada petición HTTP",
      "Mantiene una única instancia del Servlet y atiende cada petición concurrente en un hilo separado",
      "Bloquea todas las peticiones en fila para que solo entre un usuario por minuto",
      "Destruye el Servlet con destroy() al terminar cada petición doGet()"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Eso ocurría en el antiguo CGI, que los Servlets vinieron a superar.",
      "Correcto. Por eso los atributos de instancia en un Servlet NO son thread-safe para guardar datos de sesión de un usuario.",
      "Incorrecto. El contenedor usa un pool de hilos concurrentes.",
      "Incorrecto. destroy() solo se invoca al detener o replegar la aplicación."
    ]
  },
  {
    id: "sim-40",
    topic: "Jakarta EE",
    question: "En Jakarta Messaging (JMS), ¿qué diferencia existe entre el modelo *Queue* (Cola) y el modelo *Topic* (Tópico)?",
    options: [
      "Queue es publicar/suscribir (uno a muchos) y Topic es punto a punto (uno a uno)",
      "Queue es punto a punto (cada mensaje lo procesa un solo consumidor) y Topic es publicar/suscribir (entrega a todos los suscriptores)",
      "Queue solo permite texto y Topic solo permite archivos binarios",
      "Topic solo existe en ADO.NET"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Están intercambiados.",
      "Correcto. Queue reparte cada mensaje a un único receptor; Topic difunde copia del mensaje a todos los suscriptores.",
      "Incorrecto. Ambos admiten TextMessage, BytesMessage, ObjectMessage, etc.",
      "Incorrecto. Topic es un destino clásico de JMS."
    ]
  },
  {
    id: "sim-41",
    topic: "Jakarta EE",
    question: "En JPA (Jakarta Persistence), ¿cuál es la estrategia de carga (*FetchType*) por defecto para las relaciones `@ManyToOne` y `@OneToMany` respectivamente?",
    options: [
      "Ambas son EAGER por defecto",
      "@ManyToOne es EAGER y @OneToMany es LAZY",
      "@ManyToOne es LAZY y @OneToMany es EAGER",
      "Ambas son LAZY por defecto"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Las colecciones (@OneToMany / @ManyToMany) no se cargan de golpe por defecto para no agotar memoria.",
      "Correcto. Regla nemotécnica: las terminadas en '...ToOne' son EAGER por defecto; las terminadas en '...ToMany' son LAZY por defecto.",
      "Incorrecto. Está al revés.",
      "Incorrecto. @ManyToOne y @OneToOne son EAGER por defecto en la especificación JPA."
    ]
  },
  {
    id: "sim-42",
    topic: "Jakarta EE",
    question: "En una consulta JPQL de JPA, ¿sobre qué elementos se escribe el `SELECT` y el `FROM`?",
    options: [
      "Sobre los nombres físicos de las tablas y columnas de la base de datos",
      "Sobre el nombre de las clases Entidad (`@Entity`) y sus atributos Java",
      "Sobre archivos JSON almacenados en WEB-INF",
      "Únicamente sobre procedimientos almacenados PL/SQL"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Eso corresponde a una consulta SQL nativa (createNativeQuery).",
      "Correcto. JPQL es orientado a objetos: respeta mayúsculas/minúsculas de las clases Java y sus propiedades.",
      "Incorrecto. JPQL consulta el modelo de entidades persistentes.",
      "Incorrecto. JPQL es independiente del motor relacional subyacente."
    ]
  },
  {
    id: "sim-43",
    topic: ".NET",
    question: "En .NET, ¿cuál es la diferencia exacta entre CTS (*Common Type System*) y CLS (*Common Language Specification*)?",
    options: [
      "CTS es el compilador de C# y CLS el compilador de VB.NET",
      "CTS define todos los tipos soportados por el CLR; CLS es el conjunto mínimo de reglas para que componentes escritos en distintos lenguajes .NET interoperen",
      "CLS gestiona el Garbage Collector y CTS gestiona las peticiones HTTP",
      "Son dos nombres comerciales para la librería BCL"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. El compilador de C# y VB.NET es Roslyn.",
      "Correcto. CLS es un subconjunto del CTS pensado para garantizar interoperabilidad entre lenguajes (ej. evitar tipos sin signo no soportados por todos).",
      "Incorrecto. Ni el GC ni HTTP dependen de esas siglas.",
      "Incorrecto. La BCL es la biblioteca de clases estándar."
    ]
  },
  {
    id: "sim-44",
    topic: ".NET",
    question: "En ADO.NET, ¿qué método de `SqlCommand` es el más adecuado para ejecutar `SELECT COUNT(*) FROM Usuarios` y obtener directamente ese único valor?",
    options: ["ExecuteNonQuery()", "ExecuteScalar()", "ExecuteReader()", "Fill()"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. ExecuteNonQuery() se usa en INSERT, UPDATE o DELETE y devuelve el número de filas afectadas.",
      "Correcto. ExecuteScalar() ejecuta la consulta y devuelve únicamente la primera columna de la primera fila.",
      "Incorrecto. ExecuteReader() abre un cursor para recorrer múltiples filas y columnas.",
      "Incorrecto. Fill() es un método de DataAdapter, no de SqlCommand."
    ]
  },
  {
    id: "sim-45",
    topic: ".NET",
    question: "En Entity Framework Core, ¿qué efecto tiene encadenar `.AsNoTracking()` en una consulta LINQ?",
    options: [
      "Borra la tabla tras leer los registros",
      "Impide usar cláusulas Where u OrderBy",
      "Evita que el DbContext rastree cambios en las entidades devueltas, mejorando el rendimiento en consultas de solo lectura",
      "Desactiva el cifrado TLS con el servidor SQL"
    ],
    correctIndex: 2,
    optionExplanations: [
      "Incorrecto. Es una operación puramente de lectura.",
      "Incorrecto. Se combina libremente con Where, Select, OrderBy, etc.",
      "Correcto. Ideal en endpoints GET donde solo vas a serializar los datos sin modificarlos ni llamar a SaveChanges().",
      "Incorrecto. No afecta a la capa de red."
    ]
  },
  {
    id: "sim-46",
    topic: ".NET",
    question: "En el pipeline de `Program.cs` de ASP.NET Core, ¿en qué orden relativo deben registrarse los middlewares de seguridad?",
    options: [
      "Primero UseAuthorization() y después UseAuthentication()",
      "Primero UseAuthentication() y después UseAuthorization()",
      "Solo hace falta UseAuthorization(), porque incluye siempre el login",
      "Deben colocarse después de app.Run()"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. No se puede comprobar si el usuario tiene permisos antes de identificar quién es.",
      "Correcto. Primero UseRouting(), luego UseAuthentication() (identifica el Principal) y después UseAuthorization() (verifica políticas/roles).",
      "Incorrecto. Sin middleware de autenticación no se leen cookies ni tokens Bearer.",
      "Incorrecto. Nada colocado tras un middleware terminal como app.Run() llega a ejecutarse."
    ]
  },
  {
    id: "sim-47",
    topic: "Seguridad",
    question: "En una API REST protegida con seguridad estándar HTTP, ¿qué códigos de estado corresponden a 'No autenticado' y 'Autenticado pero sin permisos suficientes'?",
    options: [
      "400 y 500",
      "401 Unauthorized y 403 Forbidden",
      "403 Forbidden y 401 Unauthorized",
      "404 Not Found y 405 Method Not Allowed"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. 400 es petición mal formada y 500 error interno del servidor.",
      "Correcto. Pese a llamarse 'Unauthorized', 401 significa falta de credenciales válidas (autenticación); 403 significa acceso prohibido pese a estar identificado (autorización).",
      "Incorrecto. Están invertidos (trampa clásica de examen).",
      "Incorrecto. 404 es recurso inexistente y 405 verbo HTTP no permitido."
    ]
  },
  {
    id: "sim-48",
    topic: "Seguridad",
    question: "Sobre un token JWT firmado estándar (JWS: `header.payload.signature`), ¿qué afirmación es cierta?",
    options: [
      "El payload viaja cifrado con AES por defecto y nadie puede leer sus claims sin la clave privada",
      "El payload solo está codificado en Base64URL (es legible por cualquiera), pero la firma impide que sea modificado sin invalidarlo",
      "Requiere guardar la sesión en memoria RAM del servidor obligatoriamente",
      "Solo puede usarse en aplicaciones de escritorio C++"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Eso sería un JWE (JSON Web Encryption); un JWT firmado habitual (JWS) NO cifra el contenido.",
      "Correcto. Base64URL no es cifrado: aporta integridad/autenticidad gracias a la firma HMAC/RSA/ECDSA, pero nunca debes guardar secretos en claro en el payload.",
      "Incorrecto. Precisamente JWT permite autenticación stateless (sin estado en servidor).",
      "Incorrecto. Es un estándar abierto (RFC 7519) usado sobre todo en web y microservicios."
    ]
  },
  {
    id: "sim-49",
    topic: "Seguridad",
    question: "¿Qué atributo de una cookie de sesión impide que un script malicioso inyectado mediante XSS pueda leerla desde `document.cookie`?",
    options: ["Secure", "HttpOnly", "Domain", "Max-Age"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Secure garantiza que la cookie solo viaje sobre conexiones cifradas HTTPS.",
      "Correcto. HttpOnly bloquea el acceso a la cookie desde APIs de JavaScript en el navegador, mitigando el robo de sesión vía XSS.",
      "Incorrecto. Domain define a qué dominios se envía la cookie.",
      "Incorrecto. Max-Age fija el tiempo de expiración en segundos."
    ]
  },
  {
    id: "sim-50",
    topic: "Comparativa",
    question: "¿Cuál de las siguientes ternas relaciona correctamente [Servidor Web nativo .NET | Contenedor Web Java | Servidor Jakarta EE Completo]?",
    options: [
      "WildFly | Kestrel | Apache Tomcat",
      "Kestrel | Apache Tomcat | WildFly (o Payara/GlassFish)",
      "IIS | Hibernate | NuGet",
      "Apache Maven | Jetty | Entity Framework"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. WildFly es Jakarta EE y Kestrel es de .NET.",
      "Correcto. Kestrel es el servidor web multiplataforma de ASP.NET Core; Tomcat es contenedor de Servlets; WildFly/Payara/GlassFish implementan Jakarta EE completo.",
      "Incorrecto. Hibernate es un ORM y NuGet un gestor de paquetes.",
      "Incorrecto. Maven es construcción/paquetes y Entity Framework es un ORM."
    ]
  },
  {
    id: "sim-51",
    topic: "Jakarta EE",
    question: "¿Qué componente de Jakarta EE permite interceptar peticiones y respuestas HTTP antes y después de llegar a un Servlet (equivalente al Middleware de .NET)?",
    options: ["Jakarta Filter (@WebFilter / doFilter)", "EntityManager", "Message-Driven Bean", "PersistenceUnit"],
    correctIndex: 0,
    optionExplanations: [
      "Correcto. Los Servlet Filters forman una cadena (FilterChain) para tareas transversales como logs, CORS, compresión o seguridad.",
      "Incorrecto. EntityManager gestiona persistencia JPA.",
      "Incorrecto. MDB procesa mensajes asíncronos JMS.",
      "Incorrecto. PersistenceUnit configura la conexión JPA."
    ]
  },
  {
    id: "sim-52",
    topic: "Jakarta EE",
    question: "En el ecosistema de Servicios Web, ¿qué tecnología utiliza obligatoriamente mensajes XML con estructura `<Envelope>` y describe su contrato mediante un archivo WSDL?",
    options: ["REST con JSON-B", "SOAP (implementado en Jakarta EE con JAX-WS)", "gRPC con Protocol Buffers", "GraphQL"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. REST es un estilo arquitectónico que usa habitualmente JSON y OpenAPI, no SOAP Envelope.",
      "Correcto. SOAP encapsula mensajes XML (Envelope, Header, Body) descritos por WSDL; su API en Jakarta EE es JAX-WS.",
      "Incorrecto. gRPC usa HTTP/2 y formato binario Protobuf.",
      "Incorrecto. GraphQL es un lenguaje de consultas para APIs sobre JSON."
    ]
  },
  {
    id: "sim-53",
    topic: "Jakarta EE / .NET",
    question: "En diseño de APIs REST sobre HTTP, ¿cuál de los siguientes verbos NO es idempotente por especificación?",
    options: ["GET", "PUT", "DELETE", "POST"],
    correctIndex: 3,
    optionExplanations: [
      "Incorrecto. GET es seguro e idempotente (leer varias veces no altera el estado).",
      "Incorrecto. PUT reemplaza el recurso completo; repetirlo deja el mismo estado final (idempotente).",
      "Incorrecto. DELETE borra el recurso; repetirlo mantiene el recurso borrado (idempotente).",
      "Correcto. POST suele crear un nuevo recurso o disparar un proceso en cada llamada, por lo que repetirlo crea duplicados (NO es idempotente)."
    ]
  },
  {
    id: "sim-54",
    topic: "Jakarta EE",
    question: "¿Cuál es la diferencia entre Jakarta JSON-B y Jakarta JSON-P?",
    options: [
      "JSON-B sirve para bases de datos relacionales y JSON-P para colas JMS",
      "JSON-B realiza mapeo automático entre objetos Java y JSON; JSON-P procesa JSON a bajo nivel (árbol/streaming)",
      "JSON-P es exclusivo de C# y JSON-B exclusivo de C++",
      "Ambos son protocolos binarios sustitutos de TCP"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Ninguno es un motor de base de datos ni de mensajería.",
      "Correcto. JSON-B (Binding) serializa/deserializa POJOs automáticamente; JSON-P (Processing) manipula estructuras JsonObject/JsonParser.",
      "Incorrecto. Ambos forman parte de Jakarta EE.",
      "Incorrecto. Trabajan sobre texto JSON en capa de aplicación."
    ]
  },
  {
    id: "sim-55",
    topic: "Persistencia / ACID",
    question: "¿Qué fenómeno anómalo ocurre cuando una transacción T1 lee datos modificados por otra transacción T2 que todavía NO ha hecho COMMIT y que finalmente hace ROLLBACK?",
    options: ["Phantom Read (Lectura fantasma)", "Dirty Read (Lectura sucia)", "Deadlock (Interbloqueo)", "Boxing"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Phantom Read ocurre cuando aparecen nuevas filas insertadas y confirmadas por otra transacción al repetir una consulta de rango.",
      "Correcto. Leer cambios no confirmados (uncommitted) se denomina Dirty Read y se evita subiendo al menos a Read Committed.",
      "Incorrecto. Deadlock es un bloqueo mutuo entre transacciones esperando recursos.",
      "Incorrecto. Boxing es conversión de tipo valor a referencia en memoria."
    ]
  },
  {
    id: "sim-56",
    topic: "Persistencia / ACID",
    question: "De los 4 niveles de aislamiento estándar SQL, ¿cuál es el más estricto y el único que garantiza evitar Dirty Reads, Non-Repeatable Reads y Phantom Reads?",
    options: ["Read Uncommitted", "Read Committed", "Repeatable Read", "Serializable"],
    correctIndex: 3,
    optionExplanations: [
      "Incorrecto. Es el más permisivo y sufre las tres anomalías.",
      "Incorrecto. Solo evita Dirty Reads.",
      "Incorrecto. Evita Dirty Reads y Non-Repeatable Reads, pero según el estándar SQL aún permite Phantom Reads.",
      "Correcto. Serializable ofrece el mayor aislamiento (equivalente a ejecución serie), evitando las tres anomalías a costa de menor concurrencia."
    ]
  },
  {
    id: "sim-57",
    topic: ".NET",
    question: "En el recolector de basura (Garbage Collector) del CLR de .NET, ¿en qué generación se alojan inicialmente los objetos pequeños recién creados con `new`?",
    options: ["Generación 2", "Generación 0", "Large Object Heap (LOH)", "Pila de llamadas (Stack)"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. A Generación 2 llegan los objetos longevos que han sobrevivido a varias recolecciones.",
      "Correcto. Los objetos jóvenes nacen en Generación 0 (la que se limpia con mayor frecuencia y rapidez).",
      "Incorrecto. El LOH se reserva para objetos muy grandes (≥ 85.000 bytes).",
      "Incorrecto. Las instancias de clases creadas con new viven en el Heap gestionado."
    ]
  },
  {
    id: "sim-58",
    topic: ".NET",
    question: "En C#, ¿qué diferencia fundamental tiene un `struct` frente a una `class`?",
    options: [
      "struct es un Tipo por Valor (suele alojarse en el Stack y copiarse por valor) y class es un Tipo por Referencia (vive en el Heap)",
      "struct permite herencia múltiple de clases y class no",
      "class no puede tener métodos y struct sí",
      "Son 100% idénticos salvo la visibilidad por defecto, igual que en C++"
    ],
    correctIndex: 0,
    optionExplanations: [
      "Correcto. Gran diferencia entre C++ y C#: en C#, struct es un Value Type ligero sin herencia de clases.",
      "Incorrecto. Un struct en C# ni siquiera puede heredar de otro struct o class (solo implementar interfaces).",
      "Incorrecto. Ambos pueden tener métodos, propiedades y constructores.",
      "Incorrecto. Esa regla aplica a C++, NO a C#."
    ]
  },
  {
    id: "sim-59",
    topic: ".NET / Java",
    question: "¿Para qué se utilizan la sentencia `using` en C# (`IDisposable`) y `try-with-resources` en Java (`AutoCloseable`)?",
    options: [
      "Para importar estilos CSS en páginas web",
      "Para garantizar el cierre determinista e inmediato de recursos externos (conexiones BD, ficheros, sockets) al salir del bloque",
      "Para desactivar el Garbage Collector en toda la aplicación",
      "Para convertir código Java automáticamente en C#"
    ],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. No tiene relación con hojas de estilo.",
      "Correcto. Como el GC no libera al instante conexiones o descriptores de archivo, using / try-with-resources invocan Dispose() / close() automáticamente aunque ocurra una excepción.",
      "Incorrecto. El GC sigue gestionando la memoria RAM normalmente.",
      "Incorrecto. No realiza traducción entre lenguajes."
    ]
  },
  {
    id: "sim-60",
    topic: "Java / JVM",
    question: "Desde Java 8, ¿cómo se llama la región de memoria nativa que sustituyó al antiguo *PermGen* para almacenar los metadatos de las clases cargadas por la JVM?",
    options: ["Eden", "Metaspace", "Large Object Heap", "DataSet"],
    correctIndex: 1,
    optionExplanations: [
      "Incorrecto. Eden forma parte de la Young Generation del Heap para objetos nuevos.",
      "Correcto. Metaspace reemplazó a PermGen desde Java 8 usando memoria nativa redimensionable dinámicamente.",
      "Incorrecto. LOH es propio del CLR de .NET.",
      "Incorrecto. DataSet es un componente de ADO.NET."
    ]
  }
];

window.SUPUESTOS_PRACTICOS = [
  {
    id: "sup-jakarta",
    badge: "SUPUESTO OFICIAL 1 · JAKARTA EE",
    title: "Gestión de Expedientes Electrónicos (REST + CDI + JPA + Seguridad)",
    intro:
      "Lee sin agobiarte este código típico de 2º ejercicio de oposición. Pulsa '🗣️ Traducir a español' si quieres ver qué significa cada línea antes de responder las 5 preguntas encadenadas.",
    filename: "ExpedienteResource.java",
    code: `package gob.sede.api;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import jakarta.annotation.security.RolesAllowed;
import jakarta.validation.Valid;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.*;
import jakarta.persistence.*;

@Path("/expedientes")
@Produces(MediaType.APPLICATION_JSON)
public class ExpedienteResource {

    @PersistenceContext
    private EntityManager em;

    @Inject
    private NotificadorJMS notificador;

    @POST
    @Transactional
    @RolesAllowed("TRAMITADOR")
    public Response crear(@Valid Expediente entidad) {
        em.persist(entidad);
        notificador.enviarAviso(entidad.getCodigo());
        return Response.status(Response.Status.CREATED).entity(entidad).build();
    }
}`,
    questions: [
      {
        id: "sup1-q1",
        question: "1. ¿En qué paquete están los imports (`jakarta.*`) y qué implica sobre la versión mínima de la plataforma?",
        options: [
          "Implica Java EE 5 sobre Apache Tomcat 7",
          "Implica Jakarta EE 9 o superior (tras el cambio de javax.* a jakarta.*)",
          "Implica que se ejecuta sobre el CLR de .NET",
          "Implica que es código C++ compilado con GCC"
        ],
        correctIndex: 1,
        optionExplanations: [
          "Incorrecto. Java EE 5 usaba javax.*.",
          "Correcto. El espacio de nombres jakarta.* entró en vigor a partir de Jakarta EE 9.",
          "Incorrecto. Es código Java empresarial para la JVM.",
          "Incorrecto. No es C++."
        ]
      },
      {
        id: "sup1-q2",
        question: "2. Si queremos desplegar este código tal cual (usando `@PersistenceContext`, `@Transactional`, `@Inject` y JMS) sin añadir librerías externas manuales, ¿qué servidor elegimos?",
        options: [
          "Un contenedor web básico como Apache Tomcat pelado",
          "Un servidor de aplicaciones Jakarta EE completo como WildFly, Payara o GlassFish",
          "Únicamente Internet Information Services (IIS)",
          "No necesita servidor porque el navegador ejecuta archivos .java"
        ],
        correctIndex: 1,
        optionExplanations: [
          "Incorrecto. Tomcat básico es solo contenedor de Servlets/JSP; no trae JPA, JTA ni JMS integrados.",
          "Correcto. WildFly, Payara, GlassFish u Open Liberty implementan Jakarta EE Platform completo.",
          "Incorrecto. IIS es el servidor web de Windows orientado a .NET.",
          "Incorrecto. El navegador no ejecuta clases Java de servidor."
        ]
      },
      {
        id: "sup1-q3",
        question: "3. Un ciudadano autenticado con el rol `CIUDADANO` (pero NO `TRAMITADOR`) envía un `POST /expedientes`. ¿Qué código HTTP devolverá el servidor gracias a `@RolesAllowed(\"TRAMITADOR\")`?",
        options: ["201 Created", "401 Unauthorized", "403 Forbidden", "500 Internal Server Error"],
        correctIndex: 2,
        optionExplanations: [
          "Incorrecto. 201 solo se devuelve si entra al método y crea el expediente.",
          "Incorrecto. 401 se devuelve cuando el usuario NO está autenticado.",
          "Correcto. Como sí está autenticado pero carece del rol exigido, falla la autorización -> 403 Forbidden.",
          "Incorrecto. No es un fallo interno del servidor, sino un bloqueo de seguridad."
        ]
      },
      {
        id: "sup1-q4",
        question: "4. ¿Qué ocurre si `em.persist(entidad)` funciona, pero en la línea siguiente `notificador.enviarAviso(...)` lanza una `RuntimeException`?",
        options: [
          "El expediente se queda guardado a medias en la base de datos",
          "Gracias a @Transactional, se ejecuta un ROLLBACK automático y no se guarda el expediente",
          "Se borra toda la tabla de expedientes",
          "El método devuelve igualmente 201 Created"
        ],
        correctIndex: 1,
        optionExplanations: [
          "Incorrecto. Rompería la Atomicidad ACID.",
          "Correcto. En @Transactional cualquier RuntimeException no capturada marca la transacción para Rollback automático.",
          "Incorrecto. Solo deshace la inserción de esa transacción concreta.",
          "Incorrecto. Se interrumpe la ejecución normal y no llega al return."
        ]
      },
      {
        id: "sup1-q5",
        question: "5. ¿Qué función cumple `@Valid` delante del parámetro `Expediente entidad`?",
        options: [
          "Cifra el objeto con AES-256",
          "Dispara automáticamente Jakarta Bean Validation (@NotNull, @Size...) antes de entrar al método, devolviendo 400 Bad Request si falla",
          "Convierte el método en estático",
          "Ejecuta una consulta SQL DELETE"
        ],
        correctIndex: 1,
        optionExplanations: [
          "Incorrecto. No realiza cifrado criptográfico.",
          "Correcto. @Valid valida las restricciones declarativas del objeto recibido en el cuerpo JSON.",
          "Incorrecto. No altera los modificadores del método.",
          "Incorrecto. No ejecuta borrados."
        ]
      }
    ]
  },
  {
    id: "sup-dotnet",
    badge: "SUPUESTO OFICIAL 2 · PLATAFORMA .NET",
    title: "API de Nóminas en ASP.NET Core + EF Core + Seguridad",
    intro:
      "Analiza este controlador en C# (.NET 8) equivalente al mundo empresarial Microsoft. Fíjate en los corchetes `[...]` (atributos en C#, primos hermanos de las `@anotaciones` de Java).",
    filename: "NominasController.cs",
    code: `using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/nominas")]
[Authorize(Roles = "RRHH")]
public class NominasController : ControllerBase {

    private readonly PortalDbContext _db;

    public NominasController(PortalDbContext db) {
        _db = db;
    }

    [HttpGet("{anio:int}")]
    public async Task<IActionResult> ListarPorAnio(int anio) {
        var lista = await _db.Nominas
            .AsNoTracking()
            .Where(n => n.Anio == anio && n.Importe > 0)
            .ToListAsync();
        return Ok(lista);
    }
}`,
    questions: [
      {
        id: "sup2-q1",
        question: "1. ¿Cómo recibe `NominasController` la instancia de `PortalDbContext` en su constructor y con qué ciclo de vida se registra típicamente un `DbContext` en ASP.NET Core?",
        options: [
          "Mediante JNDI y ciclo AddStatic",
          "Mediante Inyección de Dependencias nativa por constructor, registrada habitualmente como Scoped (1 por petición HTTP)",
          "Creándola manualmente con malloc() dentro de ListarPorAnio",
          "Leyéndola de una cookie en el navegador"
        ],
        correctIndex: 1,
        optionExplanations: [
          "Incorrecto. JNDI es de Jakarta EE y AddStatic no existe.",
          "Correcto. builder.Services.AddDbContext<PortalDbContext>() lo registra por defecto con ciclo de vida Scoped.",
          "Incorrecto. malloc es de C y aquí se inyecta por constructor.",
          "Incorrecto. Un contexto de base de datos vive exclusivamente en el servidor."
        ]
      },
      {
        id: "sup2-q2",
        question: "2. ¿Qué tecnología se está utilizando en `.Where(n => n.Anio == anio && n.Importe > 0)` y es vulnerable a SQL Injection el parámetro `anio`?",
        options: [
          "Usa JPQL y es vulnerable a SQL Injection",
          "Usa LINQ sobre Entity Framework Core con expresión lambda (`=>`), que genera SQL parametrizado seguro frente a SQL Injection",
          "Usa ADO.NET DataSet desconectado sin consultas SQL",
          "Usa punteros de C++"
        ],
        correctIndex: 1,
        optionExplanations: [
          "Incorrecto. JPQL es de Java/JPA.",
          "Correcto. EF Core traduce el árbol de expresión LINQ a SQL parametrizado (@p0) de forma segura.",
          "Incorrecto. _db es un DbContext de EF Core, no un DataSet.",
          "Incorrecto. Es una expresión lambda `=>` en C#."
        ]
      },
      {
        id: "sup2-q3",
        question: "3. ¿Por qué el desarrollador ha añadido `.AsNoTracking()` en este endpoint `[HttpGet]`?",
        options: [
          "Para borrar los registros después de enviarlos",
          "Porque solo va a leer y devolver la lista en JSON sin modificar entidades, ahorrando memoria y CPU al no activar el seguimiento de cambios",
          "Para obligar a usar el protocolo SOAP",
          "Para desactivar el atributo [Authorize]"
        ],
        correctIndex: 1,
        optionExplanations: [
          "Incorrecto. No borra ningún dato.",
          "Correcto. En consultas GET de solo lectura, AsNoTracking() evita el coste del Change Tracker del DbContext.",
          "Incorrecto. El controlador devuelve JSON REST con Ok(lista).",
          "Incorrecto. No afecta en absoluto a la seguridad."
        ]
      },
      {
        id: "sup2-q4",
        question: "4. Al compilar este proyecto con `dotnet build`, ¿a qué formato intermedio se traduce el código C# y qué motor lo ejecutará en Linux o Windows?",
        options: [
          "A Bytecode (.class) ejecutado por la JVM",
          "A CIL / MSIL dentro de un ensamblado (.dll) ejecutado por el CLR",
          "A un archivo .war desplegado en GlassFish",
          "No se compila, el navegador interpreta C# directamente del servidor"
        ],
        correctIndex: 1,
        optionExplanations: [
          "Incorrecto. Eso corresponde a Java.",
          "Correcto. Roslyn genera CIL + metadatos + manifiesto en un .dll que el CLR compila con JIT a nativo.",
          "Incorrecto. .war y GlassFish son de Jakarta EE.",
          "Incorrecto. Se compila a CIL en el backend (sobre Kestrel)."
        ]
      },
      {
        id: "sup2-q5",
        question: "5. En `NominasController : ControllerBase`, ¿qué significa el símbolo `:` en C# y cuál es su equivalente en Java?",
        options: [
          "Significa comentario de línea; equivale a // en Java",
          "Significa herencia (o implementación de interfaz); equivale a `extends` (o `implements`) en Java",
          "Significa puntero a memoria; equivale a * en C",
          "Significa fin de instrucción; equivale a ;"
        ],
        correctIndex: 1,
        optionExplanations: [
          "Incorrecto. Los comentarios siguen siendo // en ambos.",
          "Correcto. En C# el símbolo ':' unifica tanto 'extends' como 'implements' de Java.",
          "Incorrecto. No es un puntero.",
          "Incorrecto. El fin de instrucción en C# también es ';'."
        ]
      }
    ]
  }
];
