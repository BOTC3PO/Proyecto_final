# Mapa del sistema

Guía para ubicarse en el código de Virtual Book: qué hace cada parte, dónde está cada concepto y qué reglas cumple. Cada dato apunta al archivo donde se puede comprobar.

Este archivo se escribe a mano. Los listados completos se generan desde el código y no se editan a mano:

| Archivo | Qué tiene |
|---|---|
| [api-rutas.md](api-rutas.md) | Todas las rutas de la API: método, ruta, si piden sesión, middlewares y línea |
| [api-bibliotecas.md](api-bibliotecas.md) | Cada archivo de `api/src/lib`, qué hace y quién lo usa |
| [base-de-datos.md](base-de-datos.md) | Los modelos de Prisma, su tabla y qué archivos los consultan |
| [web-paginas.md](web-paginas.md) | Las páginas de la web, su archivo y qué roles entran |

Para regenerarlos después de cambiar rutas, páginas o el esquema: `node tools/mapa-del-sistema/generar.mjs`. Con `--comprobar` no escribe y falla si quedaron desactualizados.

## Partes del repositorio

| Carpeta | Qué es |
|---|---|
| `api/` | Servidor: Express + Prisma sobre PostgreSQL. Entrada en [app.ts](../../api/src/app.ts); rutas en `api/src/routes`, lógica compartida en `api/src/lib`, esquema en [schema.prisma](../../api/prisma/schema.prisma) |
| `apps/web/` | Web en React + Vite. Rutas en [router.tsx](../../apps/web/src/router.tsx) |
| `apps/mobile/` | App de Android (Expo) |
| `apps/offline/` | App sin conexión (Tauri 2): envuelve la web compilada y sincroniza con la API |
| `packages/vblang/` | VBLang: el lenguaje de las plantillas de preguntas con datos al azar |
| `content/` | Temario oficial en Markdown (`troncos.md`, `lista-temas-plana.md`, `material/`) que se importa como módulos |
| `tools/` | Herramientas del repositorio: controles de lint y auditoría, generador de contenido, pruebas de carga y este mapa |
| `docs/` | Documentación técnica por tema |

## Glosario

| Término | Qué es | Dónde está |
|---|---|---|
| Usuario y roles | Roles globales en orden de jerarquía: ADMIN, DIRECTIVO, ADMIN_ESCUELA, TEACHER, PARENT, USER (alumno), GUEST | [roles.ts](../../api/src/lib/roles.ts) |
| Escuela y membresía | Una persona pertenece a una escuela con un rol en ella (`Membresia`); los permisos de escuela salen de ahí | [membership-roles.ts](../../api/src/lib/membership-roles.ts), [roles-vigentes.ts](../../api/src/lib/roles-vigentes.ts) |
| Aula | Modelo `Clase`: un curso de una escuela, con miembros (`ClaseMiembro`) y módulos asignados (`ClaseModulo`) | [aulas.ts](../../api/src/routes/aulas.ts), [aula-permisos.ts](../../api/src/lib/aula-permisos.ts) |
| Módulo | La unidad del temario: teoría + cuestionarios + dependencias. Un tema del temario es un módulo | [modulos.ts](../../api/src/routes/modulos.ts) |
| Prerrequisito | Dependencia entre módulos, guardada como JSON en `Modulo.dependencies` | [module-dependencies.ts](../../api/src/lib/module-dependencies.ts) |
| Cuestionario | Modelo `Quiz`, con versiones; cada intento es un `QuizAttempt` | [quiz-attempts.ts](../../api/src/routes/quiz-attempts.ts) |
| Corrección | Única lógica de corrección, compartida por el servidor y la app sin conexión | [quiz-correccion.ts](../../api/src/lib/quiz-correccion.ts) |
| Plantilla / VBLang | Pregunta escrita en VBLang que genera números distintos en cada intento a partir de una semilla | [plantillas.ts](../../api/src/routes/plantillas.ts), `packages/vblang` |
| Tiza | El editor de plantillas y preguntas de la web | [PlantillaEditorTiza.tsx](../../apps/web/src/pages/PlantillaEditorTiza.tsx) |
| Repaso | Después de un intento, agrupa los errores por tema y recomienda qué repasar | [quiz-repaso.ts](../../api/src/routes/quiz-repaso.ts) |
| Progreso | `ProgresoModulo`: un módulo pasa a `completado` cuando se aprueba su cuestionario | [progreso.ts](../../api/src/routes/progreso.ts) |
| Desbloqueo manual | `ModuloDesbloqueo`: saltea el candado de prerrequisitos para un alumno o un aula | [module-unlock-overrides.ts](../../api/src/lib/module-unlock-overrides.ts) |
| Temario oficial | Se importa desde `content/` como módulos públicos | [temario-filas.ts](../../api/src/lib/temario-filas.ts) |
| Examen jefe | Examen que cierra un recorrido de temas; puede tener un logro asociado | [temario-filas.ts](../../api/src/lib/temario-filas.ts) (tipo `Examen`) |
| Economía | Monedas por estudiar y aprobar, tienda de apariencias | [economia.ts](../../api/src/routes/economia.ts) |
| Cobros y comisiones | Cuotas de la escuela por MercadoPago y comisión escalonada de la plataforma | [cobros.ts](../../api/src/routes/cobros.ts), [comisiones.ts](../../api/src/lib/comisiones.ts) |
| Permiso sin conexión | Permiso firmado con Ed25519 que deja usar la app sin red | [permiso-offline.ts](../../api/src/lib/permiso-offline.ts), [sync.ts](../../api/src/routes/sync.ts) |

## Reglas que conviene saber

### Sesión

