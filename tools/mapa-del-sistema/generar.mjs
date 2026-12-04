// Genera las partes automáticas del mapa del sistema (docs/mapa/*.md) leyendo el código:
// rutas de la API, páginas de la web, modelos de la base y bibliotecas de la API.
// Uso: node tools/mapa-del-sistema/generar.mjs [--comprobar]
//   --comprobar: no escribe; termina con error si algún archivo generado quedó desactualizado.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const ts = createRequire(path.join(RAIZ, "api/package.json"))("typescript");
const SALIDA = path.join(RAIZ, "docs/mapa");
const COMPROBAR = process.argv.includes("--comprobar");

const rel = (p) => path.relative(RAIZ, p).split(path.sep).join("/");
const leer = (p) => fs.readFileSync(p, "utf8");
const parsear = (archivo) =>
  ts.createSourceFile(archivo, leer(archivo), ts.ScriptTarget.Latest, true,
    archivo.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
const linea = (sf, nodo) => sf.getLineAndCharacterOfPosition(nodo.getStart(sf)).line + 1;
const esc = (s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, " ");
const enlace = (archivo, n) => `[${path.basename(archivo)}${n ? `:${n}` : ""}](../../${rel(archivo)}${n ? `#L${n}` : ""})`;

function visitar(nodo, fn) {
  fn(nodo);
  ts.forEachChild(nodo, (h) => visitar(h, fn));
}

/** Primera oración del comentario inicial de un archivo, si tiene. */
function descripcionDeArchivo(archivo) {
  const texto = leer(archivo);
  const m = texto.match(/^\s*(?:\/\*\*?([\s\S]*?)\*\/|((?:\s*\/\/[^\n]*\n)+))/);
  if (!m) return "";
  const crudo = (m[1] ?? m[2] ?? "")
    .split("\n")
    .map((l) => l.replace(/^\s*(\/\/|\*)\s?/, "").trim())
    .filter((l) => l && !l.startsWith("@") && !/^eslint|^@ts-/.test(l))
    .join(" ");
  const oracion = crudo.split(/(?<=[.:])\s/)[0] ?? "";
  return oracion.length > 160 ? oracion.slice(0, 157) + "…" : oracion;
}

function escribir(nombre, contenido) {
  const destino = path.join(SALIDA, nombre);
  const encabezado = `<!-- Generado por tools/mapa-del-sistema/generar.mjs. No editar a mano: correr \`node tools/mapa-del-sistema/generar.mjs\`. -->\n\n`;
  const final = encabezado + contenido.trimEnd() + "\n";
  if (COMPROBAR) {
    const actual = fs.existsSync(destino) ? leer(destino) : "";
    if (actual !== final) {
      console.error(`desactualizado: ${rel(destino)}`);
      process.exitCode = 1;
    }
    return;
  }
  fs.mkdirSync(SALIDA, { recursive: true });
  fs.writeFileSync(destino, final);
  console.log("escrito", rel(destino));
}

// ------------------------------------------------------------------ API: montaje en app.ts
const APP = path.join(RAIZ, "api/src/app.ts");
function montajes() {
  const sf = parsear(APP);
  const importados = new Map(); // nombre local -> archivo
  for (const st of sf.statements) {
    if (!ts.isImportDeclaration(st) || !st.importClause?.namedBindings) continue;
    const mod = st.moduleSpecifier.text;
    if (!mod.startsWith(".")) continue;
    const archivo = path.resolve(path.dirname(APP), mod + ".ts");
    const nb = st.importClause.namedBindings;
    if (ts.isNamedImports(nb)) for (const el of nb.elements) importados.set(el.name.text, { archivo, exportado: (el.propertyName ?? el.name).text });
  }
  const resultado = new Map(); // `${archivo}#${exportado}` -> { prefijo, publica }
  let publica = true;
  visitar(sf, (n) => {
    if (!ts.isCallExpression(n) || !ts.isPropertyAccessExpression(n.expression)) return;
    if (n.expression.expression.getText(sf) !== "app" || n.expression.name.text !== "use") return;
    const args = n.arguments;
    if (args.length === 1 && args[0].getText(sf) === "requireUser") { publica = false; return; }
    let prefijo = "";
    let routerArg = args[args.length - 1];
    if (args.length >= 2 && ts.isStringLiteral(args[0])) prefijo = args[0].text;
    if (ts.isCallExpression(routerArg) && routerArg.arguments.length === 1) routerArg = routerArg.arguments[0]; // soloSusRutas(x)
    if (!ts.isIdentifier(routerArg)) return;
    const imp = importados.get(routerArg.text);
    if (!imp) return;
    const clave = `${imp.archivo}#${imp.exportado}`;
    if (!resultado.has(clave)) resultado.set(clave, { prefijo, publica });
  });
  return resultado;
}

// ------------------------------------------------------------------ API: rutas
const METODOS = new Set(["get", "post", "put", "patch", "delete"]);
const RUTAS_DIRS = [path.join(RAIZ, "api/src/routes"), path.join(RAIZ, "api/src/maps")];

function archivosTs(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return d.name === "__tests__" ? [] : archivosTs(p);
    return /\.tsx?$/.test(d.name) && !/\.(test|spec)\.tsx?$/.test(d.name) && !d.name.endsWith(".d.ts") ? [p] : [];
  });
}

