<!-- Generado por tools/mapa-del-sistema/generar.mjs. No editar a mano: correr `node tools/mapa-del-sistema/generar.mjs`. -->

# Bibliotecas de la API (api/src/lib)

107 archivos. «Usado por» cuenta los archivos de `api/src` (sin pruebas) que lo importan; sirve para saber qué se rompe si se toca.

| Archivo | Qué hace | Usado por |
|---|---|---|
| [admin-auth.ts](../../api/src/lib/admin-auth.ts) | — | 15: admin, admin-generators, aulas, auth, auth, comisiones y 9 más |
| [age.ts](../../api/src/lib/age.ts) | Helpers de edad compartidos por el autoservicio de cuentas. | 2: offline, roles |
| [almacen-contadores.ts](../../api/src/lib/almacen-contadores.ts) | — | 1: login-guard |
| [anonimizar-usuario.ts](../../api/src/lib/anonimizar-usuario.ts) | Anonimiza una cuenta: | 2: mis-datos, retencion-datos |
| [apagado-ordenado.ts](../../api/src/lib/apagado-ordenado.ts) | — | 1: index |
| [attemptEvents.ts](../../api/src/lib/attemptEvents.ts) | F5-03 — Helpers para los eventos informativos del intento. | 1: quiz-attempts |
| [audit-log.ts](../../api/src/lib/audit-log.ts) | — | 24: admin, auth, cobros, cobros-confirmacion, codigos-padre, codigos-padre y 18 más |
| [aula-gestion.ts](../../api/src/lib/aula-gestion.ts) | — | 4: aula-feed, calendario, pedagogico, reportes-v2 |
| [aula-permisos.ts](../../api/src/lib/aula-permisos.ts) | Permisos sobre un aula, compartidos por encuestas y tareas. | 4: encuestas, favoritos, publicaciones, tareas |
| [auth-token.ts](../../api/src/lib/auth-token.ts) | — | 5: admin-auth, app, auth, rate-limit, user-auth |
| [auth.ts](../../api/src/lib/auth.ts) | — | — |
| [authorization.ts](../../api/src/lib/authorization.ts) | — | 21: aula-feed, aulas, block-documents, classroom-scope, economia, encuestas y 15 más |
| [avisos-destino.ts](../../api/src/lib/avisos-destino.ts) | — | 2: mensajeria, sync |
| [ban.ts](../../api/src/lib/ban.ts) | H4 — un usuario baneado no puede usar la plataforma. | 4: admin-auth, auth, offline, user-auth |
| [boletin.ts](../../api/src/lib/boletin.ts) | PLAN-V §3 — agregación de notas por período (§1 ya persiste los períodos EN el aula; esto sólo consume las evaluaciones formales que ya existen y las junta p… | 1: boletin |
| [cache-sesion.ts](../../api/src/lib/cache-sesion.ts) | D4 — caché corta de lo que `requireUser` lee en cada pedido: | 3: prisma, roles-vigentes, user-auth |
| [calendario-economico.ts](../../api/src/lib/calendario-economico.ts) | — | 2: economia, instrumentos |
| [classroom-scope.ts](../../api/src/lib/classroom-scope.ts) | — | 8: asistencia, aula-feed, aula-gestion, aulas, boletin, encuestas y 2 más |
| [classroom.ts](../../api/src/lib/classroom.ts) | — | 5: economia, encuestas, modulos, progreso, subastas-ticket |
| [cobros-confirmacion.ts](../../api/src/lib/cobros-confirmacion.ts) | PLAN-B Fase 2/4 — confirmación de un `Pago`. | 2: cobros, reconciliacion |
| [codigos-padre.ts](../../api/src/lib/codigos-padre.ts) | — | 2: auth, codigos-padre |
| [comisiones.ts](../../api/src/lib/comisiones.ts) | Modelo de comisión. | 4: cobros, cobros-confirmacion, comisiones, suscripciones |
| [compression-config.ts](../../api/src/lib/compression-config.ts) | — | 1: app |
| [concurrencia.ts](../../api/src/lib/concurrencia.ts) | Se rechaza el trabajo: | 2: auth, login-guard-instancia |
| [db-types.ts](../../api/src/lib/db-types.ts) | Shared primitive types used across all db-*.ts modules | — |
| [economia-alta.ts](../../api/src/lib/economia-alta.ts) | PLAN-B Fase 6 (ítem 34) — saldo de bienvenida para alumnos nuevos. | 3: auth, quiz-attempts, usuarios |
| [economia-saldo.ts](../../api/src/lib/economia-saldo.ts) | — | 7: economia, economia-alta, examen-tickets, instrumentos, subastas-ticket, tienda y 1 más |
| [enterprise-billing.ts](../../api/src/lib/enterprise-billing.ts) | — | 1: enterprise |
| [entitlements.ts](../../api/src/lib/entitlements.ts) | — | 6: beneficios, enterprise, estadisticas, payments, reportes, user-auth |
| [env.ts](../../api/src/lib/env.ts) | — | 42: app, aulas, auth, auth-token, cache-sesion, cobros y 36 más |
| [escuela-verificacion.ts](../../api/src/lib/escuela-verificacion.ts) | Verificación de escuela — gate de todo lo que mueve plata. | 6: cobros, cooperadoras, escuela-pasarelas, escuelas, invitaciones, soporte-grupal |
| [examen-tickets.ts](../../api/src/lib/examen-tickets.ts) | Tickets de examen: | 6: economia, examen-tickets, quiz-attempts, subasta-precio, subastas-ticket, tickets-billetera |
| [gradeRange.ts](../../api/src/lib/gradeRange.ts) | F5-04 — Cálculo del RANGO honesto de la nota cuando hay pendientes de corrección manual. | 1: quiz-attempts |
| [ids.ts](../../api/src/lib/ids.ts) | — | 12: admin-auth, aulas, auth, auth-token, economia, enterprise y 6 más |
| [inscripcion-prueba.ts](../../api/src/lib/inscripcion-prueba.ts) | PLAN-multirol Fase 3 — filtrado de inscripciones "de prueba". | 10: asistencia, aulas, cobros, enterprise-billing, estadisticas, pedagogico y 4 más |
| [invitaciones.ts](../../api/src/lib/invitaciones.ts) | PLAN-roles-v3 A3 — reglas de quién puede pedir/invitar qué, y quién lo aprueba. | 1: invitaciones |
| [json-limits.ts](../../api/src/lib/json-limits.ts) | — | 1: app |
| [login-guard-instancia.ts](../../api/src/lib/login-guard-instancia.ts) | — | 1: auth |
| [login-guard.ts](../../api/src/lib/login-guard.ts) | — | 2: auth, login-guard-instancia |
| [mailer.ts](../../api/src/lib/mailer.ts) | E1 — correo saliente. | 1: auth |
| [mapa-dependencias.ts](../../api/src/lib/mapa-dependencias.ts) | — | 4: aulas, modulos, progreso, quiz-attempts |
| [media-storage.ts](../../api/src/lib/media-storage.ts) | Backend de storage para /api/media — "local" (disco, default) o "s3" (cualquier endpoint S3-compatible). | 1: media |
| [membership-roles.ts](../../api/src/lib/membership-roles.ts) | PLAN-roles-v3 A1 — `ADMIN_ESCUELA` es un rol de ESCUELA, no el ADMIN de plataforma con menos alcance. | 9: admin, auth, auth, authorization, invitaciones, invitaciones y 3 más |
| [memberships.ts](../../api/src/lib/memberships.ts) | PLAN-multirol Fase 1 — `Membresia` es la fuente de verdad de a qué escuelas pertenece una persona y con qué rol. | 8: admin, aulas, auth, codigos-padre, escuelas, invitaciones y 2 más |
| [mensaje-directo.ts](../../api/src/lib/mensaje-directo.ts) | Envío de un mensaje 1 a 1 dentro de una escuela: | 2: mensajeria, revision-escuela |
| [mercadopago-oauth.ts](../../api/src/lib/mercadopago-oauth.ts) | PLAN-B — OAuth de vendedor para MercadoPago (roadmap v2, ahora implementado). | 3: cobros, escuela-pasarelas, reconciliacion |
| [mercadopago.ts](../../api/src/lib/mercadopago.ts) | — | 2: mercadopago-provider, suscripciones |
| [modo-aula-middleware.ts](../../api/src/lib/modo-aula-middleware.ts) | — | 2: economia, tienda |
| [module-dependencies.ts](../../api/src/lib/module-dependencies.ts) | `Modulo.dependencies` (JSON `{ id: | 5: aulas, mapa-dependencias, modulos, progreso, quiz-attempts |
| [module-unlock-overrides.ts](../../api/src/lib/module-unlock-overrides.ts) | "Niveles por aula con mapa de flujo" — desbloqueo manual: | 4: aulas, modulos, progreso, quiz-attempts |
| [montar-router.ts](../../api/src/lib/montar-router.ts) | C6 — cada router declara rutas absolutas (`/api/aulas/:id`) y se monta en la raíz. | 1: app |
| [mora.ts](../../api/src/lib/mora.ts) | Interés por mora de las cuotas escolares. | 1: cobros |
| [paginacion.ts](../../api/src/lib/paginacion.ts) | H11 — paginación común de los listados. | 12: aula-feed, cobros, comisiones, economia, enterprise, escuelas y 6 más |
| [params.ts](../../api/src/lib/params.ts) | — | — |
| [pasarelas-crypto.ts](../../api/src/lib/pasarelas-crypto.ts) | PLAN-B Fase 3 — cifrado simétrico para `EscuelaPasarela.credencialesCifradas` (tokens OAuth / API keys de la escuela en cada provider). | 2: escuela-pasarelas, mercadopago-oauth |
| [cryptomus-provider.ts](../../api/src/lib/pasarelas/cryptomus-provider.ts) | PLAN-B Fase 3 — Cryptomus (pagos cripto). | 1: index |
| [index.ts](../../api/src/lib/pasarelas/index.ts) | PLAN-B Fase 3 — factory de providers. | 2: cobros, reconciliacion |
| [mercadopago-provider.ts](../../api/src/lib/pasarelas/mercadopago-provider.ts) | PLAN-B Fase 3 — Mercado Pago con split nativo (roadmap v2 de docs/pagos/comision.md, implementado 2026-07-22). | 1: index |
| [provider.ts](../../api/src/lib/pasarelas/provider.ts) | PLAN-B Fase 3 — abstracción común a los providers de pago (Mercado Pago / Cryptomus) para el dominio cobros escuela→familias. | 3: cryptomus-provider, index, mercadopago-provider |
| [reconciliacion.ts](../../api/src/lib/pasarelas/reconciliacion.ts) | PLAN-B Fase 4 — reconciliación: | 2: cobros, index |
| [titular.ts](../../api/src/lib/pasarelas/titular.ts) | De quién es la cuenta de cobro: | 3: cobros, escuela-pasarelas, reconciliacion |
| [password-health.ts](../../api/src/lib/password-health.ts) | — | 3: auth, index, usuarios |
| [password-policy.ts](../../api/src/lib/password-policy.ts) | Política de contraseñas NUEVAS (registro, alta de usuarios, admin). | 3: auth, auth, usuarios |
| [passwords.ts](../../api/src/lib/passwords.ts) | — | 4: auth, mis-datos, password-health, usuarios |
| [index.ts](../../api/src/lib/payments/index.ts) | — | 1: payments |
| [pdf.ts](../../api/src/lib/pdf.ts) | — | 2: estadisticas, reportes |
| [permiso-offline.ts](../../api/src/lib/permiso-offline.ts) | L8 — permiso de la app sin conexión. | 1: offline |
| [pertenece-escuela.ts](../../api/src/lib/pertenece-escuela.ts) | — | 8: cobros, codigos-padre, estadisticas, moderacion, progreso, quiz-attempts y 2 más |
| [pg-lock.ts](../../api/src/lib/pg-lock.ts) | Advisory lock de sesión de Postgres — evita que 2 instancias del API corran el mismo job en paralelo (ver tareas_pendientes/ PLAN-escalabilidad-api.md, Fase 2). | 2: reconciliacion, retencion-mensajes |
| [prisma.ts](../../api/src/lib/prisma.ts) | — | 100: admin, admin-auth, admin-generators, anonimizar-usuario, asistencia, audit-log y 94 más |
| [purga-borrados.ts](../../api/src/lib/purga-borrados.ts) | Purga definitiva de lo que está marcado como borrado hace más de BORRADOS_PURGA_ANOS (4 por defecto), siempre que no afecte a otra parte del sistema (decisió… | 1: retencion-mensajes |
| [push.ts](../../api/src/lib/push.ts) | L4 — envío de notificaciones push a la app móvil por la API de Expo (https://exp.host/--/api/v2/push/send). | 3: cobros, mensaje-directo, tareas |
| [query.ts](../../api/src/lib/query.ts) | — | 3: escuelas, progreso, reportes |
| [quiz-composition.ts](../../api/src/lib/quiz-composition.ts) | Composición de pool server-side — port EXACTO (byte a byte) de la lógica del reproductor del alumno para poder DERIVAR en el servidor qué subconjunto de preg… | 2: quiz-correccion, quiz-sorteo |
| [quiz-correccion.ts](../../api/src/lib/quiz-correccion.ts) | Corrección de intentos de cuestionario, sin base de datos: | 1: quiz-attempts |
| [quiz-intentos.ts](../../api/src/lib/quiz-intentos.ts) | F3-04 — Política de intentos (límite y nota agregada). | 1: quiz-attempts |
| [quiz-materia.ts](../../api/src/lib/quiz-materia.ts) | WO-BUG — resolución y persistencia de `settings.materia` para versiones de cuestionario. | 1: modulos |
| [quiz-posiciones.ts](../../api/src/lib/quiz-posiciones.ts) | F3-01 + WO-14 — Modelo "cuestionario por posiciones" (plan rondas 5-7). | 2: quiz-preguntas, quiz-sorteo |
| [quiz-preguntas.ts](../../api/src/lib/quiz-preguntas.ts) | Etapa 1 (Tiza — preguntas nativas) — Modelo "cuestionario por preguntas". | 4: modulos, quiz-attempts, quiz-correccion, temario-filas |
| [quiz-puntaje.ts](../../api/src/lib/quiz-puntaje.ts) | F3-03 (a) + WO-14 — Puntaje por proporción cruda + peso por dificultad. | — |
| [quiz-sorteo.ts](../../api/src/lib/quiz-sorteo.ts) | F3-02 + WO-14 — Motor de sorteo por posición, determinista por alumno. | 2: quiz-correccion, quiz-preguntas |
| [rate-limit.ts](../../api/src/lib/rate-limit.ts) | — | 10: app, aulas, auth, codigos-padre, economia, escuelas y 4 más |
| [recompensa-modulo.ts](../../api/src/lib/recompensa-modulo.ts) | — | 2: economia, economia-alta |
| [resolve-user-names.ts](../../api/src/lib/resolve-user-names.ts) | — | 4: aulas, modulos, publicaciones, quiz-attempts |
| [retencion-datos.ts](../../api/src/lib/retencion-datos.ts) | L13 — plazos de conservación del resto de los datos (los mensajes tienen el suyo en retencion-mensajes.ts). | 1: retencion-mensajes |
| [retencion-mensajes.ts](../../api/src/lib/retencion-mensajes.ts) | K14 — conservación de mensajes. | 1: index |
| [roles-vigentes.ts](../../api/src/lib/roles-vigentes.ts) | B3 — los roles de cada pedido salen de la base, no del token. | 2: offline, user-auth |
| [roles.ts](../../api/src/lib/roles.ts) | MULTIROL-01 (Fase 1) — utilidades de multi-rol. | 52: admin, admin-auth, aula-feed, aula-gestion, aula-permisos, aulas y 46 más |
| [safe-error.ts](../../api/src/lib/safe-error.ts) | — | 1: app |
| [sanitize-questions.ts](../../api/src/lib/sanitize-questions.ts) | V2-04 — sanitización de preguntas para alumnos. | 3: modulos, quiz-attempts, quiz-banco |
| [school-ids.ts](../../api/src/lib/school-ids.ts) | — | 6: aulas, auth, enterprise, user-auth, user-serializer, usuarios |
| [secret-compare.ts](../../api/src/lib/secret-compare.ts) | — | 2: auth, cryptomus-provider |
| [sesion-escuela.ts](../../api/src/lib/sesion-escuela.ts) | PLAN-multirol Fase 2 — resolución de la ESCUELA ACTIVA y de los roles que la persona tiene *en esa escuela*. | 2: auth, membresias |
| [soporte-grupal.ts](../../api/src/lib/soporte-grupal.ts) | K10b — soporte como chat grupal. | 1: mensajeria |
| [subasta-precio.ts](../../api/src/lib/subasta-precio.ts) | — | 2: economia, subastas-ticket |
| [suscripciones.ts](../../api/src/lib/suscripciones.ts) | — | 1: suscripciones |
| [tabla-periodica-dataset.ts](../../api/src/lib/tabla-periodica-dataset.ts) | F6-06 — Dataset oficial "tabla periódica". | — |
| [temario-filas.ts](../../api/src/lib/temario-filas.ts) | Convierte el manifiesto del temario (el que arma `content/material/_qa_tools/exportar_manifiesto.py`) en las filas que se cargan en la base: | — |
| [tickets-billetera.ts](../../api/src/lib/tickets-billetera.ts) | — | 2: examen-tickets, subastas-ticket |
| [totp.ts](../../api/src/lib/totp.ts) | B13 — verificación en dos pasos con códigos TOTP (RFC 6238: | 1: auth |
| [user-auth.ts](../../api/src/lib/user-auth.ts) | — | 59: admin, app, asistencia, aula-feed, aulas, auth y 53 más |
| [user-serializer.ts](../../api/src/lib/user-serializer.ts) | — | 1: usuarios |
| [validar.ts](../../api/src/lib/validar.ts) | H10 — validación común de cuerpos de pedido con Zod. | 8: aulas, calendario, cobros, instrumentos, mensajeria, pedagogico y 2 más |
| [vblang-materialize.ts](../../api/src/lib/vblang-materialize.ts) | I-2 — materialización server-side de quizzes basados en plantillas VBLang. | 1: quiz-correccion |
| [vblang-types.ts](../../api/src/lib/vblang-types.ts) | — | 3: formulas, plantillas, vblang-datasets |
| [vblang-validation.ts](../../api/src/lib/vblang-validation.ts) | — | 2: plantillas, vblang-datasets |
| [vinculo-padre-hijo.ts](../../api/src/lib/vinculo-padre-hijo.ts) | FASE 5 — núcleo compartido del vínculo padre–hijo (`ProgresoModuloVinculo`). | 3: codigos-padre, padres, usuarios |
