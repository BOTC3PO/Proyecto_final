<!-- Generado por tools/mapa-del-sistema/generar.mjs. No editar a mano: correr `node tools/mapa-del-sistema/generar.mjs`. -->

# Rutas de la API

442 rutas en 73 archivos. «Sesión» indica si la ruta queda antes o después del `app.use(requireUser)` global de [app.ts](../../api/src/app.ts) (o si la propia ruta pide `requireUser`). «Sin montar» = el router no aparece en `app.ts`.

La columna «Controles» lista los middlewares declarados en la ruta. Los permisos que se revisan **dentro** del handler (dueño del módulo, miembro del aula, etc.) no aparecen acá: ver la guía [README.md](README.md).

## Índice

- [maps/provincias.ts](#provincias) (2)
- [routes/admin-generators.ts](#admin-generators) (4)
- [routes/admin.ts](#admin) (12)
- [routes/asistencia.ts](#asistencia) (2)
- [routes/assets.ts](#assets) (1)
- [routes/aula-feed.ts](#aula-feed) (5)
- [routes/aulas.ts](#aulas) (24)
- [routes/auth.ts](#auth) (19)
- [routes/beneficios.ts](#beneficios) (1)
- [routes/block-documents.ts](#block-documents) (3)
- [routes/boletin.ts](#boletin) (1)
- [routes/calendario.ts](#calendario) (8)
- [routes/cobros.ts](#cobros) (13)
- [routes/codigos-padre.ts](#codigos-padre) (4)
- [routes/comisiones.ts](#comisiones) (7)
- [routes/configuracion.ts](#configuracion) (4)
- [routes/cooperadoras.ts](#cooperadoras) (4)
- [routes/dictionary.ts](#dictionary) (4)
- [routes/economia.ts](#economia) (40)
- [routes/encuestas.ts](#encuestas) (8)
- [routes/enterprise.ts](#enterprise) (10)
- [routes/escuela-pasarelas.ts](#escuela-pasarelas) (5)
- [routes/escuelas.ts](#escuelas) (10)
- [routes/estadisticas.ts](#estadisticas) (6)
- [routes/examen-tickets.ts](#examen-tickets) (3)
- [routes/favoritos.ts](#favoritos) (6)
- [routes/formulas.ts](#formulas) (4)
- [routes/generators.ts](#generators) (3)
- [routes/geonames.ts](#geonames) (1)
- [routes/health.ts](#health) (1)
- [routes/herramientas.ts](#herramientas) (1)
- [routes/instrumentos.ts](#instrumentos) (6)
- [routes/invitaciones.ts](#invitaciones) (3)
- [routes/libros.ts](#libros) (5)
- [routes/maps.ts](#maps) (3)
- [routes/materiales.ts](#materiales) (6)
- [routes/media.ts](#media) (2)
- [routes/membresias.ts](#membresias) (1)
- [routes/mensajeria.ts](#mensajeria) (11)
- [routes/mis-datos.ts](#mis-datos) (2)
- [routes/moderacion.ts](#moderacion) (6)
- [routes/modulos.ts](#modulos) (23)
- [routes/offline.ts](#offline) (7)
- [routes/padres.ts](#padres) (9)
- [routes/pages.ts](#pages) (3)
- [routes/payments.ts](#payments) (3)
- [routes/pedagogico.ts](#pedagogico) (6)
- [routes/plantillas.ts](#plantillas) (12)
- [routes/profesor.ts](#profesor) (4)
- [routes/progreso.ts](#progreso) (7)
- [routes/publicaciones.ts](#publicaciones) (7)
- [routes/push-tokens.ts](#push-tokens) (2)
- [routes/quiz-attempts.ts](#quiz-attempts) (12)
- [routes/quiz-banco.ts](#quiz-banco) (2)
- [routes/quiz-repaso.ts](#quiz-repaso) (1)
- [routes/readonly.ts](#readonly) (1)
- [routes/registro.ts](#registro) (1)
- [routes/reportes-v2.ts](#reportes-v2) (4)
- [routes/reportes.ts](#reportes) (6)
- [routes/resource-links.ts](#resource-links) (5)
- [routes/revision-escuela.ts](#revision-escuela) (3)
- [routes/roles.ts](#roles) (1)
- [routes/seed.ts](#seed) (2)
- [routes/subastas-ticket.ts](#subastas-ticket) (7)
- [routes/suggestions.ts](#suggestions) (3)
- [routes/suscripciones.ts](#suscripciones) (10)
- [routes/sync.ts](#sync) (4)
- [routes/tareas.ts](#tareas) (9)
- [routes/tienda.ts](#tienda) (5)
- [routes/usuarios.ts](#usuarios) (6)
- [routes/vblang-datasets.ts](#vblang-datasets) (10)
- [routes/verificacion-publica.ts](#verificacion-publica) (4)
- [routes/visualizadores.ts](#visualizadores) (2)

## provincias

[provincias.ts](../../api/src/maps/provincias.ts) — routes/provincias.ts Sirve los TopoJSON de provincias/estados por país, generados por `build-provincias.mjs`.

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/maps/provincias` | **pública** | — | [provincias.ts:41](../../api/src/maps/provincias.ts#L41) |
| GET | `/api/maps/provincias/:pais` | **pública** | — | [provincias.ts:59](../../api/src/maps/provincias.ts#L59) |

## admin-generators

[admin-generators.ts](../../api/src/routes/admin-generators.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/admin/generators` | con sesión | requireAdmin | [admin-generators.ts:13](../../api/src/routes/admin-generators.ts#L13) |
| PATCH | `/api/admin/generators/:id` | con sesión | requireAdmin | [admin-generators.ts:33](../../api/src/routes/admin-generators.ts#L33) |
| GET | `/api/admin/generators/:id/changelog` | con sesión | requireAdmin | [admin-generators.ts:80](../../api/src/routes/admin-generators.ts#L80) |
| POST | `/api/admin/generators/:id/changelog` | con sesión | requireAdmin | [admin-generators.ts:95](../../api/src/routes/admin-generators.ts#L95) |

## admin

[admin.ts](../../api/src/routes/admin.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/admin/usuarios` | con sesión | requireAdmin | [admin.ts:14](../../api/src/routes/admin.ts#L14) |
| GET | `/api/admin/usuarios/:id/modulos-completados` | con sesión | requireAdmin | [admin.ts:69](../../api/src/routes/admin.ts#L69) |
| PATCH | `/api/admin/usuarios/:id/rol` | con sesión | requireAdmin | [admin.ts:101](../../api/src/routes/admin.ts#L101) |
| PATCH | `/api/admin/usuarios/:id/escuela` | con sesión | requireAdmin | [admin.ts:179](../../api/src/routes/admin.ts#L179) |
| GET | `/api/admin/stats` | con sesión | requireAdmin | [admin.ts:229](../../api/src/routes/admin.ts#L229) |
| GET | `/api/admin/reportes-global` | con sesión | requireAdmin | [admin.ts:244](../../api/src/routes/admin.ts#L244) |
| GET | `/api/admin/cursos` | con sesión | requireAdmin | [admin.ts:317](../../api/src/routes/admin.ts#L317) |
| GET | `/api/materias` | con sesión | requireUser | [admin.ts:322](../../api/src/routes/admin.ts#L322) |
| GET | `/api/admin/materias` | con sesión | requireAdmin | [admin.ts:350](../../api/src/routes/admin.ts#L350) |
| POST | `/api/admin/materias` | con sesión | requireAdmin | [admin.ts:374](../../api/src/routes/admin.ts#L374) |
| PATCH | `/api/admin/materias/:id` | con sesión | requireAdmin | [admin.ts:397](../../api/src/routes/admin.ts#L397) |
| POST | `/api/admin/usuarios/:id/2fa/reset` | con sesión | requireAdmin | [admin.ts:426](../../api/src/routes/admin.ts#L426) |

## asistencia

[asistencia.ts](../../api/src/routes/asistencia.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/aulas/:id/asistencia` | con sesión | requireUser, requireClassroomScope(…) | [asistencia.ts:27](../../api/src/routes/asistencia.ts#L27) |
| PUT | `/api/aulas/:id/asistencia/:fecha` | con sesión | requireUser, requireClassroomScope(…) | [asistencia.ts:86](../../api/src/routes/asistencia.ts#L86) |

## assets

[assets.ts](../../api/src/routes/assets.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/assets/:categoria/:archivo` | **pública** | — | [assets.ts:23](../../api/src/routes/assets.ts#L23) |

## aula-feed

[aula-feed.ts](../../api/src/routes/aula-feed.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/aula/publicaciones` | con sesión | requireUser, requireClassroomScope(…) | [aula-feed.ts:58](../../api/src/routes/aula-feed.ts#L58) |
| GET | `/api/aula/leaderboard` | con sesión | requireUser, requireClassroomScope(…) | [aula-feed.ts:89](../../api/src/routes/aula-feed.ts#L89) |
| GET | `/api/aula/actividades` | con sesión | requireUser, requireClassroomScope(…) | [aula-feed.ts:109](../../api/src/routes/aula-feed.ts#L109) |
| POST | `/api/aula/actividades` | con sesión | requireUser, requirePolicy("aula-feed/write") | [aula-feed.ts:155](../../api/src/routes/aula-feed.ts#L155) |
| DELETE | `/api/aula/actividades/:id` | con sesión | requireUser, requirePolicy("aula-feed/write") | [aula-feed.ts:190](../../api/src/routes/aula-feed.ts#L190) |

## aulas

[aulas.ts](../../api/src/routes/aulas.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/aulas` | con sesión | requireUser, requirePolicy("aulas/list") | [aulas.ts:137](../../api/src/routes/aulas.ts#L137) |
| GET | `/api/aulas/:id/historial` | con sesión | requireUser, requirePolicy("aulas/read"), requireClassroomScope(…) | [aulas.ts:285](../../api/src/routes/aulas.ts#L285) |
| GET | `/api/aulas/:id` | con sesión | requireUser, requirePolicy("aulas/read"), requireClassroomScope(…) | [aulas.ts:342](../../api/src/routes/aulas.ts#L342) |
| POST | `/api/aulas` | con sesión | requireUser, requirePolicy("aulas/create") | [aulas.ts:428](../../api/src/routes/aulas.ts#L428) |
| PUT | `/api/aulas/:id` | con sesión | requireUser, requirePolicy("aulas/manage"), requireClassroomScope(…) | [aulas.ts:528](../../api/src/routes/aulas.ts#L528) |
| PATCH | `/api/aulas/:id` | con sesión | requireUser, requirePolicy("aulas/manage"), requireClassroomScope(…) | [aulas.ts:625](../../api/src/routes/aulas.ts#L625) |
| POST | `/api/aulas/:id/reasignar-profesor` | con sesión | requireUser, requireClassroomScope(…), requirePolicy(…) | [aulas.ts:723](../../api/src/routes/aulas.ts#L723) |
| DELETE | `/api/aulas/:id` | con sesión | requireUser, requirePolicy("aulas/manage"), requireClassroomScope(…) | [aulas.ts:847](../../api/src/routes/aulas.ts#L847) |
| GET | `/api/aulas/:id/titulares` | con sesión | requireUser, requirePolicy("aulas/manage"), requireClassroomScope(GESTION_DE_TITULARES) | [aulas.ts:903](../../api/src/routes/aulas.ts#L903) |
| GET | `/api/aulas/:id/titulares-candidatos` | con sesión | requireUser, requirePolicy("aulas/manage"), requireClassroomScope(GESTION_DE_TITULARES) | [aulas.ts:931](../../api/src/routes/aulas.ts#L931) |
| POST | `/api/aulas/:id/titulares` | con sesión | requireUser, requirePolicy("aulas/manage"), requireClassroomScope(GESTION_DE_TITULARES) | [aulas.ts:970](../../api/src/routes/aulas.ts#L970) |
| DELETE | `/api/aulas/:id/titulares/:userId` | con sesión | requireUser, requirePolicy("aulas/manage"), requireClassroomScope(GESTION_DE_TITULARES) | [aulas.ts:1025](../../api/src/routes/aulas.ts#L1025) |
| GET | `/api/aulas/:id/periodos` | con sesión | requireUser, requirePolicy("aulas/manage"), requireClassroomScope(STAFF_MANAGE_GATE) | [aulas.ts:1065](../../api/src/routes/aulas.ts#L1065) |
| POST | `/api/aulas/:id/periodos` | con sesión | requireUser, requirePolicy("aulas/manage"), requireClassroomScope(STAFF_MANAGE_GATE) | [aulas.ts:1080](../../api/src/routes/aulas.ts#L1080) |
| PATCH | `/api/aulas/:id/periodos/:periodoId` | con sesión | requireUser, requirePolicy("aulas/manage"), requireClassroomScope(STAFF_MANAGE_GATE) | [aulas.ts:1116](../../api/src/routes/aulas.ts#L1116) |
| DELETE | `/api/aulas/:id/periodos/:periodoId` | con sesión | requireUser, requirePolicy("aulas/manage"), requireClassroomScope(STAFF_MANAGE_GATE) | [aulas.ts:1154](../../api/src/routes/aulas.ts#L1154) |
| GET | `/api/admin/aulas` | con sesión | requireAdminAuth | [aulas.ts:1173](../../api/src/routes/aulas.ts#L1173) |
| DELETE | `/api/admin/aulas/:id` | con sesión | requireAdminAuth | [aulas.ts:1195](../../api/src/routes/aulas.ts#L1195) |
| GET | `/api/aulas/:id/modulos` | con sesión | requireUser | [aulas.ts:1233](../../api/src/routes/aulas.ts#L1233) |
| GET | `/api/aulas/:id/mapa-modulos` | con sesión | requireUser, requireClassroomScope(…) | [aulas.ts:1261](../../api/src/routes/aulas.ts#L1261) |
| POST | `/api/aulas/:id/modulos` | con sesión | requireUser | [aulas.ts:1432](../../api/src/routes/aulas.ts#L1432) |
| POST | `/api/aulas/unirse` | con sesión | requireUser, unirseLimiter | [aulas.ts:1493](../../api/src/routes/aulas.ts#L1493) |
| POST | `/api/aulas/:id/usar-como-alumno` | con sesión | requireUser | [aulas.ts:1537](../../api/src/routes/aulas.ts#L1537) |
| DELETE | `/api/aulas/:id/modulos/:moduloId` | con sesión | requireUser | [aulas.ts:1614](../../api/src/routes/aulas.ts#L1614) |

## auth

[auth.ts](../../api/src/routes/auth.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/auth/bootstrap-admin` | **pública** | — | [auth.ts:107](../../api/src/routes/auth.ts#L107) |
| POST | `/api/admins` | **pública** | requireAdmin | [auth.ts:198](../../api/src/routes/auth.ts#L198) |
| POST | `/api/auth/register` | **pública** | authLimiter | [auth.ts:240](../../api/src/routes/auth.ts#L240) |
| POST | `/api/auth/guest` | **pública** | authLimiter | [auth.ts:433](../../api/src/routes/auth.ts#L433) |
| POST | `/api/auth/escuela-activa` | con sesión | switchLimiter, requireUser | [auth.ts:513](../../api/src/routes/auth.ts#L513) |
| POST | `/api/auth/refresh` | **pública** | refreshLimiter | [auth.ts:563](../../api/src/routes/auth.ts#L563) |
| POST | `/api/auth/verificar-email` | **pública** | authLimiter | [auth.ts:767](../../api/src/routes/auth.ts#L767) |
| POST | `/api/auth/reenviar-verificacion` | **pública** | authLimiter | [auth.ts:795](../../api/src/routes/auth.ts#L795) |
| POST | `/api/auth/reset-password` | **pública** | authLimiter | [auth.ts:809](../../api/src/routes/auth.ts#L809) |
| POST | `/api/auth/forgot-password` | **pública** | authLimiter | [auth.ts:864](../../api/src/routes/auth.ts#L864) |
| POST | `/api/auth/2fa/login` | **pública** | — | [auth.ts:1017](../../api/src/routes/auth.ts#L1017) |
| GET | `/api/auth/2fa` | con sesión | requireUser | [auth.ts:1058](../../api/src/routes/auth.ts#L1058) |
| POST | `/api/auth/2fa/configurar` | con sesión | requireUser | [auth.ts:1068](../../api/src/routes/auth.ts#L1068) |
| POST | `/api/auth/2fa/activar` | con sesión | requireUser | [auth.ts:1077](../../api/src/routes/auth.ts#L1077) |
| POST | `/api/auth/2fa/desactivar` | con sesión | requireUser | [auth.ts:1095](../../api/src/routes/auth.ts#L1095) |
| POST | `/api/auth/login` | **pública** | — | [auth.ts:1114](../../api/src/routes/auth.ts#L1114) |
| GET | `/api/auth/me` | con sesión | requireUser | [auth.ts:1280](../../api/src/routes/auth.ts#L1280) |
| GET | `/api/me` | con sesión | requireUser | [auth.ts:1284](../../api/src/routes/auth.ts#L1284) |
| POST | `/api/auth/rol-alumno` | con sesión | requireUser | [auth.ts:1293](../../api/src/routes/auth.ts#L1293) |

## beneficios

[beneficios.ts](../../api/src/routes/beneficios.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/beneficios/estado` | con sesión | requireUser | [beneficios.ts:7](../../api/src/routes/beneficios.ts#L7) |

## block-documents

[block-documents.ts](../../api/src/routes/block-documents.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/block-documents/:id` | con sesión | requireUser | [block-documents.ts:27](../../api/src/routes/block-documents.ts#L27) |
| POST | `/api/block-documents` | con sesión | requireUser, requireStaff | [block-documents.ts:49](../../api/src/routes/block-documents.ts#L49) |
| PATCH | `/api/block-documents/:id` | con sesión | requireUser, requireAdminRol | [block-documents.ts:87](../../api/src/routes/block-documents.ts#L87) |

## boletin

[boletin.ts](../../api/src/routes/boletin.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/aulas/:id/boletin` | con sesión | requireUser, requireClassroomScope(…) | [boletin.ts:30](../../api/src/routes/boletin.ts#L30) |

## calendario

[calendario.ts](../../api/src/routes/calendario.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/calendario/unificado` | con sesión | requireUser | [calendario.ts:37](../../api/src/routes/calendario.ts#L37) |
| GET | `/api/calendario/escuela` | con sesión | requireUser | [calendario.ts:258](../../api/src/routes/calendario.ts#L258) |
| POST | `/api/calendario/escuela` | con sesión | requireUser | [calendario.ts:280](../../api/src/routes/calendario.ts#L280) |
| DELETE | `/api/calendario/escuela/:id` | con sesión | requireUser | [calendario.ts:339](../../api/src/routes/calendario.ts#L339) |
| PATCH | `/api/calendario/escuela/:id` | con sesión | requireUser | [calendario.ts:373](../../api/src/routes/calendario.ts#L373) |
| PATCH | `/api/calendario/aula/:id` | con sesión | requireUser | [calendario.ts:437](../../api/src/routes/calendario.ts#L437) |
| POST | `/api/calendario/aula` | con sesión | requireUser | [calendario.ts:477](../../api/src/routes/calendario.ts#L477) |
| DELETE | `/api/calendario/aula/:id` | con sesión | requireUser | [calendario.ts:514](../../api/src/routes/calendario.ts#L514) |

## cobros

[cobros.ts](../../api/src/routes/cobros.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/cobros` | con sesión | requireUser | [cobros.ts:62](../../api/src/routes/cobros.ts#L62) |
| GET | `/api/cobros` | con sesión | requireUser | [cobros.ts:129](../../api/src/routes/cobros.ts#L129) |
| GET | `/api/cobros/:id/cuotas` | con sesión | requireUser | [cobros.ts:158](../../api/src/routes/cobros.ts#L158) |
| POST | `/api/cobros/:id/publicar` | con sesión | requireUser | [cobros.ts:203](../../api/src/routes/cobros.ts#L203) |
| GET | `/api/cuotas/mias` | con sesión | requireUser | [cobros.ts:300](../../api/src/routes/cobros.ts#L300) |
| POST | `/api/cuotas/:id/checkout` | con sesión | requireUser | [cobros.ts:356](../../api/src/routes/cobros.ts#L356) |
| POST | `/api/cuotas/:id/confirmar-pago` | con sesión | requireUser | [cobros.ts:525](../../api/src/routes/cobros.ts#L525) |
| GET | `/api/escuelas/:escuelaId/config-cobros` | con sesión | requireUser | [cobros.ts:596](../../api/src/routes/cobros.ts#L596) |
| PUT | `/api/escuelas/:escuelaId/config-cobros` | con sesión | requireUser | [cobros.ts:607](../../api/src/routes/cobros.ts#L607) |
| POST | `/api/pasarelas/webhook/:provider` | con sesión | — | [cobros.ts:655](../../api/src/routes/cobros.ts#L655) |
| PATCH | `/api/escuelas/:escuelaId/delegacion-cobros` | con sesión | requireUser | [cobros.ts:718](../../api/src/routes/cobros.ts#L718) |
| PATCH | `/api/escuelas/:escuelaId/cryptomus` | con sesión | requireUser | [cobros.ts:755](../../api/src/routes/cobros.ts#L755) |
| GET | `/api/escuelas/:escuelaId/directivos` | con sesión | requireUser | [cobros.ts:785](../../api/src/routes/cobros.ts#L785) |

## codigos-padre

[codigos-padre.ts](../../api/src/routes/codigos-padre.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/escuela/codigos-padre` | con sesión | requireUser | [codigos-padre.ts:30](../../api/src/routes/codigos-padre.ts#L30) |
| GET | `/api/escuela/codigos-padre` | con sesión | requireUser | [codigos-padre.ts:61](../../api/src/routes/codigos-padre.ts#L61) |
| DELETE | `/api/escuela/codigos-padre/:id` | con sesión | requireUser | [codigos-padre.ts:78](../../api/src/routes/codigos-padre.ts#L78) |
| POST | `/api/hijos/canjear` | con sesión | requireUser, limiteCanje | [codigos-padre.ts:92](../../api/src/routes/codigos-padre.ts#L92) |

## comisiones

[comisiones.ts](../../api/src/routes/comisiones.ts) — Fase 5.1 — rutas del modelo de comisión.

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/comisiones/escuela/:escuelaId/resumen` | con sesión | — | [comisiones.ts:47](../../api/src/routes/comisiones.ts#L47) |
| POST | `/api/comisiones/escuela/:escuelaId/comision` | con sesión | requireAdmin | [comisiones.ts:126](../../api/src/routes/comisiones.ts#L126) |
| GET | `/api/comisiones/admin` | con sesión | requireAdmin | [comisiones.ts:178](../../api/src/routes/comisiones.ts#L178) |
| GET | `/api/comisiones/admin/config` | con sesión | requireAdmin | [comisiones.ts:236](../../api/src/routes/comisiones.ts#L236) |
| PUT | `/api/comisiones/admin/config` | con sesión | requireAdmin | [comisiones.ts:240](../../api/src/routes/comisiones.ts#L240) |
| POST | `/api/comisiones/admin/liquidar` | con sesión | requireAdmin | [comisiones.ts:263](../../api/src/routes/comisiones.ts#L263) |
| GET | `/api/comisiones/admin/export.csv` | con sesión | requireAdmin | [comisiones.ts:318](../../api/src/routes/comisiones.ts#L318) |

## configuracion

[configuracion.ts](../../api/src/routes/configuracion.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/config/materias` | con sesión | — | [configuracion.ts:95](../../api/src/routes/configuracion.ts#L95) |
| GET | `/api/config/categorias` | con sesión | — | [configuracion.ts:100](../../api/src/routes/configuracion.ts#L100) |
| PATCH | `/api/config/materias` | con sesión | requireAdmin | [configuracion.ts:105](../../api/src/routes/configuracion.ts#L105) |
| PATCH | `/api/config/categorias` | con sesión | requireAdmin | [configuracion.ts:115](../../api/src/routes/configuracion.ts#L115) |

## cooperadoras

[cooperadoras.ts](../../api/src/routes/cooperadoras.ts) — Cooperadora escolar.

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/escuelas/:escuelaId/cooperadora` | con sesión | requireUser | [cooperadoras.ts:72](../../api/src/routes/cooperadoras.ts#L72) |
| PUT | `/api/escuelas/:escuelaId/cooperadora` | con sesión | requireUser | [cooperadoras.ts:81](../../api/src/routes/cooperadoras.ts#L81) |
| GET | `/api/admin/cooperadoras` | con sesión | requireAdmin | [cooperadoras.ts:96](../../api/src/routes/cooperadoras.ts#L96) |
| POST | `/api/admin/cooperadoras/:id/verificacion` | con sesión | requireAdmin | [cooperadoras.ts:106](../../api/src/routes/cooperadoras.ts#L106) |

## dictionary

[dictionary.ts](../../api/src/routes/dictionary.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/dictionary/health` | con sesión | — | [dictionary.ts:88](../../api/src/routes/dictionary.ts#L88) |
| GET | `/api/dictionary/lookup` | con sesión | — | [dictionary.ts:103](../../api/src/routes/dictionary.ts#L103) |
| GET | `/api/dictionary/prefix` | con sesión | — | [dictionary.ts:144](../../api/src/routes/dictionary.ts#L144) |
| GET | `/api/dictionary/languages` | con sesión | — | [dictionary.ts:184](../../api/src/routes/dictionary.ts#L184) |

## economia

[economia.ts](../../api/src/routes/economia.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/economia/config` | con sesión | requireUser (router), requireUser | [economia.ts:532](../../api/src/routes/economia.ts#L532) |
| PATCH | `/api/economia/config` | con sesión | requireUser (router), requireAdminAuth | [economia.ts:537](../../api/src/routes/economia.ts#L537) |
| GET | `/api/economia/recompensas` | con sesión | requireUser (router) | [economia.ts:565](../../api/src/routes/economia.ts#L565) |
| POST | `/api/economia/recompensas` | con sesión | requireUser (router), requireAdminAuth | [economia.ts:599](../../api/src/routes/economia.ts#L599) |
| PUT | `/api/economia/recompensas/:id` | con sesión | requireUser (router), requireAdminAuth | [economia.ts:626](../../api/src/routes/economia.ts#L626) |
| PATCH | `/api/economia/recompensas/:id` | con sesión | requireUser (router), requireAdminAuth | [economia.ts:645](../../api/src/routes/economia.ts#L645) |
| DELETE | `/api/economia/recompensas/:id` | con sesión | requireUser (router), requireAdminAuth | [economia.ts:664](../../api/src/routes/economia.ts#L664) |
| GET | `/api/economia/saldos` | con sesión | requireUser (router), checkModoAula("economia") | [economia.ts:684](../../api/src/routes/economia.ts#L684) |
| PATCH | `/api/economia/saldos/:usuarioId` | con sesión | requireUser (router), requireAdminAuth, requirePolicy("economia/mint") | [economia.ts:722](../../api/src/routes/economia.ts#L722) |
| GET | `/api/economia/transacciones` | con sesión | requireUser (router) | [economia.ts:846](../../api/src/routes/economia.ts#L846) |
| POST | `/api/economia/transacciones` | con sesión | requireUser (router), requirePolicy("economia/mint") | [economia.ts:863](../../api/src/routes/economia.ts#L863) |
| POST | `/api/economia/intercambios` | con sesión | requireUser (router) | [economia.ts:1007](../../api/src/routes/economia.ts#L1007) |
| POST | `/api/economia/intercambios/:id/aceptar` | con sesión | requireUser (router), requirePolicy("economia/mint") | [economia.ts:1107](../../api/src/routes/economia.ts#L1107) |
| POST | `/api/economia/intercambios/:id/cancelar` | con sesión | requireUser (router) | [economia.ts:1193](../../api/src/routes/economia.ts#L1193) |
| POST | `/api/economia/intercambios/:id/moderar` | con sesión | requireUser (router), requirePolicy("economia/moderate-intercambios") | [economia.ts:1221](../../api/src/routes/economia.ts#L1221) |
| POST | `/api/economia/compras` | con sesión | requireUser (router), requirePolicy("economia/compras") | [economia.ts:1275](../../api/src/routes/economia.ts#L1275) |
| GET | `/api/economia/modulos` | con sesión | requireUser (router) | [economia.ts:1343](../../api/src/routes/economia.ts#L1343) |
| PUT | `/api/economia/modulos/:moduloId` | con sesión | requireUser (router) | [economia.ts:1350](../../api/src/routes/economia.ts#L1350) |
| GET | `/api/economia/examenes` | con sesión | requireUser (router) | [economia.ts:1382](../../api/src/routes/economia.ts#L1382) |
| POST | `/api/economia/examenes` | con sesión | requireUser (router) | [economia.ts:1427](../../api/src/routes/economia.ts#L1427) |
| PATCH | `/api/economia/examenes/:id` | con sesión | requireUser (router) | [economia.ts:1469](../../api/src/routes/economia.ts#L1469) |
| GET | `/api/economia/examenes/:id/pujas` | con sesión | requireUser (router) | [economia.ts:1505](../../api/src/routes/economia.ts#L1505) |
| POST | `/api/economia/examenes/:id/pujas` | con sesión | requireUser (router) | [economia.ts:1542](../../api/src/routes/economia.ts#L1542) |
| GET | `/api/economia/examenes/puntos` | con sesión | requireUser (router) | [economia.ts:1647](../../api/src/routes/economia.ts#L1647) |
| POST | `/api/economia/examenes/:id/cerrar` | con sesión | requireUser (router), requirePolicy("economia/mint") | [economia.ts:1669](../../api/src/routes/economia.ts#L1669) |
| GET | `/api/economia/eventos` | con sesión | requireUser (router), requireUser | [economia.ts:1931](../../api/src/routes/economia.ts#L1931) |
| POST | `/api/economia/eventos` | con sesión | requireUser (router), requireAdminAuth | [economia.ts:1946](../../api/src/routes/economia.ts#L1946) |
| PATCH | `/api/economia/eventos/:id` | con sesión | requireUser (router), requireAdminAuth | [economia.ts:1968](../../api/src/routes/economia.ts#L1968) |
| DELETE | `/api/economia/eventos/:id` | con sesión | requireUser (router), requireAdminAuth | [economia.ts:1982](../../api/src/routes/economia.ts#L1982) |
| GET | `/api/admin/economia/recompensas` | con sesión | requireUser (router), requireAdminAuth | [economia.ts:1998](../../api/src/routes/economia.ts#L1998) |
| DELETE | `/api/admin/economia/recompensas/:id` | con sesión | requireUser (router), requireAdminAuth | [economia.ts:2020](../../api/src/routes/economia.ts#L2020) |
| GET | `/api/admin/economia/eventos` | con sesión | requireUser (router), requireAdminAuth | [economia.ts:2036](../../api/src/routes/economia.ts#L2036) |
| DELETE | `/api/admin/economia/eventos/:id` | con sesión | requireUser (router), requireAdminAuth | [economia.ts:2054](../../api/src/routes/economia.ts#L2054) |
| GET | `/api/admin/economia/validacion` | con sesión | requireUser (router), requireAdminAuth | [economia.ts:2070](../../api/src/routes/economia.ts#L2070) |
| GET | `/api/economia/riesgo` | con sesión | requireUser (router) | [economia.ts:2210](../../api/src/routes/economia.ts#L2210) |
| PUT | `/api/economia/riesgo/:aulaId` | con sesión | requireUser (router) | [economia.ts:2226](../../api/src/routes/economia.ts#L2226) |
| PATCH | `/api/economia/riesgo/:aulaId` | con sesión | requireUser (router) | [economia.ts:2250](../../api/src/routes/economia.ts#L2250) |
| GET | `/api/economia/metricas` | con sesión | requireUser (router) | [economia.ts:2291](../../api/src/routes/economia.ts#L2291) |
| GET | `/api/economia/ciclo-activo` | con sesión | requireUser (router) | [economia.ts:2348](../../api/src/routes/economia.ts#L2348) |
| GET | `/api/economia/proximos-ciclos` | con sesión | requireUser (router) | [economia.ts:2368](../../api/src/routes/economia.ts#L2368) |

## encuestas

[encuestas.ts](../../api/src/routes/encuestas.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/encuestas` | con sesión | requireUser, alcanceLectura | [encuestas.ts:66](../../api/src/routes/encuestas.ts#L66) |
| GET | `/api/encuestas/:id` | con sesión | requireUser, alcanceLectura | [encuestas.ts:80](../../api/src/routes/encuestas.ts#L80) |
| POST | `/api/encuestas` | con sesión | requireUser, requireStaff | [encuestas.ts:89](../../api/src/routes/encuestas.ts#L89) |
| PUT | `/api/encuestas/:id` | con sesión | requireUser, requireStaff | [encuestas.ts:121](../../api/src/routes/encuestas.ts#L121) |
| PATCH | `/api/encuestas/:id` | con sesión | requireUser, requireStaff | [encuestas.ts:151](../../api/src/routes/encuestas.ts#L151) |
| DELETE | `/api/encuestas/:id` | con sesión | requireUser, requireStaff | [encuestas.ts:181](../../api/src/routes/encuestas.ts#L181) |
| POST | `/api/encuestas/:id/votos` | con sesión | requireUser | [encuestas.ts:204](../../api/src/routes/encuestas.ts#L204) |
| GET | `/api/encuestas/:id/resultados` | con sesión | requireUser, alcanceLectura | [encuestas.ts:332](../../api/src/routes/encuestas.ts#L332) |

## enterprise

[enterprise.ts](../../api/src/routes/enterprise.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/enterprise/entitlements` | con sesión | requireUser (router), requireUser | [enterprise.ts:51](../../api/src/routes/enterprise.ts#L51) |
| GET | `/api/enterprise/miembros` | con sesión | requireUser (router), requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.MEMBERS) | [enterprise.ts:58](../../api/src/routes/enterprise.ts#L58) |
| GET | `/api/enterprise/dashboard` | con sesión | requireUser (router), requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.DASHBOARD) | [enterprise.ts:98](../../api/src/routes/enterprise.ts#L98) |
| GET | `/api/enterprise/modulos` | con sesión | requireUser (router), requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.MODULES) | [enterprise.ts:143](../../api/src/routes/enterprise.ts#L143) |
| GET | `/api/enterprise/aulas` | con sesión | requireUser (router), requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.CLASSROOMS) | [enterprise.ts:162](../../api/src/routes/enterprise.ts#L162) |
| POST | `/api/enterprise/aulas` | con sesión | requireUser (router), requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.CLASSROOMS) | [enterprise.ts:181](../../api/src/routes/enterprise.ts#L181) |
| GET | `/api/enterprise/mensajes` | con sesión | requireUser (router), requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.MESSAGES) | [enterprise.ts:319](../../api/src/routes/enterprise.ts#L319) |
| GET | `/api/enterprise/contratos` | con sesión | requireUser (router), requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.CONTRACTS) | [enterprise.ts:338](../../api/src/routes/enterprise.ts#L338) |
| GET | `/api/enterprise/billing` | con sesión | requireUser (router), requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.CONTRACTS) | [enterprise.ts:351](../../api/src/routes/enterprise.ts#L351) |
| GET | `/api/enterprise/reportes` | con sesión | requireUser (router), requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.REPORTS) | [enterprise.ts:401](../../api/src/routes/enterprise.ts#L401) |

## escuela-pasarelas

[escuela-pasarelas.ts](../../api/src/routes/escuela-pasarelas.ts) — PLAN-B Fase 5 — conexión de pasarela por escuela (onboarding).

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/escuelas/:escuelaId/pasarelas` | con sesión | requireUser | [escuela-pasarelas.ts:81](../../api/src/routes/escuela-pasarelas.ts#L81) |
| POST | `/api/escuelas/:escuelaId/pasarelas` | con sesión | requireUser | [escuela-pasarelas.ts:95](../../api/src/routes/escuela-pasarelas.ts#L95) |
| PATCH | `/api/escuelas/:escuelaId/pasarelas/:provider` | con sesión | requireUser | [escuela-pasarelas.ts:163](../../api/src/routes/escuela-pasarelas.ts#L163) |
| GET | `/api/escuelas/:escuelaId/pasarelas/mercadopago/authorize` | con sesión | requireUser | [escuela-pasarelas.ts:201](../../api/src/routes/escuela-pasarelas.ts#L201) |
| GET | `/api/escuelas/pasarelas/mercadopago/callback` | con sesión | — | [escuela-pasarelas.ts:231](../../api/src/routes/escuela-pasarelas.ts#L231) |

## escuelas

[escuelas.ts](../../api/src/routes/escuelas.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/escuelas` | con sesión | requireAdmin, escuelasMutationLimiter | [escuelas.ts:53](../../api/src/routes/escuelas.ts#L53) |
| POST | `/api/escuelas/solicitar` | con sesión | requireUser, escuelasMutationLimiter | [escuelas.ts:98](../../api/src/routes/escuelas.ts#L98) |
| GET | `/api/escuelas/solicitudes` | con sesión | requireAdmin | [escuelas.ts:153](../../api/src/routes/escuelas.ts#L153) |
| POST | `/api/escuelas/:id/verificar` | con sesión | requireAdmin | [escuelas.ts:188](../../api/src/routes/escuelas.ts#L188) |
| PATCH | `/api/escuelas/:id/directivo-principal` | con sesión | requireAdmin | [escuelas.ts:229](../../api/src/routes/escuelas.ts#L229) |
| GET | `/api/escuelas` | con sesión | requireUser | [escuelas.ts:278](../../api/src/routes/escuelas.ts#L278) |
| GET | `/api/escuelas/code/:code` | con sesión | — | [escuelas.ts:297](../../api/src/routes/escuelas.ts#L297) |
| GET | `/api/escuelas/:id` | con sesión | requireUser | [escuelas.ts:306](../../api/src/routes/escuelas.ts#L306) |
| PATCH | `/api/escuelas/:id/branding` | con sesión | requireUser, escuelasMutationLimiter | [escuelas.ts:319](../../api/src/routes/escuelas.ts#L319) |
| PATCH | `/api/escuelas/:id` | con sesión | requireUser, escuelasMutationLimiter | [escuelas.ts:344](../../api/src/routes/escuelas.ts#L344) |

## estadisticas

[estadisticas.ts](../../api/src/routes/estadisticas.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/estadisticas/profesor` | con sesión | requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.REPORTS), requirePolicy("estadisticas/read") | [estadisticas.ts:340](../../api/src/routes/estadisticas.ts#L340) |
| GET | `/api/estadisticas/profesor/export` | con sesión | requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.REPORTS), requirePolicy("estadisticas/export") | [estadisticas.ts:356](../../api/src/routes/estadisticas.ts#L356) |
| GET | `/api/estadisticas/quizzes/aula/:aulaId` | con sesión | requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.QUIZZES), requirePolicy("estadisticas/read") | [estadisticas.ts:394](../../api/src/routes/estadisticas.ts#L394) |
| GET | `/api/estadisticas/quizzes/docente/:docenteId` | con sesión | requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.QUIZZES), requirePolicy("estadisticas/read") | [estadisticas.ts:416](../../api/src/routes/estadisticas.ts#L416) |
| GET | `/api/estadisticas/quizzes/institucion/:institucionId` | con sesión | requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.QUIZZES), requirePolicy("estadisticas/read") | [estadisticas.ts:440](../../api/src/routes/estadisticas.ts#L440) |
| GET | `/api/estadisticas/cuestionarios/:quizId/preguntas` | con sesión | requireUser, requirePolicy("estadisticas/read") | [estadisticas.ts:467](../../api/src/routes/estadisticas.ts#L467) |

## examen-tickets

[examen-tickets.ts](../../api/src/routes/examen-tickets.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/economia/examenes/:id/tickets` | con sesión | requireUser | [examen-tickets.ts:36](../../api/src/routes/examen-tickets.ts#L36) |
| GET | `/api/quiz-attempts/:id/tickets` | con sesión | requireUser | [examen-tickets.ts:53](../../api/src/routes/examen-tickets.ts#L53) |
| POST | `/api/quiz-attempts/:id/canjear-tickets` | con sesión | requireUser | [examen-tickets.ts:72](../../api/src/routes/examen-tickets.ts#L72) |

## favoritos

[favoritos.ts](../../api/src/routes/favoritos.ts) — Documento 17 — módulos favoritos y (L5) valoración de módulos.

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/modulos-favoritos` | con sesión | requireUser | [favoritos.ts:12](../../api/src/routes/favoritos.ts#L12) |
| PUT | `/api/modulos-favoritos/:moduloId` | con sesión | requireUser | [favoritos.ts:19](../../api/src/routes/favoritos.ts#L19) |
| DELETE | `/api/modulos-favoritos/:moduloId` | con sesión | requireUser | [favoritos.ts:32](../../api/src/routes/favoritos.ts#L32) |
| GET | `/api/modulos-valoraciones` | con sesión | requireUser | [favoritos.ts:56](../../api/src/routes/favoritos.ts#L56) |
| GET | `/api/modulos/:moduloId/valoracion` | con sesión | requireUser | [favoritos.ts:62](../../api/src/routes/favoritos.ts#L62) |
| PUT | `/api/modulos/:moduloId/valoracion` | con sesión | requireUser | [favoritos.ts:73](../../api/src/routes/favoritos.ts#L73) |

## formulas

[formulas.ts](../../api/src/routes/formulas.ts) — PLAN-E §19 (F2) — banco de fórmulas.

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/formulas` | con sesión | requireUser | [formulas.ts:67](../../api/src/routes/formulas.ts#L67) |
| POST | `/api/formulas` | con sesión | requireUser | [formulas.ts:124](../../api/src/routes/formulas.ts#L124) |
| PUT | `/api/formulas/:id` | con sesión | requireUser | [formulas.ts:167](../../api/src/routes/formulas.ts#L167) |
| DELETE | `/api/formulas/:id` | con sesión | requireUser | [formulas.ts:212](../../api/src/routes/formulas.ts#L212) |

## generators

[generators.ts](../../api/src/routes/generators.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/generators` | **pública** | — | [generators.ts:30](../../api/src/routes/generators.ts#L30) |
| GET | `/api/generators/:category/:name/docs` | **pública** | — | [generators.ts:76](../../api/src/routes/generators.ts#L76) |
| GET | `/api/generators/:category/:name` | **pública** | — | [generators.ts:92](../../api/src/routes/generators.ts#L92) |

## geonames

[geonames.ts](../../api/src/routes/geonames.ts) — routes/geonames.ts GET /api/maps/geonames/buscar?q=<término>&limite=<n> Búsqueda de lugares (países/ciudades) para el "Buscar lugar" del editor de mapas (`Ma…

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/maps/geonames/buscar` | **pública** | — | [geonames.ts:17](../../api/src/routes/geonames.ts#L17) |

## health

[health.ts](../../api/src/routes/health.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/health` | **pública** | — | [health.ts:5](../../api/src/routes/health.ts#L5) |

## herramientas

[herramientas.ts](../../api/src/routes/herramientas.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/herramientas/tabla-periodica` | **pública** | — | [herramientas.ts:9](../../api/src/routes/herramientas.ts#L9) |

## instrumentos

[instrumentos.ts](../../api/src/routes/instrumentos.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/instrumentos/plazo-fijo` | con sesión | requireUser | [instrumentos.ts:61](../../api/src/routes/instrumentos.ts#L61) |
| POST | `/api/instrumentos/plazo-fijo` | con sesión | requireUser | [instrumentos.ts:75](../../api/src/routes/instrumentos.ts#L75) |
| POST | `/api/instrumentos/plazo-fijo/:id/rescatar` | con sesión | requireUser | [instrumentos.ts:134](../../api/src/routes/instrumentos.ts#L134) |
| GET | `/api/instrumentos/fci` | con sesión | requireUser | [instrumentos.ts:188](../../api/src/routes/instrumentos.ts#L188) |
| POST | `/api/instrumentos/fci` | con sesión | requireUser | [instrumentos.ts:203](../../api/src/routes/instrumentos.ts#L203) |
| POST | `/api/instrumentos/fci/:id/rescatar` | con sesión | requireUser | [instrumentos.ts:269](../../api/src/routes/instrumentos.ts#L269) |

## invitaciones

[invitaciones.ts](../../api/src/routes/invitaciones.ts) — PLAN-roles-v3 A3 — solicitudes e invitaciones de rol.

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/invitaciones` | con sesión | requireUser | [invitaciones.ts:56](../../api/src/routes/invitaciones.ts#L56) |
| GET | `/api/invitaciones` | con sesión | requireUser | [invitaciones.ts:141](../../api/src/routes/invitaciones.ts#L141) |
| POST | `/api/invitaciones/:id/responder` | con sesión | requireUser | [invitaciones.ts:164](../../api/src/routes/invitaciones.ts#L164) |

## libros

[libros.ts](../../api/src/routes/libros.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/libros` | con sesión | requireUser | [libros.ts:265](../../api/src/routes/libros.ts#L265) |
| POST | `/api/libros/:id/duplicar` | con sesión | requireUser | [libros.ts:436](../../api/src/routes/libros.ts#L436) |
| GET | `/api/libros` | con sesión | requireUser | [libros.ts:484](../../api/src/routes/libros.ts#L484) |
| GET | `/api/libros/:id` | con sesión | requireUser | [libros.ts:650](../../api/src/routes/libros.ts#L650) |
| PATCH | `/api/libros/:id/visibility` | con sesión | requireUser | [libros.ts:730](../../api/src/routes/libros.ts#L730) |

## maps

[maps.ts](../../api/src/routes/maps.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/maps/manifest` | **pública** | — | [maps.ts:40](../../api/src/routes/maps.ts#L40) |
| GET | `/api/maps/manifest.meta` | **pública** | — | [maps.ts:60](../../api/src/routes/maps.ts#L60) |
| GET | `/api/maps/*file` | **pública** | — | [maps.ts:83](../../api/src/routes/maps.ts#L83) |

## materiales

[materiales.ts](../../api/src/routes/materiales.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/materiales` | con sesión | requireUser | [materiales.ts:52](../../api/src/routes/materiales.ts#L52) |
| POST | `/api/materiales/:id/compartir` | con sesión | requireUser | [materiales.ts:205](../../api/src/routes/materiales.ts#L205) |
| GET | `/api/materiales/:id/download` | con sesión | requireUser | [materiales.ts:256](../../api/src/routes/materiales.ts#L256) |
| POST | `/api/materiales/guardados` | con sesión | requireUser | [materiales.ts:297](../../api/src/routes/materiales.ts#L297) |
| POST | `/api/materiales/guardados/:id/versiones` | con sesión | requireUser | [materiales.ts:348](../../api/src/routes/materiales.ts#L348) |
| GET | `/api/materiales/guardados/:id` | con sesión | requireUser | [materiales.ts:392](../../api/src/routes/materiales.ts#L392) |

## media

[media.ts](../../api/src/routes/media.ts) — Subida y servicio de archivos multimedia (PNG, audio, video, PDF) para los bloques de contenido del editor de plantillas VBLang (WO-06) y los nuevos adjuntos…

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/media/:archivo` | **pública** | — | [media.ts:287](../../api/src/routes/media.ts#L287) |
| POST | `/api/media/upload` | con sesión | requireUser, limitarSimultaneas, controlarCupoDiario, leerCuerpoSegunTipo | [media.ts:469](../../api/src/routes/media.ts#L469) |

## membresias

[membresias.ts](../../api/src/routes/membresias.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/membresias/mis-escuelas` | con sesión | requireUser | [membresias.ts:10](../../api/src/routes/membresias.ts#L10) |

## mensajeria

[mensajeria.ts](../../api/src/routes/mensajeria.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/mensajeria/hilos` | con sesión | requireUser | [mensajeria.ts:99](../../api/src/routes/mensajeria.ts#L99) |
| GET | `/api/mensajeria/hilos/:hiloId` | con sesión | requireUser | [mensajeria.ts:217](../../api/src/routes/mensajeria.ts#L217) |
| POST | `/api/mensajeria/hilos` | con sesión | requireUser | [mensajeria.ts:298](../../api/src/routes/mensajeria.ts#L298) |
| GET | `/api/mensajeria/no-leidos` | con sesión | requireUser | [mensajeria.ts:331](../../api/src/routes/mensajeria.ts#L331) |
| GET | `/api/mensajeria/avisos` | con sesión | requireUser | [mensajeria.ts:373](../../api/src/routes/mensajeria.ts#L373) |
| POST | `/api/mensajeria/avisos` | con sesión | requireUser | [mensajeria.ts:425](../../api/src/routes/mensajeria.ts#L425) |
| POST | `/api/mensajeria/avisos/:id/leer` | con sesión | requireUser | [mensajeria.ts:472](../../api/src/routes/mensajeria.ts#L472) |
| PUT | `/api/mensajeria/avisos/:id` | con sesión | requireUser | [mensajeria.ts:510](../../api/src/routes/mensajeria.ts#L510) |
| DELETE | `/api/mensajeria/avisos/:id` | con sesión | requireUser | [mensajeria.ts:554](../../api/src/routes/mensajeria.ts#L554) |
| GET | `/api/mensajeria/usuarios` | con sesión | requireUser | [mensajeria.ts:570](../../api/src/routes/mensajeria.ts#L570) |
| POST | `/api/mensajeria/mensajes/:mensajeId/reportar` | con sesión | requireUser | [mensajeria.ts:631](../../api/src/routes/mensajeria.ts#L631) |

## mis-datos

[mis-datos.ts](../../api/src/routes/mis-datos.ts) — L14 — derechos del titular de los datos por autoservicio (Ley 25.326, arts.

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/mis-datos` | con sesión | requireUser | [mis-datos.ts:22](../../api/src/routes/mis-datos.ts#L22) |
| POST | `/api/mis-datos/baja` | con sesión | requireUser | [mis-datos.ts:68](../../api/src/routes/mis-datos.ts#L68) |

## moderacion

[moderacion.ts](../../api/src/routes/moderacion.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/moderacion/clases-publicas` | con sesión | requireUser (router) | [moderacion.ts:60](../../api/src/routes/moderacion.ts#L60) |
| GET | `/api/moderacion/mensajes-reportados` | con sesión | requireUser (router) | [moderacion.ts:79](../../api/src/routes/moderacion.ts#L79) |
| POST | `/api/moderacion/mensajes-reportados/:id/resolver` | con sesión | requireUser (router) | [moderacion.ts:95](../../api/src/routes/moderacion.ts#L95) |
| POST | `/api/moderacion/usuarios/:id/ban` | con sesión | requireUser (router) | [moderacion.ts:128](../../api/src/routes/moderacion.ts#L128) |
| POST | `/api/moderacion/usuarios/:id/desbanear` | con sesión | requireUser (router) | [moderacion.ts:174](../../api/src/routes/moderacion.ts#L174) |
| POST | `/api/moderacion/usuarios/:id/advertencias` | con sesión | requireUser (router) | [moderacion.ts:210](../../api/src/routes/moderacion.ts#L210) |

## modulos

[modulos.ts](../../api/src/routes/modulos.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/modulos/buscar` | con sesión | — | [modulos.ts:347](../../api/src/routes/modulos.ts#L347) |
| GET | `/api/modulos` | con sesión | — | [modulos.ts:417](../../api/src/routes/modulos.ts#L417) |
| GET | `/api/modulos/:id` | con sesión | requireUser | [modulos.ts:509](../../api/src/routes/modulos.ts#L509) |
| POST | `/api/modulos/:id/duplicar` | con sesión | requireUser | [modulos.ts:936](../../api/src/routes/modulos.ts#L936) |
| POST | `/api/modulos` | con sesión | requireUser | [modulos.ts:1005](../../api/src/routes/modulos.ts#L1005) |
| PUT | `/api/modulos/:id` | con sesión | requireUser | [modulos.ts:1531](../../api/src/routes/modulos.ts#L1531) |
| PATCH | `/api/modulos/:id` | con sesión | requireUser | [modulos.ts:1636](../../api/src/routes/modulos.ts#L1636) |
| DELETE | `/api/modulos/:id` | con sesión | requireUser | [modulos.ts:1732](../../api/src/routes/modulos.ts#L1732) |
| GET | `/api/modulos/:id/invitados` | con sesión | requireUser | [modulos.ts:1803](../../api/src/routes/modulos.ts#L1803) |
| POST | `/api/modulos/:id/invitados` | con sesión | requireUser | [modulos.ts:1818](../../api/src/routes/modulos.ts#L1818) |
| DELETE | `/api/modulos/:id/invitados/:usuarioId` | con sesión | requireUser | [modulos.ts:1841](../../api/src/routes/modulos.ts#L1841) |
| GET | `/api/modulos/:id/desbloqueos` | con sesión | requireUser | [modulos.ts:1857](../../api/src/routes/modulos.ts#L1857) |
| POST | `/api/modulos/:id/desbloqueos` | con sesión | requireUser | [modulos.ts:1884](../../api/src/routes/modulos.ts#L1884) |
| DELETE | `/api/modulos/:id/desbloqueos/:desbloqueoId` | con sesión | requireUser | [modulos.ts:1913](../../api/src/routes/modulos.ts#L1913) |
| GET | `/api/quizzes/:quizId/meta` | con sesión | requireUser | [modulos.ts:2023](../../api/src/routes/modulos.ts#L2023) |
| PATCH | `/api/quizzes/:quizId/meta` | con sesión | requireUser | [modulos.ts:2048](../../api/src/routes/modulos.ts#L2048) |
| GET | `/api/quizzes` | con sesión | requireUser | [modulos.ts:2121](../../api/src/routes/modulos.ts#L2121) |
| POST | `/api/quizzes` | con sesión | requireUser | [modulos.ts:2223](../../api/src/routes/modulos.ts#L2223) |
| POST | `/api/quizzes/:quizId/usar-en-modulo` | con sesión | requireUser | [modulos.ts:2310](../../api/src/routes/modulos.ts#L2310) |
| DELETE | `/api/quizzes/:quizId` | con sesión | requireUser | [modulos.ts:2387](../../api/src/routes/modulos.ts#L2387) |
| POST | `/api/quizzes/:quizId/restaurar` | con sesión | requireUser | [modulos.ts:2415](../../api/src/routes/modulos.ts#L2415) |
| GET | `/api/quizzes/:quizId/preguntas` | con sesión | requireUser | [modulos.ts:2439](../../api/src/routes/modulos.ts#L2439) |
| PUT | `/api/quizzes/:quizId/preguntas` | con sesión | requireUser | [modulos.ts:2463](../../api/src/routes/modulos.ts#L2463) |

## offline

[offline.ts](../../api/src/routes/offline.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/offline/permiso` | con sesión | createRateLimiter({ windowMs: 60 * 60 * 1000, limit: 30 }), requireUser | [offline.ts:57](../../api/src/routes/offline.ts#L57) |
| GET | `/api/offline/paquetes` | **pública** | limitePaquetes | [offline.ts:118](../../api/src/routes/offline.ts#L118) |
| GET | `/api/offline/paquetes/archivo/:archivo` | **pública** | limitePaquetes | [offline.ts:122](../../api/src/routes/offline.ts#L122) |
| GET | `/api/offline/descargas` | **pública** | limiteDescargas | [offline.ts:161](../../api/src/routes/offline.ts#L161) |
| GET | `/api/offline/descargas/archivo/:archivo` | **pública** | limiteDescargas | [offline.ts:166](../../api/src/routes/offline.ts#L166) |
| GET | `/api/offline/escuela` | **pública** | createRateLimiter({ windowMs: 15 * 60 * 1000, limit: 60 }) | [offline.ts:190](../../api/src/routes/offline.ts#L190) |
| POST | `/api/offline/sync` | **pública** | createRateLimiter({ windowMs: 15 * 60 * 1000, limit: 120 }) | [offline.ts:286](../../api/src/routes/offline.ts#L286) |

## padres

[padres.ts](../../api/src/routes/padres.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/hijos` | con sesión | requireUser | [padres.ts:83](../../api/src/routes/padres.ts#L83) |
| POST | `/api/padres/crear-cuenta-alumno` | con sesión | requireUser | [padres.ts:167](../../api/src/routes/padres.ts#L167) |
| GET | `/api/padres/hijos/:id/limites` | con sesión | requireUser | [padres.ts:202](../../api/src/routes/padres.ts#L202) |
| PATCH | `/api/padres/hijos/:id/limites` | con sesión | requireUser | [padres.ts:223](../../api/src/routes/padres.ts#L223) |
| POST | `/api/padres/hijos/:id/revocar` | con sesión | requireUser | [padres.ts:268](../../api/src/routes/padres.ts#L268) |
| GET | `/api/padres/hijos/:id/actividades` | con sesión | requireUser | [padres.ts:288](../../api/src/routes/padres.ts#L288) |
| GET | `/api/padres/hijos/:id/boletin` | con sesión | requireUser | [padres.ts:365](../../api/src/routes/padres.ts#L365) |
| GET | `/api/padres/hijos/:id/aulas` | con sesión | requireUser | [padres.ts:464](../../api/src/routes/padres.ts#L464) |
| GET | `/api/padres/hijos/:id/asistencia` | con sesión | requireUser | [padres.ts:503](../../api/src/routes/padres.ts#L503) |

## pages

[pages.ts](../../api/src/routes/pages.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/pages` | con sesión | requireUser, requireStaff, limitePost | [pages.ts:35](../../api/src/routes/pages.ts#L35) |
| GET | `/api/pages` | con sesión | requireUser | [pages.ts:54](../../api/src/routes/pages.ts#L54) |
| GET | `/api/pages/:id` | con sesión | requireUser | [pages.ts:82](../../api/src/routes/pages.ts#L82) |

## payments

[payments.ts](../../api/src/routes/payments.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/payments/initiate` | con sesión | requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.CONTRACTS) | [payments.ts:34](../../api/src/routes/payments.ts#L34) |
| POST | `/api/payments/webhook` | con sesión | — | [payments.ts:88](../../api/src/routes/payments.ts#L88) |
| GET | `/api/enterprise/payments` | con sesión | requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.CONTRACTS) | [payments.ts:154](../../api/src/routes/payments.ts#L154) |

## pedagogico

[pedagogico.ts](../../api/src/routes/pedagogico.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/pedagogico/umbral/:quizId` | con sesión | requireUser | [pedagogico.ts:22](../../api/src/routes/pedagogico.ts#L22) |
| POST | `/api/pedagogico/umbral` | con sesión | requireUser | [pedagogico.ts:31](../../api/src/routes/pedagogico.ts#L31) |
| GET | `/api/pedagogico/riesgo/:aulaId` | con sesión | requireUser | [pedagogico.ts:71](../../api/src/routes/pedagogico.ts#L71) |
| POST | `/api/pedagogico/desbloquear` | con sesión | requireUser | [pedagogico.ts:147](../../api/src/routes/pedagogico.ts#L147) |
| GET | `/api/pedagogico/modo-aula/:aulaId` | con sesión | requireUser | [pedagogico.ts:215](../../api/src/routes/pedagogico.ts#L215) |
| POST | `/api/pedagogico/modo-aula` | con sesión | requireUser | [pedagogico.ts:233](../../api/src/routes/pedagogico.ts#L233) |

## plantillas

[plantillas.ts](../../api/src/routes/plantillas.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/plantillas/batch` | con sesión | requireUser | [plantillas.ts:110](../../api/src/routes/plantillas.ts#L110) |
| GET | `/api/plantillas` | con sesión | requireUser | [plantillas.ts:146](../../api/src/routes/plantillas.ts#L146) |
| GET | `/api/plantillas/:id` | con sesión | requireUser | [plantillas.ts:270](../../api/src/routes/plantillas.ts#L270) |
| POST | `/api/plantillas` | con sesión | requireUser | [plantillas.ts:296](../../api/src/routes/plantillas.ts#L296) |
| PUT | `/api/plantillas/:id` | con sesión | requireUser | [plantillas.ts:366](../../api/src/routes/plantillas.ts#L366) |
| DELETE | `/api/plantillas/:id` | con sesión | requireUser | [plantillas.ts:458](../../api/src/routes/plantillas.ts#L458) |
| POST | `/api/plantillas/:id/clonar` | con sesión | requireUser | [plantillas.ts:582](../../api/src/routes/plantillas.ts#L582) |
| POST | `/api/plantillas/:id/fork` | con sesión | requireUser | [plantillas.ts:587](../../api/src/routes/plantillas.ts#L587) |
| GET | `/api/admin/plantillas/pendientes` | con sesión | requireUser | [plantillas.ts:594](../../api/src/routes/plantillas.ts#L594) |
| POST | `/api/admin/plantillas/:id/aprobar` | con sesión | requireUser | [plantillas.ts:647](../../api/src/routes/plantillas.ts#L647) |
| POST | `/api/admin/plantillas/:id/rechazar` | con sesión | requireUser | [plantillas.ts:692](../../api/src/routes/plantillas.ts#L692) |
| GET | `/api/plantillas/:id/versions` | con sesión | requireUser | [plantillas.ts:732](../../api/src/routes/plantillas.ts#L732) |

## profesor

[profesor.ts](../../api/src/routes/profesor.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/profesor/menu` | con sesión | requireUser (router) | [profesor.ts:100](../../api/src/routes/profesor.ts#L100) |
| GET | `/api/profesor/asistencia` | con sesión | requireUser (router) | [profesor.ts:365](../../api/src/routes/profesor.ts#L365) |
| GET | `/api/profesor/cursos` | con sesión | requireUser (router) | [profesor.ts:415](../../api/src/routes/profesor.ts#L415) |
| GET | `/api/profesor/calificaciones` | con sesión | requireUser (router) | [profesor.ts:435](../../api/src/routes/profesor.ts#L435) |

## progreso

[progreso.ts](../../api/src/routes/progreso.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/progreso` | con sesión | requireUser, requirePolicy("progreso/write") | [progreso.ts:129](../../api/src/routes/progreso.ts#L129) |
| GET | `/api/progreso` | con sesión | requireUser, requirePolicy("progreso/read") | [progreso.ts:186](../../api/src/routes/progreso.ts#L186) |
| GET | `/api/progreso/estudiante` | con sesión | requireUser | [progreso.ts:251](../../api/src/routes/progreso.ts#L251) |
| GET | `/api/progreso/aula-matriz` | con sesión | requireUser | [progreso.ts:326](../../api/src/routes/progreso.ts#L326) |
| GET | `/api/progreso/hijos` | con sesión | requireUser | [progreso.ts:436](../../api/src/routes/progreso.ts#L436) |
| GET | `/api/progreso/hijos/:id` | con sesión | requireUser | [progreso.ts:536](../../api/src/routes/progreso.ts#L536) |
| PATCH | `/api/progreso/:moduloId` | con sesión | requireUser, requirePolicy("progreso/write") | [progreso.ts:617](../../api/src/routes/progreso.ts#L617) |

## publicaciones

[publicaciones.ts](../../api/src/routes/publicaciones.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/aulas/:id/publicaciones` | con sesión | requireUser, requirePolicy("publicaciones/read"), requireClassroomScope(…) | [publicaciones.ts:67](../../api/src/routes/publicaciones.ts#L67) |
| POST | `/api/aulas/:id/publicaciones` | con sesión | requireUser, publicacionesLimiter, requirePolicy("publicaciones/create"), requireClassroomScope(…) | [publicaciones.ts:113](../../api/src/routes/publicaciones.ts#L113) |
| PATCH | `/api/aulas/:id/publicaciones/:pubId` | con sesión | requireUser, requireClassroomScope(…) | [publicaciones.ts:188](../../api/src/routes/publicaciones.ts#L188) |
| DELETE | `/api/aulas/:id/publicaciones/:pubId` | con sesión | requireUser, requireClassroomScope(…) | [publicaciones.ts:228](../../api/src/routes/publicaciones.ts#L228) |
| GET | `/api/aulas/:id/publicaciones/:pubId/comentarios` | con sesión | requireUser, requirePolicy("publicaciones/read"), requireClassroomScope(…) | [publicaciones.ts:270](../../api/src/routes/publicaciones.ts#L270) |
| POST | `/api/aulas/:id/publicaciones/:pubId/comentarios` | con sesión | requireUser, publicacionesLimiter, requirePolicy("publicaciones/comment"), requireClassroomScope(…) | [publicaciones.ts:313](../../api/src/routes/publicaciones.ts#L313) |
| POST | `/api/aulas/:id/publicaciones/:pubId/fijar` | con sesión | requireUser | [publicaciones.ts:402](../../api/src/routes/publicaciones.ts#L402) |

## push-tokens

[push-tokens.ts](../../api/src/routes/push-tokens.ts) — PLAN-R Parte 5 — registro de tokens de push (Expo) de la app móvil.

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/push-tokens` | con sesión | requireUser | [push-tokens.ts:31](../../api/src/routes/push-tokens.ts#L31) |
| DELETE | `/api/push-tokens/:token` | con sesión | requireUser | [push-tokens.ts:59](../../api/src/routes/push-tokens.ts#L59) |

## quiz-attempts

[quiz-attempts.ts](../../api/src/routes/quiz-attempts.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/quiz-attempts` | con sesión | requireUser | [quiz-attempts.ts:328](../../api/src/routes/quiz-attempts.ts#L328) |
| GET | `/api/quiz-attempts` | con sesión | requireUser | [quiz-attempts.ts:524](../../api/src/routes/quiz-attempts.ts#L524) |
| GET | `/api/quiz-attempts/summary` | con sesión | requireUser | [quiz-attempts.ts:702](../../api/src/routes/quiz-attempts.ts#L702) |
| GET | `/api/quiz-attempts/pending-grading` | con sesión | requireUser | [quiz-attempts.ts:820](../../api/src/routes/quiz-attempts.ts#L820) |
| GET | `/api/quiz-attempts/:id` | con sesión | requireUser | [quiz-attempts.ts:906](../../api/src/routes/quiz-attempts.ts#L906) |
| GET | `/api/quiz-attempts/:id/staff` | con sesión | requireUser | [quiz-attempts.ts:1106](../../api/src/routes/quiz-attempts.ts#L1106) |
| POST | `/api/quiz-attempts/:id/answer` | con sesión | requireUser | [quiz-attempts.ts:1160](../../api/src/routes/quiz-attempts.ts#L1160) |
| PATCH | `/api/quiz-attempts/:id` | con sesión | requireUser | [quiz-attempts.ts:1266](../../api/src/routes/quiz-attempts.ts#L1266) |
| POST | `/api/quiz-attempts/:id/submit` | con sesión | requireUser | [quiz-attempts.ts:1772](../../api/src/routes/quiz-attempts.ts#L1772) |
| POST | `/api/quiz-attempts/:id/grade` | con sesión | requireUser | [quiz-attempts.ts:1887](../../api/src/routes/quiz-attempts.ts#L1887) |
| POST | `/api/quiz-attempts/:id/competencia` | con sesión | requireUser | [quiz-attempts.ts:2074](../../api/src/routes/quiz-attempts.ts#L2074) |
| GET | `/api/quiz-attempts/competencia/:quizId/ranking` | con sesión | requireUser | [quiz-attempts.ts:2135](../../api/src/routes/quiz-attempts.ts#L2135) |

## quiz-banco

[quiz-banco.ts](../../api/src/routes/quiz-banco.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/quizzes/banco` | con sesión | requireUser | [quiz-banco.ts:45](../../api/src/routes/quiz-banco.ts#L45) |
| GET | `/api/quizzes/banco/:quizId/questions` | con sesión | requireUser | [quiz-banco.ts:178](../../api/src/routes/quiz-banco.ts#L178) |

## quiz-repaso

[quiz-repaso.ts](../../api/src/routes/quiz-repaso.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/quiz-attempts/:id/repaso` | con sesión | requireUser | [quiz-repaso.ts:29](../../api/src/routes/quiz-repaso.ts#L29) |

## readonly

[readonly.ts](../../api/src/routes/readonly.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/readonly/catalogo` | con sesión | — | [readonly.ts:107](../../api/src/routes/readonly.ts#L107) |

## registro

[registro.ts](../../api/src/routes/registro.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/registro/opciones` | **pública** | — | [registro.ts:37](../../api/src/routes/registro.ts#L37) |

## reportes-v2

[reportes-v2.ts](../../api/src/routes/reportes-v2.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/v2/reportes/boletin/:aulaId` | con sesión | requireUser | [reportes-v2.ts:19](../../api/src/routes/reportes-v2.ts#L19) |
| GET | `/api/v2/reportes/asistencia/:aulaId` | con sesión | requireUser | [reportes-v2.ts:157](../../api/src/routes/reportes-v2.ts#L157) |
| GET | `/api/v2/reportes/progreso/:aulaId` | con sesión | requireUser | [reportes-v2.ts:200](../../api/src/routes/reportes-v2.ts#L200) |
| GET | `/api/v2/reportes/escuela` | con sesión | requireUser | [reportes-v2.ts:271](../../api/src/routes/reportes-v2.ts#L271) |

## reportes

[reportes.ts](../../api/src/routes/reportes.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/vinculos/validar` | con sesión | requireUser | [reportes.ts:62](../../api/src/routes/reportes.ts#L62) |
| GET | `/api/estadisticas/hijos/:hijoId` | con sesión | requireUser | [reportes.ts:71](../../api/src/routes/reportes.ts#L71) |
| GET | `/api/informes/hijos/:hijoId` | con sesión | requireUser | [reportes.ts:86](../../api/src/routes/reportes.ts#L86) |
| GET | `/api/reportes/profesor` | con sesión | requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.REPORTS), requirePolicy("reportes/read") | [reportes.ts:493](../../api/src/routes/reportes.ts#L493) |
| GET | `/api/reportes/admin` | con sesión | requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.REPORTS), requirePolicy("reportes/read") | [reportes.ts:500](../../api/src/routes/reportes.ts#L500) |
| GET | `/api/reportes/economia` | con sesión | requireUser, requireEnterpriseFeature(ENTERPRISE_FEATURES.ECONOMY), requirePolicy("reportes/read") | [reportes.ts:508](../../api/src/routes/reportes.ts#L508) |

## resource-links

[resource-links.ts](../../api/src/routes/resource-links.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/aulas/:aulaId/resource-links` | con sesión | requireUser, requirePolicy("resource-links/read"), requireClassroomScope(…) | [resource-links.ts:34](../../api/src/routes/resource-links.ts#L34) |
| POST | `/api/aulas/:aulaId/resource-links` | con sesión | requireUser, requirePolicy("resource-links/write"), requireClassroomScope(…) | [resource-links.ts:69](../../api/src/routes/resource-links.ts#L69) |
| PUT | `/api/aulas/:aulaId/resource-links/:id` | con sesión | requireUser, requirePolicy("resource-links/write"), requireClassroomScope(…) | [resource-links.ts:127](../../api/src/routes/resource-links.ts#L127) |
| PATCH | `/api/aulas/:aulaId/resource-links/:id` | con sesión | requireUser, requirePolicy("resource-links/write"), requireClassroomScope(…) | [resource-links.ts:176](../../api/src/routes/resource-links.ts#L176) |
| DELETE | `/api/aulas/:aulaId/resource-links/:id` | con sesión | requireUser, requirePolicy("resource-links/write"), requireClassroomScope(…) | [resource-links.ts:225](../../api/src/routes/resource-links.ts#L225) |

## revision-escuela

[revision-escuela.ts](../../api/src/routes/revision-escuela.ts) — PLAN-roles-v3 C — cola de revisión POSTERIOR de la escuela.

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/escuela/revision` | con sesión | requireUser | [revision-escuela.ts:36](../../api/src/routes/revision-escuela.ts#L36) |
| POST | `/api/escuela/revision/quiz/:id/ocultar` | con sesión | requireUser | [revision-escuela.ts:131](../../api/src/routes/revision-escuela.ts#L131) |
| POST | `/api/escuela/revision/plantilla/:id/ocultar` | con sesión | requireUser | [revision-escuela.ts:134](../../api/src/routes/revision-escuela.ts#L134) |

## roles

[roles.ts](../../api/src/routes/roles.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/solicitar-rol` | con sesión | requireUser | [roles.ts:114](../../api/src/routes/roles.ts#L114) |

## seed

[seed.ts](../../api/src/routes/seed.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/seed/modulos` | con sesión | requireAdmin | [seed.ts:7](../../api/src/routes/seed.ts#L7) |
| POST | `/api/seed/prompts-generadores` | con sesión | requireAdmin | [seed.ts:111](../../api/src/routes/seed.ts#L111) |

## subastas-ticket

[subastas-ticket.ts](../../api/src/routes/subastas-ticket.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/economia/subastas-ticket/estado` | con sesión | requireUser, requirePolicy("economia/mint") | [subastas-ticket.ts:82](../../api/src/routes/subastas-ticket.ts#L82) |
| POST | `/api/economia/subastas-ticket` | con sesión | requireUser, requirePolicy("economia/mint") | [subastas-ticket.ts:104](../../api/src/routes/subastas-ticket.ts#L104) |
| POST | `/api/economia/tickets/reventa` | con sesión | requireUser | [subastas-ticket.ts:179](../../api/src/routes/subastas-ticket.ts#L179) |
| GET | `/api/economia/tickets/reventa/opciones` | con sesión | requireUser | [subastas-ticket.ts:248](../../api/src/routes/subastas-ticket.ts#L248) |
| POST | `/api/economia/tickets/reventa/:id/cancelar` | con sesión | requireUser | [subastas-ticket.ts:285](../../api/src/routes/subastas-ticket.ts#L285) |
| GET | `/api/economia/tickets/reventa` | con sesión | requireUser | [subastas-ticket.ts:303](../../api/src/routes/subastas-ticket.ts#L303) |
| POST | `/api/economia/tickets/reventa/:id/aceptar` | con sesión | requireUser | [subastas-ticket.ts:334](../../api/src/routes/subastas-ticket.ts#L334) |

## suggestions

[suggestions.ts](../../api/src/routes/suggestions.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/suggestions` | con sesión | requireUser | [suggestions.ts:21](../../api/src/routes/suggestions.ts#L21) |
| GET | `/api/suggestions` | con sesión | requireAdmin | [suggestions.ts:74](../../api/src/routes/suggestions.ts#L74) |
| PATCH | `/api/suggestions/:id` | con sesión | requireAdmin | [suggestions.ts:101](../../api/src/routes/suggestions.ts#L101) |

## suscripciones

[suscripciones.ts](../../api/src/routes/suscripciones.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/suscripciones/limites` | con sesión | requireUser | [suscripciones.ts:42](../../api/src/routes/suscripciones.ts#L42) |
| GET | `/api/suscripciones/estado` | con sesión | requireUser | [suscripciones.ts:52](../../api/src/routes/suscripciones.ts#L52) |
| GET | `/api/suscripciones/historial` | con sesión | requireUser | [suscripciones.ts:78](../../api/src/routes/suscripciones.ts#L78) |
| POST | `/api/suscripciones/cancelar` | con sesión | requireUser | [suscripciones.ts:120](../../api/src/routes/suscripciones.ts#L120) |
| POST | `/api/suscripciones/reembolso` | con sesión | requireUser | [suscripciones.ts:158](../../api/src/routes/suscripciones.ts#L158) |
| GET | `/api/admin/suscripciones` | con sesión | requireAdmin | [suscripciones.ts:202](../../api/src/routes/suscripciones.ts#L202) |
| POST | `/api/admin/suscripciones/activar` | con sesión | requireAdmin | [suscripciones.ts:224](../../api/src/routes/suscripciones.ts#L224) |
| GET | `/api/admin/suscripciones/reembolsos` | con sesión | requireAdmin | [suscripciones.ts:232](../../api/src/routes/suscripciones.ts#L232) |
| POST | `/api/suscripciones/iniciar` | con sesión | requireUser | [suscripciones.ts:251](../../api/src/routes/suscripciones.ts#L251) |
| POST | `/api/suscripciones/webhook` | con sesión | — | [suscripciones.ts:259](../../api/src/routes/suscripciones.ts#L259) |

## sync

[sync.ts](../../api/src/routes/sync.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/sync/estado` | con sesión | requireUser | [sync.ts:25](../../api/src/routes/sync.ts#L25) |
| POST | `/api/sync/push` | con sesión | requireUser | [sync.ts:54](../../api/src/routes/sync.ts#L54) |
| GET | `/api/sync/pull/:aulaId` | con sesión | requireUser | [sync.ts:213](../../api/src/routes/sync.ts#L213) |
| GET | `/api/sync/conflictos` | con sesión | requireUser | [sync.ts:309](../../api/src/routes/sync.ts#L309) |

## tareas

[tareas.ts](../../api/src/routes/tareas.ts) — L2 — tareas del aula y entregas de los alumnos.

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/aulas/:aulaId/tareas` | con sesión | requireUser | [tareas.ts:52](../../api/src/routes/tareas.ts#L52) |
| PATCH | `/api/tareas/:id` | con sesión | requireUser | [tareas.ts:82](../../api/src/routes/tareas.ts#L82) |
| DELETE | `/api/tareas/:id` | con sesión | requireUser | [tareas.ts:103](../../api/src/routes/tareas.ts#L103) |
| GET | `/api/tareas/:id/entregas` | con sesión | requireUser | [tareas.ts:112](../../api/src/routes/tareas.ts#L112) |
| PATCH | `/api/entregas/:id` | con sesión | requireUser | [tareas.ts:133](../../api/src/routes/tareas.ts#L133) |
| GET | `/api/aulas/:aulaId/tareas` | con sesión | requireUser | [tareas.ts:163](../../api/src/routes/tareas.ts#L163) |
| GET | `/api/tareas/:id` | con sesión | requireUser | [tareas.ts:179](../../api/src/routes/tareas.ts#L179) |
| POST | `/api/tareas/:id/entregas` | con sesión | requireUser | [tareas.ts:192](../../api/src/routes/tareas.ts#L192) |
| GET | `/api/tareas` | con sesión | requireUser | [tareas.ts:217](../../api/src/routes/tareas.ts#L217) |

## tienda

[tienda.ts](../../api/src/routes/tienda.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/tienda` | con sesión | requireUser | [tienda.ts:17](../../api/src/routes/tienda.ts#L17) |
| GET | `/api/tienda/mis-items` | con sesión | requireUser | [tienda.ts:42](../../api/src/routes/tienda.ts#L42) |
| POST | `/api/tienda/comprar` | con sesión | requireUser, checkModoAula("tienda") | [tienda.ts:73](../../api/src/routes/tienda.ts#L73) |
| POST | `/api/tienda/items` | con sesión | requireAdmin | [tienda.ts:140](../../api/src/routes/tienda.ts#L140) |
| PATCH | `/api/tienda/items/:id` | con sesión | requireAdmin | [tienda.ts:167](../../api/src/routes/tienda.ts#L167) |

## usuarios

[usuarios.ts](../../api/src/routes/usuarios.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/usuarios` | con sesión | requireUser, requirePolicy("usuarios/create") | [usuarios.ts:44](../../api/src/routes/usuarios.ts#L44) |
| POST | `/api/usuarios/:parentId/hijos` | con sesión | requireUser, requirePolicy("usuarios/create") | [usuarios.ts:171](../../api/src/routes/usuarios.ts#L171) |
| GET | `/api/usuarios` | con sesión | requireUser, requirePolicy("usuarios/list") | [usuarios.ts:258](../../api/src/routes/usuarios.ts#L258) |
| GET | `/api/usuarios/:id` | con sesión | requireUser, requirePolicy("usuarios/read") | [usuarios.ts:288](../../api/src/routes/usuarios.ts#L288) |
| GET | `/api/perfil` | con sesión | requireUser | [usuarios.ts:363](../../api/src/routes/usuarios.ts#L363) |
| POST | `/api/alumnos/crear-cuenta-padre` | con sesión | requireUser | [usuarios.ts:439](../../api/src/routes/usuarios.ts#L439) |

## vblang-datasets

[vblang-datasets.ts](../../api/src/routes/vblang-datasets.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/vblang/datasets` | con sesión | requireUser | [vblang-datasets.ts:304](../../api/src/routes/vblang-datasets.ts#L304) |
| GET | `/api/vblang/datasets/by-name/:nombre` | con sesión | requireUser | [vblang-datasets.ts:413](../../api/src/routes/vblang-datasets.ts#L413) |
| GET | `/api/vblang/datasets/:id` | con sesión | requireUser | [vblang-datasets.ts:461](../../api/src/routes/vblang-datasets.ts#L461) |
| POST | `/api/vblang/datasets` | con sesión | requireUser | [vblang-datasets.ts:502](../../api/src/routes/vblang-datasets.ts#L502) |
| PUT | `/api/vblang/datasets/:id` | con sesión | requireUser | [vblang-datasets.ts:595](../../api/src/routes/vblang-datasets.ts#L595) |
| POST | `/api/vblang/datasets/:id/refresh` | con sesión | requireUser | [vblang-datasets.ts:647](../../api/src/routes/vblang-datasets.ts#L647) |
| POST | `/api/vblang/datasets/:id/filas` | con sesión | requireUser | [vblang-datasets.ts:728](../../api/src/routes/vblang-datasets.ts#L728) |
| PUT | `/api/vblang/datasets/:id/filas/:filaId` | con sesión | requireUser | [vblang-datasets.ts:788](../../api/src/routes/vblang-datasets.ts#L788) |
| DELETE | `/api/vblang/datasets/:id/filas/:filaId` | con sesión | requireUser | [vblang-datasets.ts:845](../../api/src/routes/vblang-datasets.ts#L845) |
| DELETE | `/api/vblang/datasets/:id` | con sesión | requireUser | [vblang-datasets.ts:884](../../api/src/routes/vblang-datasets.ts#L884) |

## verificacion-publica

[verificacion-publica.ts](../../api/src/routes/verificacion-publica.ts) — PLAN-roles-v3 B2 — verificación del perfil PÚBLICO.

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| POST | `/api/verificacion-publica` | con sesión | requireUser | [verificacion-publica.ts:37](../../api/src/routes/verificacion-publica.ts#L37) |
| GET | `/api/verificacion-publica/mi-estado` | con sesión | requireUser | [verificacion-publica.ts:73](../../api/src/routes/verificacion-publica.ts#L73) |
| GET | `/api/verificacion-publica/solicitudes` | con sesión | requireAdmin | [verificacion-publica.ts:86](../../api/src/routes/verificacion-publica.ts#L86) |
| POST | `/api/verificacion-publica/:id/resolver` | con sesión | requireAdmin | [verificacion-publica.ts:116](../../api/src/routes/verificacion-publica.ts#L116) |

## visualizadores

[visualizadores.ts](../../api/src/routes/visualizadores.ts)

| Método | Ruta | Sesión | Controles | Línea |
|---|---|---|---|---|
| GET | `/api/visualizadores` | **pública** | — | [visualizadores.ts:43](../../api/src/routes/visualizadores.ts#L43) |
| GET | `/api/visualizadores/:id` | **pública** | — | [visualizadores.ts:77](../../api/src/routes/visualizadores.ts#L77) |