function nombreMiddleware(sf, arg) {
  if (ts.isIdentifier(arg)) return arg.text;
  if (ts.isCallExpression(arg)) {
    const callee = arg.expression.getText(sf);
    if (callee.startsWith("express.")) return null;
    const primeros = arg.arguments.slice(0, 2).map((a) => (ts.isStringLiteral(a) ? `"${a.text}"` : a.getText(sf))).join(", ");
    const txt = `${callee}(${primeros})`;
    return txt.length > 60 ? `${callee}(…)` : txt;
  }
  if (ts.isPropertyAccessExpression(arg)) return arg.getText(sf);
  return null;
}

function rutasApi(montados) {
  const rutas = [];
  for (const archivo of RUTAS_DIRS.flatMap(archivosTs)) {
    const sf = parsear(archivo);
    const usosDeRouter = new Map(); // router -> middlewares de router.use(...)
    visitar(sf, (n) => {
      if (!ts.isCallExpression(n) || !ts.isPropertyAccessExpression(n.expression)) return;
      const router = n.expression.expression.getText(sf);
      const metodo = n.expression.name.text;
      if (metodo === "use" && /^[A-Za-z_]\w*$/.test(router) && router !== "app") {
        const mws = n.arguments.map((a) => nombreMiddleware(sf, a)).filter((x) => x && /^require|Limiter|limiter/.test(x));
        if (mws.length) usosDeRouter.set(router, [...(usosDeRouter.get(router) ?? []), ...mws]);
        return;
      }
      if (!METODOS.has(metodo) || !/^[A-Za-z_]\w*$/.test(router)) return;
      const [primero, ...resto] = n.arguments;
      if (!primero || !(ts.isStringLiteral(primero) || ts.isNoSubstitutionTemplateLiteral(primero))) return;
      const middlewares = resto.slice(0, -1).map((a) => nombreMiddleware(sf, a)).filter(Boolean);
      rutas.push({ archivo, router, metodo: metodo.toUpperCase(), ruta: primero.text, middlewares, linea: linea(sf, n) });
    });
    for (const r of rutas.filter((x) => x.archivo === archivo)) {
      const extra = usosDeRouter.get(r.router);
      if (extra) r.middlewares = [...extra.map((m) => `${m} (router)`), ...r.middlewares];
      const m = montados.get(`${archivo}#${r.router}`);
      r.montaje = m ?? null;
      if (m?.prefijo && !r.ruta.startsWith(m.prefijo)) r.ruta = (m.prefijo + (r.ruta === "/" ? "" : r.ruta)) || "/";
    }
  }
  return rutas;
}