Todo lo que se monta en [app.ts](../../api/src/app.ts) después de `app.use(requireUser)` exige sesión. Lo de antes es público (salud, assets, mapas, login, registro y la parte pública de la app sin conexión). La columna «Sesión» de [api-rutas.md](api-rutas.md) lo muestra ruta por ruta. Los permisos más finos (dueño del módulo, miembro del aula, directivo de la escuela) se revisan dentro de cada ruta.

### Visibilidad de los módulos

`Modulo.visibility` vale `private`, `escuela` o `publico`. Una persona ve un módulo si se cumple alguna de estas condiciones ([modulos.ts](../../api/src/routes/modulos.ts), `whereVisibilidadModulos` y `moduloVisible`):

- es público;
- es suyo (`ownerUserId`);
- es de visibilidad `escuela` y de su escuela;
- es directivo o administrador de esa escuela y el módulo es de la escuela;
- está asignado a un aula suya o de un hijo vinculado, o tiene una invitación (`ModuloInvitacion`);
- es ADMIN (ve todo).

Un módulo «descatalogado» desaparece de los listados generales, pero sigue funcionando en las aulas donde ya estaba asignado.

### El aula y los módulos

- El aula no tiene módulos propios: `ClaseModulo` enlaza el aula con módulos existentes, con una marca de obligatorio (`required`). Asignar no copia: si se corrige el módulo original, el cambio llega a todas las aulas.
- `POST /api/aulas/:id/modulos` solo deja asignar un módulo que quien asigna puede ver: propio, público, de su escuela, o cualquiera si es ADMIN.
- Para cambiar un módulo ajeno se duplica (`POST /api/modulos/:id/duplicar`); la copia guarda de dónde salió (`clonedFromId`, `clonedFromTitle`).

### Prerrequisitos y candado

- Cada dependencia es `{ id, type: "required" }` (este módulo requiere aquel) o `{ id, type: "unlocks" }` (este módulo habilita aquel). Un `unlocks` solo cuenta si los dos módulos son del mismo dueño o de la misma escuela ([mapa-dependencias.ts](../../api/src/lib/mapa-dependencias.ts)).
- Un módulo está bloqueado mientras falte completar alguno de sus prerrequisitos (`computeModuleLock`).
- El candado se aplica en la API al empezar un intento (`module_locked`, 403) y al subir intentos sin conexión (`dependenciasFaltantes` en [quiz-attempts.ts](../../api/src/routes/quiz-attempts.ts)). El personal de la escuela queda exceptuado para poder probar su contenido.
- El desbloqueo manual gana sobre el candado. Puede ser para un alumno o para toda un aula (vale para sus miembros). **Solo lo crea el dueño del módulo** (`requireModuleOwner` en `POST /api/modulos/:id/desbloqueos`). Por eso un docente no puede desbloquear un módulo del temario oficial, que es del administrador.

### Aprobar un cuestionario

- Si el cuestionario no tiene umbral propio (`QuizUmbral`), se aprueba con **60 %**.
- Si el módulo define una escala (`scoringConfig`), manda el mínimo de esa escala (`resolveScoringConfig` en [quiz-correccion.ts](../../api/src/lib/quiz-correccion.ts)).
- Al aprobar, el `ProgresoModulo` pasa a `completado`, y eso habilita los módulos que dependían de este.
- La API limita los intentos solo si la versión del cuestionario guarda `maxIntentos` (`parseIntentoPolicy` en [quiz-intentos.ts](../../api/src/lib/quiz-intentos.ts)). Los valores por defecto de cada tipo están en `DEFAULT_EVALUACION_CONFIG`, en el mismo archivo: práctica y competencia sin límite, formal con 3 intentos.

### Sin conexión

1. La app se activa una vez con red y el servidor firma un permiso Ed25519 ([permiso-offline.ts](../../api/src/lib/permiso-offline.ts)).
2. Sin red, la app corrige con la misma lógica que el servidor.
3. Al sincronizar, el servidor vuelve a corregir cada intento con su semilla antes de acreditar progreso y monedas (`corregirIntentoSinConexion`). Si la nota no coincide con la del dispositivo, el intento queda para revisar.

## Recorrido de un intento

1. El alumno abre un módulo visible. La web muestra el candado con los datos de [progreso.ts](../../api/src/routes/progreso.ts).
2. `POST` de inicio de intento en [quiz-attempts.ts](../../api/src/routes/quiz-attempts.ts): revisa el candado y arma la semilla del intento.
3. Las preguntas salen del sorteo determinista ([quiz-sorteo.ts](../../api/src/lib/quiz-sorteo.ts)) y, si son plantillas, se materializan con VBLang ([vblang-materialize.ts](../../api/src/lib/vblang-materialize.ts)).
4. Al entregar, se corrige ([quiz-correccion.ts](../../api/src/lib/quiz-correccion.ts)), se calcula la nota con el umbral y, si aprobó, se completa el módulo y se acreditan monedas.
5. El alumno puede abrir el repaso ([quiz-repaso.ts](../../api/src/routes/quiz-repaso.ts)) y el profesor ve el resultado en la grilla del aula (`GET /api/progreso/aula-matriz`).

## Pruebas

| Qué | Comando | Nota |
|---|---|---|
| API | `pnpm --filter ./api test` | Usa una base en memoria; necesita `JWT_SECRET` en el entorno |
| API contra PostgreSQL | `pnpm --filter ./api test:pg` | Solo contra una base de pruebas, nunca contra la de producción |
| Web | `pnpm --filter ./apps/web test` | Vitest |
| VBLang | `pnpm --filter ./packages/vblang test` | Vitest |
| App sin conexión | `pnpm --filter ./apps/offline test` | |
| Mapa al día | `node tools/mapa-del-sistema/generar.mjs --comprobar` | Falla si hay que regenerar |
