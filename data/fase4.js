window.CURRICULUM.push(
  {
    id: "f4-1-ecosistema-java-jakarta",
    module: "Fase 4: Jakarta EE y .NET",
    langLabel: "Java / Jakarta EE",
    title: "4.1 Ecosistema Java: JDK, JRE, JVM y Jakarta EE",
    analogy:
      "En 1 frase fácil: La **JVM** es el intérprete que entiende Java, el **JRE** es la sala para ejecutar programas y el **JDK** es el taller completo con herramientas para programar.",
    explanation:
      "En Java hay una muñeca rusa muy fácil: **JVM** (ejecuta el Bytecode `.class`) va dentro del **JRE** (para abrir apps Java), y el JRE va dentro del **JDK** (trae además `javac` para programar). En empresas, el antiguo **Java EE** pasó a llamarse **Jakarta EE** bajo Eclipse Foundation, y por eso todos los paquetes cambiaron de `javax.*` a **`jakarta.*`**.",
    points: 20,
    quiz: {
      question: "¿Cuál fue el cambio técnico más preguntado en la transición de Java EE a Jakarta EE 9+?",
      options: [
        "Se eliminó la JVM para compilar directamente a código máquina nativo",
        "El cambio del paquete base javax.* a jakarta.*",
        "Se sustituyó el lenguaje Java por C# en los servidores",
        "Los archivos .class pasaron a llamarse .dll"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Incorrecto. Jakarta EE sigue ejecutándose sobre la JVM usando bytecode.",
        "Correcto. Por motivos de marca registrada de Oracle, Eclipse Foundation renombró los paquetes javax.* a jakarta.*.",
        "Incorrecto. C# pertenece al ecosistema .NET; Jakarta EE es Java empresarial.",
        "Incorrecto. Los .dll son ensamblados de .NET/Windows, no bytecode de Java."
      ],
      successMsg: "¡Exacto! javax.* → jakarta.* y JDK ⊃ JRE ⊃ JVM son fijos de examen."
    },
    practice: {
      prompt:
        "Actualiza este Servlet legado de Java EE a Jakarta EE 9+ cambiando los imports de javax.* a jakarta.* y completa el tipo de retorno de main.",
      starterCode:
        "import javax.servlet.http.HttpServlet;\nimport javax.servlet.annotation.WebServlet;\n\n@WebServlet(\"/hola\")\npublic class HolaServlet extends HttpServlet {\n  // Servlet Jakarta EE\n}",
      hint: "Sustituye los dos 'javax.servlet' por 'jakarta.servlet'.",
      validate(code) {
        if (/javax\.servlet/.test(code)) {
          return {
            ok: false,
            message: "Aún queda algún paquete 'javax.servlet'. Cámbialo a 'jakarta.servlet'."
          };
        }
        if (/jakarta\.servlet\.http\.HttpServlet/.test(code) && /jakarta\.servlet\.annotation\.WebServlet/.test(code)) {
          return {
            ok: true,
            output: "[javac] Compilación a Bytecode (.class) OK\n[JVM] Paquetes jakarta.servlet.* cargados correctamente.",
            message: "¡Perfecto! Has migrado el código al espacio de nombres oficial de Jakarta EE."
          };
        }
        return {
          ok: false,
          message: "Asegúrate de importar jakarta.servlet.http.HttpServlet y jakarta.servlet.annotation.WebServlet."
        };
      }
    }
  },
  {
    id: "f4-2-arquitectura-contenedores",
    module: "Fase 4: Jakarta EE y .NET",
    langLabel: "Jakarta EE",
    title: "4.2 Arquitectura multicapa y Contenedores Jakarta EE",
    analogy:
      "En 1 frase fácil: Un **Contenedor Web** (Tomcat) es una cafetería que sirve pedidos web rápidos; un **Servidor de Aplicaciones** (WildFly) es un hotel de 5 estrellas con cocina, mensajería y seguridad todo en uno.",
    explanation:
      "Una aplicación Jakarta EE se organiza como un restaurante en 4 capas: **Cliente** (tu navegador) → **Web** (el camarero: Servlets/REST) → **Negocio** (la cocina: EJB/CDI) → **Datos** (la despensa: base de datos). **Tomcat** y **Jetty** solo cubren la parte Web; **WildFly, Payara y GlassFish** son servidores completos.",
    points: 20,
    quiz: {
      question: "¿Cuál de los siguientes es únicamente un Contenedor Web y NO un Servidor de Aplicaciones Jakarta EE completo?",
      options: [
        "WildFly",
        "GlassFish",
        "Apache Tomcat",
        "Payara Server"
      ],
      correctIndex: 2,
      optionExplanations: [
        "Incorrecto. WildFly (antes JBoss) es un servidor de aplicaciones completo Jakarta EE.",
        "Incorrecto. GlassFish es la implementación de referencia completa de Jakarta EE.",
        "Correcto. Apache Tomcat es un contenedor de Servlets/JSP (capa web), no incluye EJB ni JMS nativos.",
        "Incorrecto. Payara Server (derivado de GlassFish) es un servidor de aplicaciones completo."
      ],
      successMsg: "¡Bien visto! Tomcat = Contenedor Web; WildFly/GlassFish/Payara = Servidores de Aplicaciones."
    },
    practice: {
      prompt:
        "Completa el descriptor de arquitectura asignando 'web' al contenedor Tomcat y 'full' al servidor WildFly.",
      starterCode:
        "const servidores = {\n  tomcat: \"\",\n  wildfly: \"\"\n};",
      hint: "Escribe \"web\" para tomcat y \"full\" para wildfly.",
      validate(code) {
        const okTomcat = /tomcat\s*:\s*["']web["']/i.test(code);
        const okWildfly = /wildfly\s*:\s*["']full["']/i.test(code);
        if (okTomcat && okWildfly) {
          return {
            ok: true,
            output: "Tomcat -> Contenedor Web (Servlets/JSP)\nWildFly -> Servidor Jakarta EE Full (Web + EJB + JMS + JTA)",
            message: "¡Correcto! Distingues perfectamente entre contenedor web y servidor completo."
          };
        }
        return {
          ok: false,
          message: "Asigna \"web\" a tomcat y \"full\" a wildfly dentro de las comillas."
        };
      }
    }
  },
  {
    id: "f4-3-componentes-empaquetado",
    module: "Fase 4: Jakarta EE y .NET",
    langLabel: "Jakarta EE",
    title: "4.3 Componentes Jakarta EE y empaquetado (.jar, .war, .ear)",
    analogy:
      "En 1 frase fácil: Un **`.jar`** es una caja de piezas sueltas, un **`.war`** es una tienda lista para abrir al público web y un **`.ear`** es un centro comercial entero.",
    explanation:
      "Para no marearte con las siglas de Jakarta EE, piensa en qué hace cada pieza: **Servlet** atiende peticiones web (`init` → `service` → `destroy`), **CDI** (`@Inject`) te entrega piezas listas sin crearlas a mano, **EJB** lleva las reglas de negocio (y **MDB** escucha mensajes en segundo plano), **JMS** son colas de recados, **JNDI** es la guía telefónica de recursos y **JAX-RS** (`@Path`, `@GET`) crea APIs REST.",
    points: 25,
    quiz: {
      question: "¿Qué tipo de EJB se utiliza para procesar mensajes asíncronos procedentes de una cola JMS?",
      options: [
        "Stateless Session Bean",
        "Stateful Session Bean",
        "Message-Driven Bean (MDB)",
        "Singleton Session Bean"
      ],
      correctIndex: 2,
      optionExplanations: [
        "Incorrecto. Stateless atiende peticiones síncronas sin recordar al cliente entre llamadas.",
        "Incorrecto. Stateful mantiene el estado conversacional síncrono con un cliente.",
        "Correcto. Los MDB (Message-Driven Beans) escuchan colas o tópicos JMS de forma asíncrona.",
        "Incorrecto. Singleton comparte una única instancia global en la aplicación."
      ],
      successMsg: "¡Clavado! MDB + JMS = procesamiento asíncrono."
    },
    practice: {
      prompt:
        "Completa este endpoint Jakarta REST (JAX-RS) inyectando el servicio con @Inject y exponiendo la ruta HTTP GET.",
      starterCode:
        "@Path(\"/usuarios\")\npublic class UsuarioResource {\n  // 1. Añade la anotación CDI para inyectar:\n  UsuarioService service;\n\n  // 2. Añade la anotación JAX-RS para método GET:\n  public String listar() {\n    return service.obtenerTodos();\n  }\n}",
      hint: "Usa @Inject encima de 'UsuarioService service;' y @GET encima de 'public String listar()'.",
      validate(code) {
        if (!/@Inject/.test(code)) {
          return { ok: false, message: "Falta @Inject de CDI sobre el campo service." };
        }
        if (!/@GET/.test(code)) {
          return { ok: false, message: "Falta @GET de JAX-RS sobre el método listar()." };
        }
        return {
          ok: true,
          output: "[WAR] Desplegado /usuarios [GET] con CDI @Inject activo.",
          message: "¡Excelente! Combinas JAX-RS y CDI como pide Jakarta EE."
        };
      }
    }
  },
  {
    id: "f4-4-arquitectura-dotnet",
    module: "Fase 4: Jakarta EE y .NET",
    langLabel: "Plataforma .NET",
    title: "4.4 Arquitectura .NET: CLR, CIL, JIT, CTS, CLS y BCL",
    analogy:
      "En 1 frase fácil: **.NET** es una fábrica políglota: distintos lenguajes (`C#`, `F#`, `VB.NET`) se traducen al mismo idioma intermedio (**CIL**) y un motor común (**CLR**) los hace funcionar en cualquier sistema.",
    explanation:
      "Al principio existía `.NET Framework` (solo Windows); hoy todo está unificado en **`.NET`** (funciona en Windows, Linux y macOS). Memoriza las 4 siglas rey: **CIL** es el código intermedio dentro del `.dll`, **CLR** es la máquina virtual que lo ejecuta, **JIT** es el turbo que traduce a ceros y unos, y **CTS/CLS** son las reglas para que varios lenguajes se entiendan entre sí.",
    points: 25,
    quiz: {
      question: "En la arquitectura .NET, ¿qué componente traduce el código intermedio CIL/MSIL a código máquina nativo en tiempo de ejecución?",
      options: [
        "El CTS (Common Type System)",
        "El compilador JIT (Just-In-Time) dentro del CLR",
        "La BCL (Base Class Library)",
        "El manifiesto del ensamblado"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Incorrecto. El CTS define cómo se representan y comparten los tipos de datos entre lenguajes.",
        "Correcto. El compilador JIT del CLR convierte el CIL en instrucciones nativas de la CPU al ejecutarse.",
        "Incorrecto. La BCL es la biblioteca de clases base (colecciones, archivos, red, etc.).",
        "Incorrecto. El manifiesto describe la identidad, versión y dependencias del ensamblado (.dll/.exe)."
      ],
      successMsg: "¡Correcto! Roslyn compila a CIL, y el JIT dentro del CLR lo pasa a nativo."
    },
    practice: {
      prompt:
        "Completa el mapa de siglas .NET asociando 'CLR', 'CIL' y 'CTS' a su función exacta.",
      starterCode:
        "const dotnet = {\n  motorEjecucion: \"\",\n  codigoIntermedio: \"\",\n  sistemaTiposComun: \"\"\n};",
      hint: "Usa exactamente \"CLR\", \"CIL\" y \"CTS\".",
      validate(code) {
        const ok1 = /motorEjecucion\s*:\s*["']CLR["']/i.test(code);
        const ok2 = /codigoIntermedio\s*:\s*["'](CIL|MSIL)["']/i.test(code);
        const ok3 = /sistemaTiposComun\s*:\s*["']CTS["']/i.test(code);
        if (ok1 && ok2 && ok3) {
          return {
            ok: true,
            output: "Assembly (.dll) [CIL + Metadatos + Manifiesto] -> CLR (JIT + GC + CTS) -> CPU Nativa",
            message: "¡Dominado! Esas siglas caen en casi todos los exámenes."
          };
        }
        return {
          ok: false,
          message: "Rellena los tres valores con \"CLR\", \"CIL\" y \"CTS\"."
        };
      }
    }
  },
  {
    id: "f4-5-elementos-web-dotnet",
    module: "Fase 4: Jakarta EE y .NET",
    langLabel: "C# / ASP.NET Core",
    title: "4.5 Lenguajes .NET, NuGet y ASP.NET Core",
    analogy:
      "En 1 frase fácil: **NuGet** es la tienda de piezas oficiales de .NET, y **ASP.NET Core** es una cadena de montaje donde cada visita web pasa por filtros en orden (**Middleware**).",
    explanation:
      "En .NET descargas librerías con **NuGet** y montas webs con **ASP.NET Core** (que corre sobre el servidor **Kestrel**). Lo más preguntado en el examen son los 3 tiempos de vida al inyectar piezas: **`AddTransient`** (una nueva cada vez), **`AddScoped`** (una por cada petición HTTP) y **`AddSingleton`** (una sola compartida para siempre).",
    points: 20,
    quiz: {
      question: "En ASP.NET Core, ¿qué ciclo de vida de Inyección de Dependencias crea UNA instancia nueva por cada petición HTTP?",
      options: [
        "AddSingleton",
        "AddTransient",
        "AddScoped",
        "AddStatic"
      ],
      correctIndex: 2,
      optionExplanations: [
        "Incorrecto. AddSingleton crea una única instancia compartida para toda la vida de la aplicación.",
        "Incorrecto. AddTransient crea una instancia nueva cada vez que se solicita el servicio.",
        "Correcto. AddScoped crea una instancia por ámbito (en web, una por cada petición HTTP).",
        "Incorrecto. AddStatic no existe en el contenedor DI de ASP.NET Core."
      ],
      successMsg: "¡Exacto! Scoped = 1 por petición HTTP; Singleton = 1 global; Transient = siempre nueva."
    },
    practice: {
      prompt:
        "Completa este arranque de Minimal API en ASP.NET Core registrando el servicio como Scoped y mapeando la ruta GET '/salud'.",
      starterCode:
        "var builder = WebApplication.CreateBuilder(args);\nbuilder.Services.____<IMiServicio, MiServicio>();\nvar app = builder.Build();\n\napp.____(\"/salud\", () => \"OK\");\napp.Run();",
      hint: "Sustituye los guiones bajos por AddScoped y MapGet.",
      validate(code) {
        if (!/AddScoped\s*<\s*IMiServicio\s*,\s*MiServicio\s*>/.test(code)) {
          return { ok: false, message: "Usa builder.Services.AddScoped<IMiServicio, MiServicio>();" };
        }
        if (!/app\.MapGet\s*\(\s*["']\/salud["']/.test(code)) {
          return { ok: false, message: "Usa app.MapGet(\"/salud\", () => \"OK\");" };
        }
        return {
          ok: true,
          output: "[Kestrel] Escuchando... GET /salud -> 200 OK (DI Scoped registrada)",
          message: "¡Genial! Ya manejas Minimal APIs y DI nativa en ASP.NET Core."
        };
      }
    }
  },
  {
    id: "f4-6-persistencia-java-jpa",
    module: "Fase 4: Jakarta EE y .NET",
    langLabel: "Java / JPA",
    title: "4.6 Persistencia en Java: JDBC vs JPA / Hibernate",
    analogy:
      "En 1 frase fácil: **JDBC** es bajar tú al almacén y escribir el SQL a mano; **JPA / Hibernate** es un traductor mágico que guarda tus objetos Java directamente como filas de una tabla.",
    explanation:
      "Para guardar datos en Java tienes dos caminos: **JDBC** (bajo nivel: abres `Connection`, escribes SQL con `PreparedStatement` y lees `ResultSet`) o **JPA** (el estándar de pegatinas `@Entity` y `@Id` que implementa **Hibernate** para convertir objetos en tablas sin escribir SQL repetitivo).",
    points: 25,
    quiz: {
      question: "En JPA, ¿cuál es la diferencia entre JPA y Hibernate?",
      options: [
        "JPA es solo para bases de datos NoSQL y Hibernate para SQL",
        "JPA es la especificación/interfaz estándar e Hibernate es una implementación (proveedor ORM)",
        "Hibernate reemplaza a JDBC sin usar drivers de base de datos",
        "JPA solo funciona en .NET y Hibernate en Java"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Incorrecto. Ambos están diseñados para bases de datos relacionales SQL.",
        "Correcto. JPA define las anotaciones e interfaces estándar; Hibernate es el motor ORM más usado que las implementa.",
        "Incorrecto. Por debajo, Hibernate sigue utilizando JDBC y su driver para hablar con la BD.",
        "Incorrecto. Ambos pertenecen al ecosistema Java."
      ],
      successMsg: "¡Muy bien! Especificación (JPA) vs Implementación (Hibernate) es pregunta clásica."
    },
    practice: {
      prompt:
        "Anota esta clase Java como entidad JPA y marca su campo 'id' como clave primaria.",
      starterCode:
        "import jakarta.persistence.*;\n\n// Falta anotación de entidad\npublic class Alumno {\n  // Falta anotación de clave primaria\n  private Long id;\n  private String nombre;\n}",
      hint: "Añade @Entity encima de 'public class Alumno' y @Id encima de 'private Long id;'.",
      validate(code) {
        if (!/@Entity/.test(code)) {
          return { ok: false, message: "Falta la anotación @Entity sobre la clase Alumno." };
        }
        if (!/@Id/.test(code)) {
          return { ok: false, message: "Falta la anotación @Id sobre el atributo id." };
        }
        return {
          ok: true,
          output: "[Hibernate/JPA] Entidad 'Alumno' mapeada a tabla SQL con PK 'id'.",
          message: "¡Perfecto! Así se declara una entidad JPA lista para EntityManager."
        };
      }
    }
  },
  {
    id: "f4-7-persistencia-dotnet-ef",
    module: "Fase 4: Jakarta EE y .NET",
    langLabel: "C# / EF Core",
    title: "4.7 Persistencia en .NET: ADO.NET vs Entity Framework Core",
    analogy:
      "En 1 frase fácil: **`DataReader`** es beber agua directo del grifo (conectado y rápido); **`DataSet`** es llenar una garrafa (desconectado en memoria); **EF Core** es pedir datos desde C# con **LINQ**.",
    explanation:
      "En .NET tienes también dos niveles: **ADO.NET** (SQL directo con `DataReader` conectado o `DataSet` desconectado) y **Entity Framework Core (EF Core)**, el ORM oficial donde cada tabla es un `DbSet<T>` dentro de un `DbContext` y filtras datos con **LINQ**.",
    points: 25,
    quiz: {
      question: "¿Qué componente de ADO.NET permite leer datos en modo CONECTADO, rápido, de solo lectura y solo avance?",
      options: [
        "DataSet",
        "DataAdapter",
        "DataReader",
        "DbContext"
      ],
      correctIndex: 2,
      optionExplanations: [
        "Incorrecto. DataSet trabaja en modo desconectado almacenando datos en memoria.",
        "Incorrecto. DataAdapter actúa de puente para rellenar un DataSet en modo desconectado.",
        "Correcto. DataReader (ej. SqlDataReader) lee fila a fila con conexión abierta (forward-only, read-only).",
        "Incorrecto. DbContext pertenece a Entity Framework Core, no a ADO.NET clásico."
      ],
      successMsg: "¡Clavado! DataReader = conectado; DataSet = desconectado."
    },
    practice: {
      prompt:
        "Completa este DbContext de Entity Framework Core exponiendo la tabla de Productos con DbSet<Producto> y una consulta LINQ.",
      starterCode:
        "public class TiendaContext : DbContext {\n  public ____<Producto> Productos { get; set; }\n}\n\n// Consulta LINQ:\nvar caros = ctx.Productos.____(p => p.Precio > 50).ToList();",
      hint: "Usa DbSet<Producto> en la propiedad y .Where(...) en la consulta LINQ.",
      validate(code) {
        if (!/DbSet\s*<\s*Producto\s*>/.test(code)) {
          return { ok: false, message: "Falta definir la propiedad como DbSet<Producto>." };
        }
        if (!/\.Where\s*\(/.test(code)) {
          return { ok: false, message: "Usa el operador LINQ .Where(p => p.Precio > 50)." };
        }
        return {
          ok: true,
          output: "[EF Core] SELECT * FROM Productos WHERE Precio > 50 (ejecutado vía LINQ)",
          message: "¡Excelente! DbContext + DbSet<T> + LINQ es la tríada básica de EF Core."
        };
      }
    }
  },
  {
    id: "f4-8-seguridad-jakarta",
    module: "Fase 4: Jakarta EE y .NET",
    langLabel: "Jakarta Security",
    title: "4.8 Seguridad en Jakarta EE: JAAS, Jakarta Security y JWT",
    analogy:
      "En 1 frase fácil: **Autenticación** es enseñar tu DNI en la puerta (quién eres); **Autorización** es comprobar si tu pulsera VIP te deja pasar al reservado (qué puedes hacer).",
    explanation:
      "En Jakarta EE, antes se usaba **JAAS** y hoy **Jakarta Security**. Para proteger un método basta poner una pegatina encima como **`@RolesAllowed(\"ADMIN\")`**. Y en APIs REST modernas, en vez de guardar sesiones en el servidor, se usa una pulsera digital firmada llamada **JWT** (siempre por HTTPS).",
    points: 20,
    quiz: {
      question: "¿Cuál es la función de la anotación @RolesAllowed(\"ADMIN\") en Jakarta EE?",
      options: [
        "Cifrar la conexión TLS del servidor",
        "Autorizar la ejecución del método o clase solo a usuarios autenticados con el rol ADMIN",
        "Crear un nuevo usuario administrador en la base de datos",
        "Desactivar la autenticación para ese recurso"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Incorrecto. TLS se configura en el servidor/conector HTTPS, no con @RolesAllowed.",
        "Correcto. Es una anotación declarativa de autorización basada en roles.",
        "Incorrecto. No crea registros en BBDD; solo restringe el acceso.",
        "Incorrecto. La anotación para permitir acceso a todos es @PermitAll."
      ],
      successMsg: "¡Correcto! @RolesAllowed restringe acceso por rol (autorización)."
    },
    practice: {
      prompt:
        "Protege el método borrarTodo() para que solo pueda ejecutarlo el rol \"ADMIN\" usando @RolesAllowed.",
      starterCode:
        "import jakarta.annotation.security.RolesAllowed;\n\npublic class AdminBean {\n  // Añade la anotación de seguridad aquí:\n  public void borrarTodo() {\n    // acción crítica\n  }\n}",
      hint: "Escribe @RolesAllowed(\"ADMIN\") justo encima de public void borrarTodo().",
      validate(code) {
        if (/@RolesAllowed\s*\(\s*["']ADMIN["']\s*\)/.test(code)) {
          return {
            ok: true,
            output: "[Jakarta Security] Acceso a borrarTodo() restringido al rol ADMIN (HTTP 403 si no cumple).",
            message: "¡Bien hecho! Seguridad declarativa lista."
          };
        }
        return {
          ok: false,
          message: "Añade @RolesAllowed(\"ADMIN\") encima de borrarTodo()."
        };
      }
    }
  },
  {
    id: "f4-9-seguridad-dotnet-ataques",
    module: "Fase 4: Jakarta EE y .NET",
    langLabel: "Seguridad .NET",
    title: "4.9 Seguridad en .NET y defensa ante ataques web",
    analogy:
      "En 1 frase fácil: Las **consultas parametrizadas** separan la receta de los ingredientes para que nadie pueda colar una orden trampa dentro de un formulario (**SQL Injection**).",
    explanation:
      "En .NET proteges usuarios con **ASP.NET Core Identity** y etiquetas **`[Authorize]`**. Y para el examen grábate los 3 engaños web y su escudo: **SQL Injection** → consultas parametrizadas (`@nombre` o `?`); **XSS** (colar código JavaScript) → escapar HTML + cookie `HttpOnly`; **CSRF** (engañarte para enviar una acción) → token Anti-CSRF + cookie `SameSite`.",
    points: 25,
    quiz: {
      question: "¿Cuál es la medida MÁS eficaz para prevenir ataques de Inyección SQL (SQL Injection)?",
      options: [
        "Ocultar el nombre de las tablas en el HTML",
        "Usar consultas parametrizadas (PreparedStatement / SqlParameter / ORM)",
        "Activar HTTPS/TLS en el servidor web",
        "Validar los campos únicamente con JavaScript en el navegador"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Incorrecto. La seguridad por oscuridad no detiene la inyección en los parámetros.",
        "Correcto. Los parámetros enviados de forma separada a la sentencia SQL impiden que el input altere la estructura de la consulta.",
        "Incorrecto. TLS cifra el tráfico en tránsito, pero no evita que un payload malicioso llegue al SQL.",
        "Incorrecto. La validación en cliente se salta fácilmente con curl o Postman."
      ],
      successMsg: "¡Imprescindible! Consultas parametrizadas = fin de SQL Injection."
    },
    practice: {
      prompt:
        "Corrige este código vulnerable a SQL Injection en C# sustituyendo la concatenación por un parámetro SQL (@nombre) y protegiendo la acción con [Authorize].",
      starterCode:
        "// 1. Protege la acción con el atributo de autorización\npublic IActionResult Buscar(string nombre) {\n  // 2. Corrige la concatenación vulnerable usando @nombre:\n  var cmd = new SqlCommand(\"SELECT * FROM Users WHERE Name = '\" + nombre + \"'\", conn);\n  cmd.Parameters.AddWithValue(\"@nombre\", nombre);\n  return Ok();\n}",
      hint: "Añade [Authorize] arriba y cambia la consulta a \"SELECT * FROM Users WHERE Name = @nombre\".",
      validate(code) {
        if (!/\[Authorize/.test(code)) {
          return { ok: false, message: "Falta el atributo [Authorize] encima del método." };
        }
        if (/\+\s*nombre/.test(code)) {
          return { ok: false, message: "Sigue habiendo concatenación '+ nombre' en la SQL. Cámbiala por @nombre." };
        }
        if (/WHERE\s+Name\s*=\s*@nombre/i.test(code)) {
          return {
            ok: true,
            output: "[ASP.NET Core] [Authorize] activo + Consulta parametrizada @nombre segura frente a SQLi.",
            message: "¡Excelente! Has blindado tanto el acceso como la consulta a base de datos."
          };
        }
        return {
          ok: false,
          message: "Usa \"SELECT * FROM Users WHERE Name = @nombre\" sin concatenar."
        };
      }
    }
  },
  {
    id: "f4-10-comparativa-jakarta-dotnet",
    module: "Fase 4: Jakarta EE y .NET",
    langLabel: "Comparativa Examen",
    title: "4.10 Cuadro mental definitivo: Jakarta EE vs .NET",
    analogy:
      "En 1 frase fácil: **Jakarta EE** y **.NET** son dos cajas de LEGO de marcas distintas: las piezas cambian de nombre, pero encajan y hacen exactamente lo mismo.",
    explanation:
      "Si ves este tema como parejas espejo, memorizas el doble en la mitad de tiempo: **JVM ↔ CLR**, **Bytecode ↔ CIL**, **Maven ↔ NuGet**, **JDBC ↔ ADO.NET**, **JPA/Hibernate ↔ EF Core** y **CDI ↔ DI nativa de .NET**.",
    points: 30,
    quiz: {
      question: "¿Cuál es la equivalencia directa correcta entre un componente de Jakarta EE y su homólogo en .NET?",
      options: [
        "JDBC equivale a Entity Framework Core",
        "JPA/Hibernate equivale a ADO.NET DataReader",
        "Bytecode (.class) equivale a CIL/MSIL, y JVM equivale a CLR",
        "NuGet equivale a JNDI"
      ],
      correctIndex: 2,
      optionExplanations: [
        "Incorrecto. JDBC equivale a ADO.NET (bajo nivel); EF Core equivale a JPA/Hibernate (ORM).",
        "Incorrecto. JPA/Hibernate es el ORM equivalente a EF Core.",
        "Correcto. Bytecode ↔ CIL/MSIL como código intermedio, y JVM ↔ CLR como máquina virtual/runtime.",
        "Incorrecto. NuGet equivale a Maven/Gradle (gestores de paquetes), no a JNDI."
      ],
      successMsg: "¡Enhorabuena! Has completado las 4 fases de LaRosalíaCode."
    },
    practice: {
      prompt:
        "Completa el diccionario de equivalencias .NET para cada tecnología de Jakarta EE/Java.",
      starterCode:
        "const equivalencias = {\n  JVM: \"\",       // Motor de ejecución .NET\n  Maven: \"\",     // Gestor de paquetes .NET\n  JDBC: \"\",      // Acceso a datos bajo nivel .NET\n  JPA: \"\"        // ORM oficial de .NET\n};",
      hint: "Usa CLR, NuGet, ADO.NET y EF Core.",
      validate(code) {
        const okJvm = /JVM\s*:\s*["']CLR["']/i.test(code);
        const okMaven = /Maven\s*:\s*["']NuGet["']/i.test(code);
        const okJdbc = /JDBC\s*:\s*["']ADO\.NET["']/i.test(code);
        const okJpa = /JPA\s*:\s*["'](EF Core|Entity Framework Core)["']/i.test(code);
        if (okJvm && okMaven && okJdbc && okJpa) {
          return {
            ok: true,
            output: "JVM=CLR | Maven=NuGet | JDBC=ADO.NET | JPA=EF Core\n¡100% preparado para el Bloque 3 Tema 6!",
            message: "¡Misión cumplida! Ya dominas la comparativa completa."
          };
        }
        return {
          ok: false,
          message: "Rellena los 4 campos con CLR, NuGet, ADO.NET y EF Core."
        };
      }
    }
  },
  {
    id: "f4-11-filtros-validacion-json",
    module: "Fase 4: Jakarta EE y .NET",
    langLabel: "Web / JSON",
    title: "4.11 Filtros Web, Validación (@Valid) y JSON",
    analogy:
      "En 1 frase fácil: Un **Filtro** (Jakarta) o **Middleware** (.NET) es el arco de seguridad del aeropuerto: todo el mundo pasa por él antes de llegar a la puerta de embarque (tu código).",
    explanation:
      "Antes de ejecutar tu código web hay tres ayudantes muy útiles: **Filtros / Middleware** (revisan cada visita en cadena), **Validación con pegatinas** (`@NotNull`, `@Email` en Java; `[Required]`, `[EmailAddress]` en .NET) y **conversores a JSON** (`JSON-B` en Jakarta EE; `System.Text.Json` en .NET).",
    points: 25,
    quiz: {
      question: "¿Qué componente de Jakarta EE intercepta peticiones y respuestas HTTP en cadena de forma equivalente al Middleware de ASP.NET Core?",
      options: [
        "EntityManager",
        "Servlet Filter (@WebFilter con doFilter)",
        "DataSet",
        "JNDI"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Incorrecto. EntityManager gestiona entidades de base de datos en JPA.",
        "Correcto. Un Filter intercepta la petición antes del Servlet y la respuesta después mediante FilterChain.doFilter().",
        "Incorrecto. DataSet es almacenamiento desconectado de ADO.NET.",
        "Incorrecto. JNDI es el directorio de nombres para localizar recursos."
      ]
    },
    practice: {
      prompt:
        "Valida este DTO en Jakarta Bean Validation impidiendo que 'email' sea nulo (@NotNull) y exigiendo formato de correo (@Email).",
      starterCode:
        "import jakarta.validation.constraints.*;\n\npublic class RegistroDTO {\n  // Añade las 2 anotaciones aquí:\n  \n  public String email;\n}",
      hint: "Escribe @NotNull y @Email encima de 'public String email;'.",
      validate(code) {
        if (!/@NotNull/.test(code)) return { ok: false, message: "Falta la anotación @NotNull." };
        if (!/@Email/.test(code)) return { ok: false, message: "Falta la anotación @Email." };
        return {
          ok: true,
          output: "[Bean Validation] RegistroDTO validado: @NotNull + @Email activos.",
          message: "¡Perfecto! En C#/.NET el equivalente exacto sería [Required] y [EmailAddress]."
        };
      }
    }
  },
  {
    id: "f4-12-soap-rest-grpc",
    module: "Fase 4: Jakarta EE y .NET",
    langLabel: "SOAP vs REST",
    title: "4.12 Servicios Web: SOAP (JAX-WS) vs REST (JAX-RS) y gRPC",
    analogy:
      "En 1 frase fácil: **SOAP** es un burofax formal con sobre XML y contrato (**WSDL**); **REST** es un WhatsApp ligero en **JSON**; **gRPC** es un cable binario ultrarrápido entre servidores.",
    explanation:
      "Dos siglas que NUNCA debes confundir en Jakarta EE: **JAX-WS** (`@WebService`) es para **SOAP** (siempre XML y contrato WSDL), mientras que **JAX-RS** (`@Path`, `@GET`) es para **REST** (ligero, verbos HTTP y JSON). Y **gRPC** usa binario (*Protobuf*) sobre HTTP/2 para ir a máxima velocidad.",
    points: 25,
    quiz: {
      question: "¿Qué especificación de Jakarta EE se utiliza para construir servicios web basados en el protocolo SOAP y contratos WSDL?",
      options: [
        "Jakarta REST (JAX-RS)",
        "Jakarta XML Web Services (JAX-WS)",
        "Jakarta Faces (JSF)",
        "Jakarta Persistence (JPA)"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Incorrecto. JAX-RS es para servicios RESTful, no SOAP.",
        "Correcto. JAX-WS (antes Java API for XML Web Services) implementa SOAP/WSDL mediante @WebService y @WebMethod.",
        "Incorrecto. JSF es un framework de interfaz web de usuario.",
        "Incorrecto. JPA es para persistencia en bases de datos."
      ]
    },
    practice: {
      prompt:
        "Relaciona cada tecnología de servicios ('JAX-WS', 'JAX-RS' y 'gRPC') con su formato habitual.",
      starterCode:
        "const servicios = {\n  xmlSoapContratoWsdl: \"\",\n  jsonVerbosHttp: \"\",\n  binarioProtobufHttp2: \"\"\n};",
      hint: "Usa \"JAX-WS\", \"JAX-RS\" y \"gRPC\".",
      validate(code) {
        const ok1 = /xmlSoapContratoWsdl\s*:\s*["']JAX-WS["']/i.test(code);
        const ok2 = /jsonVerbosHttp\s*:\s*["']JAX-RS["']/i.test(code);
        const ok3 = /binarioProtobufHttp2\s*:\s*["']gRPC["']/i.test(code);
        if (ok1 && ok2 && ok3) {
          return {
            ok: true,
            output: "SOAP/XML -> JAX-WS (WCF en .NET) | REST/JSON -> JAX-RS | Binario -> gRPC",
            message: "¡Dominado! Ya no caerás en la confusión entre JAX-WS y JAX-RS."
          };
        }
        return { ok: false, message: "Rellena con \"JAX-WS\", \"JAX-RS\" y \"gRPC\"." };
      }
    }
  },
  {
    id: "f4-13-transacciones-acid",
    module: "Fase 4: Jakarta EE y .NET",
    langLabel: "ACID / JTA",
    title: "4.13 Transacciones ACID y Niveles de Aislamiento",
    analogy:
      "En 1 frase fácil: Una **transacción** es una compra todo-o-nada: si te quitan 100 € pero falla al llegar al destino, el banco deshace todo (**Rollback**) para que no pierdas el dinero.",
    explanation:
      "Toda transacción cumple **ACID**: **A**tomicidad (todo o nada: `Commit` o `Rollback`), **C**onsistencia (datos válidos), **A**islamiento (dos personas a la vez no se pisan) y **D**urabilidad (se guarda incluso si se va la luz). En Java se activa con `@Transactional`.",
    points: 30,
    quiz: {
      question: "¿Qué nivel de aislamiento es el MÍNIMO necesario para impedir las 'lecturas sucias' (Dirty Reads: leer datos no confirmados de otra transacción)?",
      options: [
        "Read Uncommitted",
        "Read Committed",
        "None",
        "Solo Serializable evita Dirty Reads"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Incorrecto. Read Uncommitted precisamente permite lecturas sucias.",
        "Correcto. Read Committed garantiza que solo se lean datos que ya han hecho COMMIT, eliminando Dirty Reads.",
        "Incorrecto. Sin aislamiento sí ocurren lecturas sucias.",
        "Incorrecto. Serializable evita los tres fenómenos, pero Read Committed ya basta para evitar Dirty Reads."
      ]
    },
    practice: {
      prompt:
        "Marca este método de transferencia en Jakarta EE como transaccional usando @Transactional para que haga rollback automático si falla.",
      starterCode:
        "import jakarta.transaction.Transactional;\n\npublic class BancoService {\n  // Añade aquí la anotación transaccional:\n  \n  public void transferir(Long origen, Long destino, double importe) {\n    // restar de origen y sumar a destino\n  }\n}",
      hint: "Escribe @Transactional encima de public void transferir(...).",
      validate(code) {
        if (/@Transactional\b/.test(code)) {
          return {
            ok: true,
            output: "[JTA] Transacción iniciada -> Commit si todo OK / Rollback automático si hay RuntimeException.",
            message: "¡Exacto! Con @Transactional el contenedor gestiona Commit y Rollback por ti."
          };
        }
        return { ok: false, message: "Añade @Transactional encima del método transferir." };
      }
    }
  },
  {
    id: "f4-14-memoria-boxing-gc",
    module: "Fase 4: Jakarta EE y .NET",
    langLabel: "JVM / CLR",
    title: "4.14 Memoria en Java y .NET: Stack/Heap, Boxing y GC Generacional",
    analogy:
      "En 1 frase fácil: El **Stack** es tu mesa con pósits rápidos; el **Heap** es un almacén donde el camión de limpieza (**GC**) pasa mucho por la zona joven (**Gen 0**) y poco por el archivo viejo (**Gen 2**).",
    explanation:
      "Los datos sencillos (`int`, `bool`, `struct` en C#) viven rápidos en el **Stack**; los objetos grandes (`class`, `String`) viven en el **Heap**. Meter un dato del Stack en una caja del Heap se llama **Boxing** (y sacarlo, **Unboxing**). El Garbage Collector limpia por edades (generaciones) para ir rapidísimo.",
    points: 30,
    quiz: {
      question: "En C# y .NET, ¿qué nombre recibe el proceso de envolver un tipo por valor (ej. `int` en el Stack) dentro de una referencia `object` alojada en el Heap?",
      options: [
        "Marshalling",
        "Boxing (y el proceso inverso es Unboxing)",
        "Sharding",
        "Overloading"
      ],
      correctIndex: 1,
      optionExplanations: [
        "Incorrecto. Marshalling transforma datos para cruzar fronteras entre código gestionado y nativo o red.",
        "Correcto. Boxing copia el valor del Stack a un objeto envoltorio en el Heap; Unboxing extrae el valor de vuelta.",
        "Incorrecto. Sharding es particionado horizontal de bases de datos.",
        "Incorrecto. Overloading es sobrecarga de métodos."
      ]
    },
    practice: {
      prompt:
        "Clasifica dónde se aloja en C# una variable local `struct Punto` ('stack') y una instancia `class Cliente` ('heap'), y en qué generación nace un objeto nuevo ('0').",
      starterCode:
        "const memoriaNet = {\n  structLocal: \"\",\n  claseConNew: \"\",\n  generacionInicialGC: \"\"\n};",
      hint: "Usa \"stack\", \"heap\" y \"0\".",
      validate(code) {
        const ok1 = /structLocal\s*:\s*["']stack["']/i.test(code);
        const ok2 = /claseConNew\s*:\s*["']heap["']/i.test(code);
        const ok3 = /generacionInicialGC\s*:\s*["']0["']/i.test(code);
        if (ok1 && ok2 && ok3) {
          return {
            ok: true,
            output: "struct (Valor) -> Stack | class (Referencia) -> Heap (nace en Gen 0 / Eden)",
            message: "¡Temario 100% blindado! Dominas hasta la gestión interna de JVM y CLR."
          };
        }
        return { ok: false, message: "Completa con \"stack\", \"heap\" y \"0\"." };
      }
    }
  }
);