function documentoRutas(rutas) {
  const porArchivo = new Map();
  for (const r of rutas) porArchivo.set(r.archivo, [...(porArchivo.get(r.archivo) ?? []), r]);
  const archivos = [...porArchivo.keys()].sort((a, b) => rel(a).localeCompare(rel(b)));
  const sesion = (r) => {
    if (!r.montaje) return "sin montar";
    const exige = r.middlewares.some((m) => m.startsWith("requireUser") || m.startsWith("requireAuth"));
    return r.montaje.publica && !exige ? "**pública**" : "con sesión";
  };
  let md = `# Rutas de la API\n\n`;
  md += `${rutas.length} rutas en ${archivos.length} archivos. «Sesión» indica si la ruta queda antes o después del \`app.use(requireUser)\` global de [app.ts](../../api/src/app.ts) (o si la propia ruta pide \`requireUser\`). «Sin montar» = el router no aparece en \`app.ts\`.\n\n`;
  md += `La columna «Controles» lista los middlewares declarados en la ruta. Los permisos que se revisan **dentro** del handler (dueño del módulo, miembro del aula, etc.) no aparecen acá: ver la guía [README.md](README.md).\n\n`;
  md += `## Índice\n\n` + archivos.map((a) => `- [${rel(a).replace("api/src/", "")}](#${path.basename(a, ".ts").replace(/[^a-z0-9-]/gi, "").toLowerCase()}) (${porArchivo.get(a).length})`).join("\n") + "\n";
  for (const a of archivos) {
    const desc = descripcionDeArchivo(a);
    md += `\n## ${path.basename(a, ".ts")}\n\n${enlace(a)}${desc ? ` — ${esc(desc)}` : ""}\n\n`;
    md += `| Método | Ruta | Sesión | Controles | Línea |\n|---|---|---|---|---|\n`;
    for (const r of porArchivo.get(a).sort((x, y) => x.linea - y.linea)) {
      md += `| ${r.metodo} | \`${esc(r.ruta)}\` | ${sesion(r)} | ${esc(r.middlewares.join(", ")) || "—"} | ${enlace(a, r.linea)} |\n`;
    }
  }
  return md;
}

// ------------------------------------------------------------------ API: bibliotecas
function documentoLib() {
  const libDir = path.join(RAIZ, "api/src/lib");
  const libs = archivosTs(libDir);
  const consumidores = new Map(libs.map((l) => [l, new Set()]));
  const todos = archivosTs(path.join(RAIZ, "api/src"));
  for (const archivo of todos) {
    const sf = parsear(archivo);
    for (const st of sf.statements) {
      if (!ts.isImportDeclaration(st) && !ts.isExportDeclaration(st)) continue;
      const mod = st.moduleSpecifier?.text;
      if (!mod?.startsWith(".")) continue;
      const base = path.resolve(path.dirname(archivo), mod);
      for (const cand of [base + ".ts", base + ".tsx", path.join(base, "index.ts")]) {
        if (consumidores.has(cand)) { consumidores.get(cand).add(archivo); break; }
      }
    }
  }
  let md = `# Bibliotecas de la API (api/src/lib)\n\n`;
  md += `${libs.length} archivos. «Usado por» cuenta los archivos de \`api/src\` (sin pruebas) que lo importan; sirve para saber qué se rompe si se toca.\n\n`;
  md += `| Archivo | Qué hace | Usado por |\n|---|---|---|\n`;
  for (const l of libs.sort((a, b) => rel(a).localeCompare(rel(b)))) {
    const usos = [...consumidores.get(l)].map((u) => path.basename(u, path.extname(u))).sort();
    const lista = usos.length > 6 ? `${usos.slice(0, 6).join(", ")} y ${usos.length - 6} más` : usos.join(", ");
    md += `| ${enlace(l)} | ${esc(descripcionDeArchivo(l)) || "—"} | ${usos.length ? `${usos.length}: ${esc(lista)}` : "—"} |\n`;
  }
  return md;
}

