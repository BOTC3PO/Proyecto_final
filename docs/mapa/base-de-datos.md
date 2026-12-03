<!-- Generado por tools/mapa-del-sistema/generar.mjs. No editar a mano: correr `node tools/mapa-del-sistema/generar.mjs`. -->

# Base de datos

116 modelos en [schema.prisma](../../api/prisma/schema.prisma) (PostgreSQL). «Relaciona con» son las relaciones declaradas en Prisma; muchas tablas se unen solo por id sin relación declarada (por ejemplo `ClaseModulo.moduloId`), así que conviene mirar también los campos `…Id`. «Usado en» lista los archivos de `api/src` que la consultan.

| Modelo | Tabla | Campos | Relaciona con | Usado en |
|---|---|---|---|---|
| [Acceso](../../api/prisma/schema.prisma#L1377) | `accesos` | 3 | — | — |
| [ActividadAula](../../api/prisma/schema.prisma#L890) | `actividades_aula` | 11 (aulaId) | — | aula-feed, calendario, padres, purga-borrados, reportes-v2 |
| [Asistencia](../../api/prisma/schema.prisma#L384) | `asistencias` | 10 (claseId, alumnoId) | Clase | asistencia, mis-datos, padres, profesor |
| [AuditLog](../../api/prisma/schema.prisma#L1424) | `audit_logs` | 7 (actorId, targetId) | — | audit-log, retencion-datos |
| [AuditoriaAula](../../api/prisma/schema.prisma#L1177) | `auditoria_aulas` | 9 (aulaId, actorId) | — | aulas |
| [Aviso](../../api/prisma/schema.prisma#L1508) | `avisos` | 10 (escuelaId, autorId, aulaId) | AvisoLeido | mensajeria, sync |
| [AvisoLeido](../../api/prisma/schema.prisma#L1522) | `avisos_leidos` | 4 (avisoId, usuarioId) | Aviso | mensajeria, sync |
| [Billetera](../../api/prisma/schema.prisma#L1320) | `billeteras` | 3 | — | economia |
| [BloqueJson](../../api/prisma/schema.prisma#L673) | `bloques_json` | 6 | — | block-documents |
| [CalendarioEscuela](../../api/prisma/schema.prisma#L906) | `calendario_escuela` | 12 (escuelaId, aulaId) | — | calendario, purga-borrados |
| [Clase](../../api/prisma/schema.prisma#L328) | `clases` | 25 (escuelaId, teacherId) | Escuela, ClaseMiembro, ClaseModulo, ClasePublicacion, Asistencia, ClasePeriodo | aula-feed, aula-gestion, aula-permisos, aulas, calendario y 19 más |
| [ClaseMiembro](../../api/prisma/schema.prisma#L363) | `clase_miembros` | 5 (claseId, usuarioId) | Clase | asistencia, aula-permisos, aulas, cobros, economia y 18 más |
| [ClaseModulo](../../api/prisma/schema.prisma#L418) | `clase_modulos` | 5 (claseId, moduloId) | Clase | aulas, boletin, modulos, profesor, progreso y 2 más |
| [ClasePeriodo](../../api/prisma/schema.prisma#L404) | `clase_periodos` | 9 (claseId) | Clase | aulas, boletin |
| [ClasePublicacion](../../api/prisma/schema.prisma#L443) | `clase_publicaciones` | 9 (claseId, authorId) | Clase | — |
| [CobroEscuela](../../api/prisma/schema.prisma#L89) | `cobros_escuela` | 14 (escuelaId) | Escuela, CuotaAlumno | cobros, reconciliacion |
| [CodigoInvitacionPadre](../../api/prisma/schema.prisma#L1569) | `codigos_invitacion_padre` | 10 (escuelaId, hijoId) | — | codigos-padre |
| [Comentario](../../api/prisma/schema.prisma#L1384) | `comentarios` | 4 (publicacionId) | — | publicaciones, purga-borrados |
| [ComisionConfig](../../api/prisma/schema.prisma#L554) | `comision_config` | 3 | — | comisiones |
| [ConfigModulo](../../api/prisma/schema.prisma#L1202) | `config_modulos` | 3 | — | configuracion |
| [Conversacion](../../api/prisma/schema.prisma#L456) | `conversaciones` | 10 (studentId, parentId, classId) | MensajeItem | — |
| [Cooperadora](../../api/prisma/schema.prisma#L518) | `cooperadoras` | 9 (escuelaId) | — | cobros, cooperadoras, escuela-pasarelas |
| [CuotaAlumno](../../api/prisma/schema.prisma#L114) | `cuotas_alumno` | 11 (cobroId, alumnoId, pagadorId, pagoId) | CobroEscuela, Pago | cobros, cobros-confirmacion, mis-datos, reconciliacion |
| [DesbloqueoManual](../../api/prisma/schema.prisma#L946) | `desbloqueos_manuales` | 7 (moduloId, usuarioId, aulaId) | — | pedagogico |
| [EconomiaAuditoria](../../api/prisma/schema.prisma#L1313) | `economia_auditoria` | 3 | — | economia |
| [EconomiaCompra](../../api/prisma/schema.prisma#L1306) | `economia_compras` | 3 | — | economia |
| [EconomiaConfig](../../api/prisma/schema.prisma#L561) | `economia_config` | 3 | — | economia, economia-alta, recompensa-modulo, subastas-ticket |
| [EconomiaEvento](../../api/prisma/schema.prisma#L614) | `economia_eventos` | 10 | — | economia, purga-borrados |
| [EconomiaExamen](../../api/prisma/schema.prisma#L1275) | `economia_examenes` | 4 | — | economia, examen-tickets, subastas-ticket, tickets-billetera |
| [EconomiaExamenPuja](../../api/prisma/schema.prisma#L1283) | `economia_examen_pujas` | 4 (examenId) | — | economia |
| [EconomiaExamenPunto](../../api/prisma/schema.prisma#L1291) | `economia_examen_puntos` | 4 (examenId) | — | economia, examen-tickets, subastas-ticket, tickets-billetera |
| [EconomiaIntercambio](../../api/prisma/schema.prisma#L1299) | `economia_intercambios` | 3 | — | economia, subastas-ticket |
| [EconomiaModulo](../../api/prisma/schema.prisma#L607) | `economia_modulos` | 3 (moduloId) | — | economia |
| [EconomiaRecompensa](../../api/prisma/schema.prisma#L591) | `economia_recompensas` | 12 (referenciaId) | — | economia, purga-borrados, recompensa-modulo |
| [EconomiaRiesgoCurso](../../api/prisma/schema.prisma#L628) | `economia_riesgo_cursos` | 5 (aulaId) | — | economia |
| [EconomiaSaldo](../../api/prisma/schema.prisma#L1053) | `economia_saldos` | 5 (usuarioId) | — | economia, economia-saldo, instrumentos, subasta-precio, tienda |
| [EconomiaTransaccion](../../api/prisma/schema.prisma#L1062) | `economia_transacciones` | 10 (usuarioId, aulaId, schoolId, referenciaId) | — | economia, economia-alta, economia-saldo |
| [EmailVerificacion](../../api/prisma/schema.prisma#L494) | `email_verificaciones` | 6 (usuarioId) | — | auth, retencion-datos |
| [Encuesta](../../api/prisma/schema.prisma#L1077) | `encuestas` | 19 (classroomId) | EncuestaRespuesta | encuestas |
| [EncuestaRespuesta](../../api/prisma/schema.prisma#L1100) | `encuestas_respuestas` | 9 (surveyId, classroomId, usuarioId, optionId) | Encuesta | encuestas |
| [EnterpriseBillingCycle](../../api/prisma/schema.prisma#L1335) | `enterprise_billing_cycles` | 3 | — | enterprise, payments |
| [EnterpriseContrato](../../api/prisma/schema.prisma#L1327) | `enterprise_contratos` | 4 (schoolId) | — | enterprise, payments |
| [EnterpriseReporte](../../api/prisma/schema.prisma#L1342) | `enterprise_reportes` | 3 | — | enterprise, payments |
| [Entrega](../../api/prisma/schema.prisma#L1349) | `entregas` | 3 | — | — |
| [EntregaTarea](../../api/prisma/schema.prisma#L1258) | `entregas_tarea` | 11 (tareaId, alumnoId) | — | estadisticas, purga-borrados, tareas |
| [Escuela](../../api/prisma/schema.prisma#L9) | `escuelas` | 31 (directivoPrincipalId) | Usuario, Membresia, Clase, TransaccionEscuela, LiquidacionEscuela, CobroEscuela, EscuelaPasarela | admin, auth, cobros, comisiones, cooperadoras y 8 más |
| [EscuelaPasarela](../../api/prisma/schema.prisma#L169) | `escuelas_pasarelas` | 10 (escuelaId, cuentaConectadaId) | Escuela | cobros, cooperadoras, escuela-pasarelas, reconciliacion |
| [EventoReportePadre](../../api/prisma/schema.prisma#L1356) | `eventos_reportes_padres` | 3 | — | asistencia |
| [EventoSuscripcion](../../api/prisma/schema.prisma#L1363) | `eventos_suscripciones` | 3 | — | escuelas |
| [FciPosicion](../../api/prisma/schema.prisma#L1451) | `fci_posiciones` | 12 (usuarioId, aulaId) | — | instrumentos |
| [Formula](../../api/prisma/schema.prisma#L1703) | `formulas` | 11 (ownerUserId, schoolId) | — | formulas |
| [ForoRespuesta](../../api/prisma/schema.prisma#L1370) | `foros_respuestas` | 3 | — | — |
| [GeneradorAdmin](../../api/prisma/schema.prisma#L1218) | `generadores_admin` | 7 | — | — |
| [GeneratorChangelog](../../api/prisma/schema.prisma#L1012) | `generator_changelog` | 6 (generatorId, adminId) | GeneratorConfig | admin-generators |
| [GeneratorConfig](../../api/prisma/schema.prisma#L995) | `generator_configs` | 13 | GeneratorChangelog | admin-generators, generators |
| [Hilo](../../api/prisma/schema.prisma#L1531) | `hilos` | 10 (escuelaId) | MensajeDirecto | mensaje-directo, mensajeria, retencion-mensajes |
| [HiloSoporte](../../api/prisma/schema.prisma#L1804) | `hilos_soporte` | 7 (solicitanteId, escuelaId) | MensajeSoporte | mensajeria, retencion-mensajes, soporte-grupal |
| [HistorialPago](../../api/prisma/schema.prisma#L1626) | `historial_pagos` | 12 (suscripcionId, entidadId, mpPaymentId) | Suscripcion | suscripciones |
| [InvitacionRol](../../api/prisma/schema.prisma#L308) | `invitaciones_rol` | 10 (escuelaId) | — | invitaciones |
| [LedgerMovimiento](../../api/prisma/schema.prisma#L577) | `ledger_movimientos` | 10 (usuarioId, referenciaId) | — | mis-datos, purga-borrados |
| [Libro](../../api/prisma/schema.prisma#L1398) | `libros` | 9 (ownerUserId, schoolId, clonedFromId, clonedFromOwnerUserId) | — | libros, materiales |
| [LibroJson](../../api/prisma/schema.prisma#L663) | `libros_json` | 6 | — | — |
| [LimiteEscuela](../../api/prisma/schema.prisma#L1642) | `limites_escuela` | 6 (escuelaId) | — | suscripciones |
| [LiquidacionEscuela](../../api/prisma/schema.prisma#L209) | `liquidaciones_escuela` | 9 (escuelaId) | Escuela | comisiones |
| [Materia](../../api/prisma/schema.prisma#L1392) | `materias` | 2 | — | admin |
| [Material](../../api/prisma/schema.prisma#L857) | `materiales_guardados` | 11 (ownerUserId, schoolId, currentVersionId) | MaterialVersion | materiales |
| [MaterialVersion](../../api/prisma/schema.prisma#L875) | `material_versions` | 9 (materialId) | Material | materiales |
| [Membresia](../../api/prisma/schema.prisma#L282) | `membresias` | 11 (usuarioId, escuelaId) | Usuario, Escuela | admin, anonimizar-usuario, aulas, auth, cobros y 17 más |
| [MensajeDirecto](../../api/prisma/schema.prisma#L1585) | `mensajes_directos` | 7 (hiloId, senderId) | Hilo | mensaje-directo, mensajeria, mis-datos, retencion-mensajes |
| [MensajeItem](../../api/prisma/schema.prisma#L470) | `mensajes_items` | 6 (conversationId, senderId) | Conversacion | — |
| [MensajeReportado](../../api/prisma/schema.prisma#L1547) | `mensajes_reportados` | 13 (mensajeId, hiloId, escuelaId, autorId) | — | enterprise, mensajeria, moderacion, retencion-mensajes |
| [MensajeSoporte](../../api/prisma/schema.prisma#L1816) | `mensajes_soporte` | 6 (hiloId, senderId) | HiloSoporte | mensajeria, retencion-mensajes, soporte-grupal |
| [ModeracionEvento](../../api/prisma/schema.prisma#L1190) | `moderacion_eventos` | 8 (publicacionId, aulaId, usuarioId) | — | admin, moderacion, publicaciones |
| [ModoAula](../../api/prisma/schema.prisma#L927) | `modo_aula` | 6 (aulaId) | — | modo-aula-middleware, pedagogico |
| [Modulo](../../api/prisma/schema.prisma#L683) | `modulos` | 27 (clonedFromId, clonedFromOwnerUserId, schoolId, ownerUserId, teoriaId, tuesdayDocId, libroId) | TeoriaJson, Quiz | admin, aulas, economia, enterprise, estadisticas y 18 más |
| [ModuloDesbloqueo](../../api/prisma/schema.prisma#L754) | `modulo_desbloqueos` | 6 (moduloId, usuarioId, aulaId) | — | module-unlock-overrides, modulos |
| [ModuloFavorito](../../api/prisma/schema.prisma#L545) | `modulos_favoritos` | 3 (usuarioId, moduloId) | — | favoritos |
| [ModuloInvitacion](../../api/prisma/schema.prisma#L434) | `modulo_invitaciones` | 4 (moduloId, usuarioId) | — | modulos |
| [ModuloValoracion](../../api/prisma/schema.prisma#L533) | `modulos_valoraciones` | 5 (usuarioId, moduloId) | — | favoritos |
| [Page](../../api/prisma/schema.prisma#L1209) | `pages` | 5 | — | pages |
| [Pago](../../api/prisma/schema.prisma#L139) | `pagos` | 13 | CuotaAlumno | cobros, cobros-confirmacion, reconciliacion |
| [PasswordResetToken](../../api/prisma/schema.prisma#L505) | `password_reset_tokens` | 6 (usuarioId) | — | auth, retencion-datos |
| [PlantillaEjercicio](../../api/prisma/schema.prisma#L1656) | `plantillas_ejercicio` | 19 (ownerUserId, schoolId) | PlantillaEjercicioVersion, PlantillaEjercicio, QuizVersion | plantillas, quiz-attempts, quiz-repaso, revision-escuela |
| [PlantillaEjercicioVersion](../../api/prisma/schema.prisma#L1685) | `plantillas_ejercicio_versiones` | 8 (plantillaId) | PlantillaEjercicio | plantillas |
| [PlazoFijo](../../api/prisma/schema.prisma#L1435) | `plazo_fijo` | 12 (usuarioId, aulaId) | — | instrumentos |
| [ProgresoModulo](../../api/prisma/schema.prisma#L1038) | `progreso_modulos` | 9 (usuarioId, moduloId, aulaId) | — | admin, aulas, estadisticas, favoritos, mis-datos y 9 más |
| [ProgresoModuloVinculo](../../api/prisma/schema.prisma#L1130) | `vinculos_padre_hijo` | 13 (parentId, childId) | — | anonimizar-usuario, cobros, economia, mensajeria, mis-datos y 6 más |
| [Prompt](../../api/prisma/schema.prisma#L1148) | `prompts` | 11 (targetId) | — | seed |
| [Publicacion](../../api/prisma/schema.prisma#L1114) | `publicaciones` | 11 (aulaId, authorId) | — | aula-feed, publicaciones, purga-borrados |
| [PushToken](../../api/prisma/schema.prisma#L1763) | `push_tokens` | 6 (userId) | — | anonimizar-usuario, push, push-tokens, retencion-datos |
| [Quiz](../../api/prisma/schema.prisma#L779) | `quizzes` | 11 (moduleId, ownerUserId, currentVersionId) | Modulo, QuizVersion, QuizAttempt | boletin, economia, estadisticas, examen-tickets, modulos y 8 más |
| [QuizAttempt](../../api/prisma/schema.prisma#L827) | `quiz_attempts` | 17 (quizId, quizVersionId, userId) | Quiz, QuizVersion | boletin, estadisticas, examen-tickets, mis-datos, offline y 7 más |
| [QuizCompetencia](../../api/prisma/schema.prisma#L1494) | `quiz_competencia` | 10 (quizId, moduloId, aulaId, usuarioId, attemptId) | — | quiz-attempts, sync |
| [QuizQuestionSet](../../api/prisma/schema.prisma#L767) | `quiz_question_sets` | 8 | QuizVersion | — |
| [QuizUmbral](../../api/prisma/schema.prisma#L937) | `quiz_umbrales` | 5 (quizId, moduloId) | — | pedagogico, quiz-attempts, quiz-repaso |
| [QuizVersion](../../api/prisma/schema.prisma#L800) | `quiz_versions` | 21 (quizId, questionSetId, generatorId, plantillaId) | Quiz, QuizQuestionSet, QuizAttempt, PlantillaEjercicio | boletin, modulos, quiz-attempts, quiz-banco, recompensa-modulo |
| [RefreshToken](../../api/prisma/schema.prisma#L1785) | `refresh_tokens` | 8 (userId, familyId) | — | admin, anonimizar-usuario, auth, moderacion, retencion-datos |
| [ResourceLink](../../api/prisma/schema.prisma#L1163) | `resource_links` | 9 (schoolId, aulaId) | — | resource-links |
| [SaldoUsuario](../../api/prisma/schema.prisma#L568) | `saldos_usuario` | 4 (usuarioId) | — | mis-datos |
| [SoporteLectura](../../api/prisma/schema.prisma#L1827) | `soporte_lecturas` | 3 (hiloId, usuarioId) | — | retencion-mensajes, soporte-grupal |
| [Suggestion](../../api/prisma/schema.prisma#L1022) | `suggestions` | 12 (targetId) | — | roles, suggestions |
| [Suscripcion](../../api/prisma/schema.prisma#L1602) | `suscripciones` | 19 (entidadId, mpPreapprovalId) | HistorialPago | suscripciones |
| [SyncConflicto](../../api/prisma/schema.prisma#L984) | `sync_conflictos` | 7 (usuarioId) | — | sync |
| [SyncQueue](../../api/prisma/schema.prisma#L958) | `sync_queue` | 10 (usuarioId) | — | sync |
| [SyncSnapshot](../../api/prisma/schema.prisma#L972) | `sync_snapshots` | 7 (usuarioId, aulaId) | — | sync |
| [Tarea](../../api/prisma/schema.prisma#L1230) | `tareas` | 4 (aulaId, schoolId) | — | — |
| [TareaAula](../../api/prisma/schema.prisma#L1240) | `tareas_aula` | 11 (claseId) | — | purga-borrados, tareas |
| [TeoriaJson](../../api/prisma/schema.prisma#L637) | `teoria_json` | 7 | Modulo | — |
| [TiendaItem](../../api/prisma/schema.prisma#L1467) | `tienda_items` | 12 (assetId) | UsuarioItem | tienda |
| [TransaccionEscuela](../../api/prisma/schema.prisma#L188) | `transacciones_escuela` | 11 (escuelaId, mpPaymentId) | Escuela | comisiones |
| [Transferencia](../../api/prisma/schema.prisma#L480) | `transferencias` | 7 (studentId, fromSchoolId, toSchoolId) | — | — |
| [TuesdayDoc](../../api/prisma/schema.prisma#L653) | `tuesdayjs_docs` | 6 | — | — |
| [Usuario](../../api/prisma/schema.prisma#L227) | `usuarios` | 31 (escuelaId) | Escuela, Membresia | admin, admin-auth, anonimizar-usuario, asistencia, aulas y 33 más |
| [UsuarioItem](../../api/prisma/schema.prisma#L1483) | `usuario_items` | 6 (usuarioId, itemId) | TiendaItem | tienda |
| [VblangDataset](../../api/prisma/schema.prisma#L1722) | `vblang_datasets` | 12 (ownerUserId, schoolId) | VblangDatasetFila | vblang-datasets |
| [VblangDatasetFila](../../api/prisma/schema.prisma#L1743) | `vblang_dataset_filas` | 6 (datasetId) | VblangDataset | vblang-datasets |
