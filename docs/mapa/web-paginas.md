<!-- Generado por tools/mapa-del-sistema/generar.mjs. No editar a mano: correr `node tools/mapa-del-sistema/generar.mjs`. -->

# Páginas de la web

101 rutas de [router.tsx](../../apps/web/src/router.tsx). «Roles» sale del `<ProtectedRoute allow>` más cercano; vacío = la decide el layout o es pública. Que la web oculte una página no reemplaza el control de la API.

| Ruta | Página | Archivo | Roles | Layout |
|---|---|---|---|---|
| `/` | HomePage | [Home.tsx](../../apps/web/src/pages/Home.tsx) |  | GuestLayout |
| `/explorar` | Explorar | [Explorar.tsx](../../apps/web/src/pages/Explorar.tsx) |  | GuestLayout |
| `/login` | Login | [Login.tsx](../../apps/web/src/pages/Login.tsx) |  | GuestLayout |
| `/register` | Register | [Register.tsx](../../apps/web/src/pages/Register.tsx) |  | GuestLayout |
| `/recuperar` | RecuperarContrasena | [RecuperarContrasena.tsx](../../apps/web/src/pages/RecuperarContrasena.tsx) |  | GuestLayout |
| `/restablecer` | RestablecerContrasena | [RestablecerContrasena.tsx](../../apps/web/src/pages/RestablecerContrasena.tsx) |  | GuestLayout |
| `/verificar-email` | VerificarEmail | [VerificarEmail.tsx](../../apps/web/src/pages/VerificarEmail.tsx) |  | GuestLayout |
| `/contact` | Contact | [Contact.tsx](../../apps/web/src/pages/Contact.tsx) |  | GuestLayout |
| `/terminos` | Terminos | [Terminos.tsx](../../apps/web/src/pages/Terminos.tsx) |  | GuestLayout |
| `/creditos` | Creditos | [Creditos.tsx](../../apps/web/src/pages/Creditos.tsx) |  | GuestLayout |
| `/privacidad` | Privacidad | [Privacidad.tsx](../../apps/web/src/pages/Privacidad.tsx) |  | GuestLayout |
| `/metodologia` | Metodologia | [metodologia.tsx](../../apps/web/src/pages/metodologia.tsx) |  | GuestLayout |
| `/descargas` | Descargas | [Descargas.tsx](../../apps/web/src/pages/Descargas.tsx) |  | GuestLayout |
| `/quitar-perfil` | QuitarPerfil | [QuitarPerfil.tsx](../../apps/web/src/pages/QuitarPerfil.tsx) |  | GuestLayout |
| `/onboarding/tema` | OnboardingTema | [OnboardingTema.tsx](../../apps/web/src/pages/OnboardingTema.tsx) |  | GuestLayout |
| `/herramientas/mapa-editor` | MapaEditorPage | [MapaEditorPage.tsx](../../apps/web/src/pages/herramientas/MapaEditorPage.tsx) |  | GuestLayout |
| `/404` | NotFound | [NotFound.tsx](../../apps/web/src/pages/NotFound.tsx) |  | GuestLayout |
| `/alumno` | MenuAlumno | [menu-alumno.tsx](../../apps/web/src/pages/menu-alumno.tsx) | USER, PARENT | AlumnoLayout |
| `/clases` | MisClases | [MisClases.tsx](../../apps/web/src/pages/MisClases.tsx) | USER, PARENT | AlumnoLayout |
| `/clases/:aulaId` | Clases | [aula.tsx](../../apps/web/src/pages/aula.tsx) | USER, PARENT | AlumnoLayout |
| `/clases/:aulaId/mapa` | AulaMapaModulos | [AulaMapaModulos.tsx](../../apps/web/src/pages/AulaMapaModulos.tsx) | USER, PARENT | AlumnoLayout |
| `/tareas` | Tareas | [Tareas.tsx](../../apps/web/src/pages/Tareas.tsx) | USER, PARENT | AlumnoLayout |
| `/tareas/:id` | TareaDetalle | [TareaDetalle.tsx](../../apps/web/src/pages/TareaDetalle.tsx) | USER, PARENT | AlumnoLayout |
| `/encuestas` | AlumnoEncuestas | [AlumnoEncuestas.tsx](../../apps/web/src/pages/AlumnoEncuestas.tsx) | USER, PARENT | AlumnoLayout |
| `/progreso` | Progreso | [Progreso.tsx](../../apps/web/src/pages/Progreso.tsx) | USER, PARENT | AlumnoLayout |
| `/economia` | Economia | [Economia.tsx](../../apps/web/src/pages/Economia.tsx) | USER, PARENT | AlumnoLayout |
| `/pagos` | Pagos | [Pagos.tsx](../../apps/web/src/pages/Pagos.tsx) | USER, PARENT | AlumnoLayout |
| `/tienda-temas` | TiendaTemas | [TiendaTemas.tsx](../../apps/web/src/pages/TiendaTemas.tsx) | USER, PARENT | AlumnoLayout |
| `/calendario` | ProfesorCalendario | [ProfesorCalendario.tsx](../../apps/web/src/pages/ProfesorCalendario.tsx) | USER, PARENT | AlumnoLayout |
| `/profesor` | MenuProfesor | [MenuProfesor.tsx](../../apps/web/src/pages/MenuProfesor.tsx) | TEACHER | StaffLayout |
| `/profesor/cursos` | → redirección | — | TEACHER, DIRECTIVO, ADMIN | StaffLayout |
| `/profesor/cursos/nuevo` | → redirección | — | TEACHER, DIRECTIVO, ADMIN | StaffLayout |
| `/profesor/aulas` | ProfesorAulas | [ProfesorAulas.tsx](../../apps/web/src/pages/ProfesorAulas.tsx) | TEACHER | StaffLayout |
| `/profesor/aulas/:aulaId` | ProfesorAulaConfiguracion | [ProfesorAulaConfiguracion.tsx](../../apps/web/src/pages/ProfesorAulaConfiguracion.tsx) | TEACHER | StaffLayout |
| `/aulas/:aulaId` | Clases | [aula.tsx](../../apps/web/src/pages/aula.tsx) | TEACHER, DIRECTIVO, ADMIN | StaffLayout |
| `/profesor/evaluaciones` | ProfesorEvaluaciones | [ProfesorEvaluaciones.tsx](../../apps/web/src/pages/ProfesorEvaluaciones.tsx) | TEACHER | StaffLayout |
| `/profesor/encuestas` | ProfesorEncuestas | [ProfesorEncuestas.tsx](../../apps/web/src/pages/ProfesorEncuestas.tsx) | TEACHER | StaffLayout |
| `/profesor/tareas` | ProfesorTareas | [ProfesorTareas.tsx](../../apps/web/src/pages/ProfesorTareas.tsx) | TEACHER | StaffLayout |
| `/profesor/asistencia` | ProfesorAsistencia | [ProfesorAsistencia.tsx](../../apps/web/src/pages/ProfesorAsistencia.tsx) | TEACHER | StaffLayout |
| `/profesor/calificaciones` | ProfesorCalificaciones | [ProfesorCalificaciones.tsx](../../apps/web/src/pages/ProfesorCalificaciones.tsx) | TEACHER | StaffLayout |
| `/profesor/intentos/:attemptId` | ProfesorIntentoDetalle | [IntentoDetalle.tsx](../../apps/web/src/pages/profesor/IntentoDetalle.tsx) | TEACHER | StaffLayout |
| `/profesor/materiales` | ProfesorMateriales | [ProfesorMateriales.tsx](../../apps/web/src/pages/ProfesorMateriales.tsx) | TEACHER | StaffLayout |
| `/profesor/estadisticas` | ProfesorEstadisticas | [ProfesorEstadisticas.tsx](../../apps/web/src/pages/ProfesorEstadisticas.tsx) | TEACHER | StaffLayout |
| `/profesor/configuracion` | ProfesorConfiguracion | [ProfesorConfiguracion.tsx](../../apps/web/src/pages/ProfesorConfiguracion.tsx) | TEACHER | StaffLayout |
| `/profesor/calendario` | ProfesorCalendario | [ProfesorCalendario.tsx](../../apps/web/src/pages/ProfesorCalendario.tsx) | TEACHER, DIRECTIVO, ADMIN | StaffLayout |
| `/profesor/reportes` | ProfesorReportes | [ProfesorReportes.tsx](../../apps/web/src/pages/ProfesorReportes.tsx) | TEACHER | StaffLayout |
| `/admin` | Admin | [Admin.tsx](../../apps/web/src/pages/Admin.tsx) | ADMIN | StaffLayout |
| `/admin/usuarios` | AdminUsuarios | [AdminUsuarios.tsx](../../apps/web/src/pages/AdminUsuarios.tsx) | ADMIN | StaffLayout |
| `/admin/materias` | AdminMaterias | [AdminMaterias.tsx](../../apps/web/src/pages/AdminMaterias.tsx) | ADMIN | StaffLayout |
| `/admin/moderacion` | AdminModeracion | [AdminModeracion.tsx](../../apps/web/src/pages/AdminModeracion.tsx) | ADMIN, ADMIN_ESCUELA | StaffLayout |
| `/admin/plantillas-moderacion` | PlantillasModeracion | [PlantillasModeracion.tsx](../../apps/web/src/pages/admin/PlantillasModeracion.tsx) | ADMIN | StaffLayout |
| `/admin/reportes` | AdminReportesGlobal | [AdminReportesGlobal.tsx](../../apps/web/src/pages/AdminReportesGlobal.tsx) | ADMIN | StaffLayout |
| `/admin/verificaciones` | AdminVerificaciones | [AdminVerificaciones.tsx](../../apps/web/src/pages/AdminVerificaciones.tsx) | ADMIN | StaffLayout |
| `/admin/escuelas` | AdminEscuelas | [AdminEscuelas.tsx](../../apps/web/src/pages/AdminEscuelas.tsx) | ADMIN | StaffLayout |
| `/escuela/revision` | RevisionEscuela | [RevisionEscuela.tsx](../../apps/web/src/pages/RevisionEscuela.tsx) | ADMIN, ADMIN_ESCUELA, DIRECTIVO | StaffLayout |
| `/invitaciones` | Invitaciones | [Invitaciones.tsx](../../apps/web/src/pages/Invitaciones.tsx) | USER, TEACHER, DIRECTIVO, ADMIN, ADMIN_ESCUELA, PARENT | StaffLayout |
| `/registrar-escuela` | RegistrarEscuela | [RegistrarEscuela.tsx](../../apps/web/src/pages/RegistrarEscuela.tsx) | USER, TEACHER, DIRECTIVO, ADMIN, PARENT | StaffLayout |
| `/admin/comisiones` | AdminComisiones | [AdminComisiones.tsx](../../apps/web/src/pages/AdminComisiones.tsx) | ADMIN | StaffLayout |
| `/enterprise` | EnterpriseDashboard | [EnterpriseDashboard.tsx](../../apps/web/src/pages/EnterpriseDashboard.tsx) | DIRECTIVO | StaffLayout |
| `/enterprise/reportes` | EnterpriseReportes | [EnterpriseReportes.tsx](../../apps/web/src/pages/EnterpriseReportes.tsx) | DIRECTIVO | StaffLayout |
| `/enterprise/aulas` | EnterpriseAulas | [EnterpriseAulas.tsx](../../apps/web/src/pages/EnterpriseAulas.tsx) | DIRECTIVO | StaffLayout |
| `/enterprise/miembros` | EnterpriseMiembros | [EnterpriseMiembros.tsx](../../apps/web/src/pages/EnterpriseMiembros.tsx) | DIRECTIVO | StaffLayout |
| `/enterprise/familias` | EnterpriseFamilias | [EnterpriseFamilias.tsx](../../apps/web/src/pages/EnterpriseFamilias.tsx) | DIRECTIVO, ADMIN_ESCUELA | StaffLayout |
| `/enterprise/modulos` | EnterpriseModulos | [EnterpriseModulos.tsx](../../apps/web/src/pages/EnterpriseModulos.tsx) | DIRECTIVO | StaffLayout |
| `/enterprise/comisiones` | EnterpriseComisiones | [EnterpriseComisiones.tsx](../../apps/web/src/pages/EnterpriseComisiones.tsx) | DIRECTIVO | StaffLayout |
| `/enterprise/cobros` | EnterpriseCobros | [EnterpriseCobros.tsx](../../apps/web/src/pages/EnterpriseCobros.tsx) | DIRECTIVO | StaffLayout |
| `/enterprise/personalizacion` | EnterprisePersonalizacion | [EnterprisePersonalizacion.tsx](../../apps/web/src/pages/EnterprisePersonalizacion.tsx) | DIRECTIVO | StaffLayout |
| `/enterprise/calendario` | ProfesorCalendario | [ProfesorCalendario.tsx](../../apps/web/src/pages/ProfesorCalendario.tsx) | DIRECTIVO, ADMIN | StaffLayout |
| `/mensajes` | Mensajeria | [Mensajeria.tsx](../../apps/web/src/pages/Mensajeria.tsx) | USER, PARENT, TEACHER, DIRECTIVO, ADMIN | RoleLayout |
| `/perfil` | Perfil | [Perfil.tsx](../../apps/web/src/pages/Perfil.tsx) | USER, PARENT, TEACHER, DIRECTIVO, ADMIN | RoleLayout |
| `/sin-conexion` | ContenidoSinConexion | [ContenidoSinConexion.tsx](../../apps/web/src/pages/ContenidoSinConexion.tsx) | USER, PARENT, TEACHER, DIRECTIVO, ADMIN | RoleLayout |
| `/menualumno` | MenuAlumno | [menu-alumno.tsx](../../apps/web/src/pages/menu-alumno.tsx) | USER, PARENT, ADMIN | RoleLayout |
| `/hijos` | HijosProgreso | [HijosProgreso.tsx](../../apps/web/src/pages/HijosProgreso.tsx) | PARENT | RoleLayout |
| `/hijos/agregar` | HijosAgregar | [HijosAgregar.tsx](../../apps/web/src/pages/HijosAgregar.tsx) | PARENT | RoleLayout |
| `/modulos` | ModulosList | [ModulosList.tsx](../../apps/web/src/pages/modulos/ModulosList.tsx) | USER, PARENT, TEACHER, DIRECTIVO, ADMIN | RoleLayout |
| `/modulos/crear` | ModuloEditor | [ModuloEditor.tsx](../../apps/web/src/pages/modulos/ModuloEditor.tsx) | TEACHER, ADMIN, DIRECTIVO | RoleLayout |
| `/modulos/:id` | ModuloDetail | [ModuloDetail.tsx](../../apps/web/src/pages/modulos/ModuloDetail.tsx) | USER, PARENT, TEACHER, DIRECTIVO, ADMIN | RoleLayout |
| `/modulos/:id/editar` | ModuloEditor | [ModuloEditor.tsx](../../apps/web/src/pages/modulos/ModuloEditor.tsx) | TEACHER, ADMIN, DIRECTIVO | RoleLayout |
| `/modulos/:id/jugar` | ModuloDetail | [ModuloDetail.tsx](../../apps/web/src/pages/modulos/ModuloDetail.tsx) | USER, TEACHER, DIRECTIVO, ADMIN, PARENT | RoleLayout |
| `/quiz/attempt/:attemptId` | QuizAttempt | [QuizAttempt.tsx](../../apps/web/src/pages/quizzes/QuizAttempt.tsx) | USER, PARENT, TEACHER, ADMIN | RoleLayout |
| `/cuestionarios` | CuestionariosIndex | [CuestionariosIndex.tsx](../../apps/web/src/pages/CuestionariosIndex.tsx) | TEACHER, ADMIN, DIRECTIVO | RoleLayout |
| `/plantillas` | PlantillasIndex | [PlantillasIndex.tsx](../../apps/web/src/pages/PlantillasIndex.tsx) | TEACHER, ADMIN, DIRECTIVO | RoleLayout |
| `/plantillas/biblioteca` | PlantillasBiblioteca | [PlantillasBiblioteca.tsx](../../apps/web/src/pages/PlantillasBiblioteca.tsx) | TEACHER, ADMIN, DIRECTIVO | RoleLayout |
| `/plantillas/nueva` | PlantillaEditor | [PlantillaEditorTiza.tsx](../../apps/web/src/pages/PlantillaEditorTiza.tsx) | TEACHER, ADMIN, DIRECTIVO | RoleLayout |
| `/plantillas/:id` | PlantillaEditor | [PlantillaEditorTiza.tsx](../../apps/web/src/pages/PlantillaEditorTiza.tsx) | TEACHER, ADMIN, DIRECTIVO | RoleLayout |
| `/datasets` | VblangDatasetsIndex | [VblangDatasetsIndex.tsx](../../apps/web/src/pages/VblangDatasetsIndex.tsx) | TEACHER, ADMIN, DIRECTIVO | RoleLayout |
| `/datasets/biblioteca` | VblangDatasetsIndex | [VblangDatasetsIndex.tsx](../../apps/web/src/pages/VblangDatasetsIndex.tsx) | TEACHER, ADMIN, DIRECTIVO | RoleLayout |
| `/datasets/:id` | DatasetEditor | [DatasetEditor.tsx](../../apps/web/src/pages/DatasetEditor.tsx) | TEACHER, ADMIN, DIRECTIVO | RoleLayout |
| `/editor` | BookEditorPage | [BookEditorPage.tsx](../../apps/web/src/bookEditor/BookEditorPage.tsx) | USER, TEACHER, ADMIN, DIRECTIVO | RootLayout |
| `/editor/:id` | BookEditorPage | [BookEditorPage.tsx](../../apps/web/src/bookEditor/BookEditorPage.tsx) | USER, TEACHER, ADMIN, DIRECTIVO | RootLayout |
| `/bloques/editor` | BlockEditorPage | [BlockEditorPage.tsx](../../apps/web/src/blocks/v2/BlockEditorPage.tsx) | USER, TEACHER, ADMIN, DIRECTIVO | RootLayout |
| `/bloques/editor/:id` | BlockEditorPage | [BlockEditorPage.tsx](../../apps/web/src/blocks/v2/BlockEditorPage.tsx) | USER, TEACHER, ADMIN, DIRECTIVO | RootLayout |
| `/herramientas/presentacion-editor` | PresentacionEditorPage | [PresentacionEditorPage.tsx](../../apps/web/src/pages/herramientas/PresentacionEditorPage.tsx) | USER, TEACHER, ADMIN, DIRECTIVO | RootLayout |
| `/herramientas/linea-tiempo-editor` | LineaTiempoEditorPage | [LineaTiempoEditorPage.tsx](../../apps/web/src/pages/herramientas/LineaTiempoEditorPage.tsx) | USER, TEACHER, ADMIN, DIRECTIVO | RootLayout |
| `/admin/panel` | → redirección | — |  | RootLayout |
| `/profesor/editar-modulo/:id` | ModuloEditRedirect | — | TEACHER | RootLayout |
| `/profesor/calendario/detalle` | → redirección | — |  | RootLayout |
| `/profesor/mensajes` | → redirección | — |  | RootLayout |
| `/profesor/crear-modulo` | → redirección | — | TEACHER | RootLayout |
| `/profesor/modulos` | → redirección | — | TEACHER | RootLayout |
| `/*` | → redirección | — |  |  |