// ------------------------------------------------------------------ Base de datos (Prisma)
function documentoBase() {
  const schema = path.join(RAIZ, "api/prisma/schema.prisma");
  const texto = leer(schema);
  const lineas = texto.split("\n");
  const modelos = [];
  let actual = null;
  let comentario = [];
  lineas.forEach((l, i) => {
    const m = l.match(/^model\s+(\w+)\s*\{/);
    if (m) {
      actual = { nombre: m[1], linea: i + 1, tabla: null, campos: [], relaciones: new Set(), doc: comentario.join(" ") };
      comentario = [];
      return;
    }
    if (!actual) {
      const c = l.match(/^\s*\/\/\/?\s?(.*)$/);
      comentario = c ? [...comentario, c[1]].slice(-3) : [];
      return;
    }
    if (/^\}/.test(l)) { modelos.push(actual); actual = null; return; }
    const mapa = l.match(/@@map\("([^"]+)"\)/);
    if (mapa) actual.tabla = mapa[1];
    const campo = l.match(/^\s+(\w+)\s+(\w+)(\[\])?(\?)?/);
    if (campo && !l.trim().startsWith("//") && !l.trim().startsWith("@@")) actual.campos.push({ nombre: campo[1], tipo: campo[2] });
  });
  const nombres = new Set(modelos.map((m) => m.nombre));
  for (const m of modelos) for (const c of m.campos) if (nombres.has(c.tipo)) m.relaciones.add(c.tipo);

  // dónde se usa cada modelo: prisma.<modelo>. / tx.<modelo>.
  const usos = new Map(modelos.map((m) => [m.nombre, new Set()]));
  const camel = new Map(modelos.map((m) => [m.nombre[0].toLowerCase() + m.nombre.slice(1), m.nombre]));
  for (const archivo of archivosTs(path.join(RAIZ, "api/src"))) {
    const t = leer(archivo);
    for (const [c, nombre] of camel) if (new RegExp(`\\b(?:prisma|tx|db|client)\\.${c}\\.`).test(t)) usos.get(nombre).add(path.basename(archivo, ".ts"));
  }

  let md = `# Base de datos\n\n`;
  md += `${modelos.length} modelos en [schema.prisma](../../api/prisma/schema.prisma) (PostgreSQL). «Relaciona con» son las relaciones declaradas en Prisma; muchas tablas se unen solo por id sin relación declarada (por ejemplo \`ClaseModulo.moduloId\`), así que conviene mirar también los campos \`…Id\`. «Usado en» lista los archivos de \`api/src\` que la consultan.\n\n`;
  md += `| Modelo | Tabla | Campos | Relaciona con | Usado en |\n|---|---|---|---|---|\n`;
  for (const m of modelos.sort((a, b) => a.nombre.localeCompare(b.nombre))) {
    const ids = m.campos.filter((c) => /Id$/.test(c.nombre)).map((c) => c.nombre);
    const u = [...usos.get(m.nombre)].sort();
    const listaU = u.length > 5 ? `${u.slice(0, 5).join(", ")} y ${u.length - 5} más` : u.join(", ");
    md += `| [${m.nombre}](../../api/prisma/schema.prisma#L${m.linea}) | \`${m.tabla ?? m.nombre}\` | ${m.campos.length}${ids.length ? ` (${esc(ids.join(", "))})` : ""} | ${[...m.relaciones].join(", ") || "—"} | ${esc(listaU) || "—"} |\n`;
  }
  return md;
}

// ------------------------------------------------------------------ Web: páginas
function documentoWeb() {
  const archivo = path.join(RAIZ, "apps/web/src/router.tsx");
  const sf = parsear(archivo);
  const componentes = new Map(); // Nombre -> archivo
  for (const st of sf.statements) {
    if (ts.isImportDeclaration(st) && st.importClause?.name) {
      componentes.set(st.importClause.name.text, st.moduleSpecifier.text);
    }
    if (ts.isVariableStatement(st)) {
      for (const d of st.declarationList.declarations) {
        const txt = d.initializer?.getText(sf) ?? "";
        const m = txt.match(/import\(\s*["']([^"']+)["']\s*\)/);
        if (m && ts.isIdentifier(d.name)) componentes.set(d.name.text, m[1]);
      }
    }
  }
  const resolver = (mod) => {
    if (!mod?.startsWith(".")) return null;
    const base = path.resolve(path.dirname(archivo), mod);
    for (const c of [base + ".tsx", base + ".ts", path.join(base, "index.tsx"), path.join(base, "index.ts")]) if (fs.existsSync(c)) return c;
    return null;
  };

  /** Del JSX de `element`, el componente de página y los roles de ProtectedRoute. */
  function analizarElemento(expr) {
    const nombres = [];
    let roles = null;
    let layout = false;
    visitar(expr, (n) => {
      if (ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n)) {
        const tag = n.tagName.getText(sf);
        if (tag === "ProtectedRoute") {
          for (const at of n.attributes.properties) {
            if (ts.isJsxAttribute(at) && at.name.getText(sf) === "allow") roles = at.initializer?.getText(sf).replace(/[{}\[\]'"\s]/g, "").replace(/,/g, ", ");
          }
          return;
        }
        if (tag === "Navigate") { nombres.push("→ redirección"); return; }
        if (tag === "Suspense" || tag === "Outlet") return;
        if (/Layout$/.test(tag)) layout = true;
        nombres.push(tag);
      }
    });
    return { componente: nombres.find((x) => !/Layout$/.test(x)) ?? nombres[0] ?? null, roles, layout, layoutNombre: nombres.find((x) => /Layout$/.test(x)) };
  }

  const filas = [];
  function recorrer(arreglo, prefijo, rolesHeredados, layoutActual) {
    for (const el of arreglo.elements) {
      if (!ts.isObjectLiteralExpression(el)) continue;
      const prop = (k) => el.properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText(sf) === k)?.initializer;
      const p = prop("path");
      const indice = prop("index")?.getText(sf) === "true";
      const segmento = p && ts.isStringLiteral(p) ? p.text : "";
      const ruta = segmento.startsWith("/") ? segmento : [prefijo.replace(/\/$/, ""), segmento].filter((x) => x !== "").join("/") || "/";
      const elemento = prop("element");
      const info = elemento ? analizarElemento(elemento) : { componente: null, roles: null };
      const roles = info.roles ?? rolesHeredados;
      const layout = info.layoutNombre ?? layoutActual;
      const hijos = prop("children");
      if ((p || indice) && info.componente && !/Layout$/.test(info.componente)) {
        const destino = resolver(componentes.get(info.componente));
        filas.push({ ruta: ruta.startsWith("/") ? ruta : "/" + ruta, componente: info.componente, destino, roles, layout, linea: linea(sf, el) });
      }
      if (hijos && ts.isArrayLiteralExpression(hijos)) recorrer(hijos, p ? ruta : prefijo, roles, layout);
    }
  }
  visitar(sf, (n) => {
    if (ts.isCallExpression(n) && n.expression.getText(sf) === "createBrowserRouter" && ts.isArrayLiteralExpression(n.arguments[0])) recorrer(n.arguments[0], "", null, null);
  });

  let md = `# Páginas de la web\n\n`;
  md += `${filas.length} rutas de [router.tsx](../../apps/web/src/router.tsx). «Roles» sale del \`<ProtectedRoute allow>\` más cercano; vacío = la decide el layout o es pública. Que la web oculte una página no reemplaza el control de la API.\n\n`;
  md += `| Ruta | Página | Archivo | Roles | Layout |\n|---|---|---|---|---|\n`;
  for (const f of filas) {
    md += `| \`${esc(f.ruta)}\` | ${esc(f.componente)} | ${f.destino ? enlace(f.destino) : "—"} | ${esc(f.roles ?? "")} | ${esc(f.layout ?? "")} |\n`;
  }
  return md;
}

// ------------------------------------------------------------------ principal
const montados = montajes();
const rutas = rutasApi(montados);
escribir("api-rutas.md", documentoRutas(rutas));
escribir("api-bibliotecas.md", documentoLib());
escribir("base-de-datos.md", documentoBase());
escribir("web-paginas.md", documentoWeb());
