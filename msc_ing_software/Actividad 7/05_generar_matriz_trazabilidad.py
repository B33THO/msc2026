"""Genera la matriz de trazabilidad a partir de 01_entrevista_reconstruida.md y 02_curado_de_entrevista.md.

Uso:  python 05_generar_matriz_trazabilidad.py
Sale: 05_matriz_trazabilidad.md

Cadena trazada: turno de la entrevista (T..) / decisión del analista (DA-..)
-> requerimiento de usuario (RU) -> requerimiento del sistema (RS-RF / RS-RNF)
-> brecha (CLAR) -> Épica / Feature / User Story del backlog de Azure Boards.
La matriz se lee hacia adelante (del requerimiento al tablero) y hacia atrás
(de cada turno a lo que originó), y cierra con el análisis de cobertura.
"""
import importlib.util
import re
import sys
from collections import defaultdict
from pathlib import Path

BASE = Path(__file__).resolve().parent
ENTREVISTA = BASE / "01_entrevista_reconstruida.md"
CURADO = BASE / "02_curado_de_entrevista.md"
DESTINO = BASE / "05_matriz_trazabilidad.md"

# Reutiliza el lector del backlog del generador del CSV, para que la matriz y Azure lean lo mismo.
_spec = importlib.util.spec_from_file_location("backlog", BASE / "03_generar_backlog_azure.py")
backlog = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(backlog)


def num(codigo):
    """Clave de orden natural: RS-RF-11a -> (11, 'a')."""
    m = re.search(r"^(.*?)(\d+)(\w?)$", codigo)
    return (m.group(1), int(m.group(2)), m.group(3)) if m else (codigo, 0, "")


def expandir_turnos(texto):
    """'T47–T49, T63' -> ['T47', 'T48', 'T49', 'T63']."""
    turnos = []
    for a, b in re.findall(r"T(\d+)(?:[–-]T(\d+))?", texto):
        turnos += [f"T{n:02d}" for n in range(int(a), int(b or a) + 1)]
    return turnos


def celdas(linea):
    return [c.strip() for c in linea.strip().strip("|").split("|")]


def leer_turnos(md):
    """T.. -> (sesión, resumen). Toma la respuesta de la óptica; en la sesión 1, el fragmento."""
    turnos, sesion, columnas = {}, "", []
    for linea in md.splitlines():
        if m := re.match(r"^## (Sesión \d)", linea):
            sesion = m.group(1)
        elif linea.startswith("| Turno"):
            columnas = celdas(linea)
        elif m := re.match(r"^\| (T\d+) \|", linea):
            if m.group(1) in turnos or not sesion:
                continue
            fila = dict(zip(columnas, celdas(linea)))
            texto = fila.get("Óptica") or fila.get("Resultado") or fila.get("Fragmento") or ""
            pregunta = fila.get("Analista") or fila.get("Supuesto que se leyó") or fila.get("Paso del prototipo")
            if pregunta and len(texto) < 40:  # respuesta corta ("No."): se antepone la pregunta
                texto = f"{pregunta} → {texto}"
            texto = re.sub(r"\*\*|`", "", texto)
            if len(texto) > 110:
                texto = texto[:107].rsplit(" ", 1)[0] + "…"
            turnos[m.group(1)] = (sesion, texto)
    return turnos


def leer_matriz(md):
    seccion = md.split("## 3. Matriz de requerimientos", 1)[1].split("\n## 4.", 1)[0]
    ru, rs = {}, {}
    for linea in seccion.splitlines():
        if m := re.match(r"^\| (RU-\d+) \|", linea):
            _, titulo, _, modulo, origen, clar, estado = celdas(linea)
            ru[m.group(1)] = dict(titulo=titulo, modulo=modulo, origen=origen,
                                  clar=clar, estado=estado)
        elif m := re.match(r"^\| (RS-RF-\w+) \|", linea):
            _, rid, enunciado, origen, clar, estado = celdas(linea)
            rs[m.group(1)] = dict(tipo="RF", ru=rid, enunciado=enunciado, origen=origen,
                                  clar=clar, estado=estado)
        elif m := re.match(r"^\| (RS-RNF-\d+) \|", linea):
            _, enunciado, categoria, origen, clar, estado = celdas(linea)
            rs[m.group(1)] = dict(tipo="RNF", ru="", categoria=categoria, enunciado=enunciado,
                                  origen=origen, clar=clar, estado=estado)
    for r in list(ru.values()) + list(rs.values()):
        r["turnos"] = expandir_turnos(r["origen"])
        r["da"] = re.findall(r"DA-\d+", r["origen"])
        r["otros"] = [o.strip() for o in r["origen"].split(",")
                      if o.strip() and not re.match(r"^(T\d+([–-]T\d+)?|DA-\d+)$", o.strip())]
        r["clars"] = [f"CLAR-{int(n):02d}" for n in re.findall(r"\d+", r["clar"])]
    return ru, rs


def leer_codigos(md, seccion, patron):
    parte = md.split(seccion, 1)[1].split("\n## ", 1)[0]
    return sorted(set(re.findall(patron, parte)), key=num)


def lista(codigos, vacio="—"):
    return ", ".join(codigos) if codigos else vacio


def main():
    md = CURADO.read_text(encoding="utf-8")
    turnos = leer_turnos(ENTREVISTA.read_text(encoding="utf-8"))
    ru, rs = leer_matriz(md)
    das = leer_codigos(md, "### Registro de decisiones del analista", r"^\| (DA-\d+) \|"
                       ) or sorted(set(re.findall(r"\| (DA-\d+) \|", md)), key=num)
    clars = sorted(set(re.findall(r"^\| (CLAR-\d+) \|", md, re.M)), key=num)
    # Turno -> brechas que planteó (columna Origen del catálogo).
    t_clar = defaultdict(list)
    for m in re.finditer(r"^\| (CLAR-\d+) \|.*\| ([^|]*) \|$", md, re.M):
        for t in expandir_turnos(m.group(2)):
            t_clar[t].append(m.group(1))

    # Backlog: RS -> historias, RU -> features, historia -> (épica, feature, bloqueada).
    rs_us, ru_ft, us_info, ft_info = defaultdict(list), defaultdict(list), {}, {}
    for ep in backlog.leer_backlog(md):
        for ft in ep["features"]:
            ft_info[ft["id"]] = (ep["id"], ft["titulo"])
            for t in ft["tags"]:
                if t.startswith("RU-"):
                    ru_ft[t].append(ft["id"])
            for us in ft["historias"]:
                tags = backlog.unicos(us["tags"])
                bloq = "Bloqueada-CLAR" in ft["tags"] or "Bloqueada-CLAR" in tags
                us_info[us["id"]] = dict(titulo=us["titulo"], ep=ep["id"], ft=ft["id"], bloq=bloq,
                                         rs=[t for t in tags if t.startswith(("RS-RF-", "RS-RNF-"))])
                for t in us_info[us["id"]]["rs"]:
                    rs_us[t].append(us["id"])

    # Turno -> RU / RS que origina; DA -> RS; CLAR -> RS.
    t_ru, t_rs, da_rs, clar_rs = (defaultdict(list) for _ in range(4))
    for rid, r in ru.items():
        for t in r["turnos"]:
            t_ru[t].append(rid)
    for sid, s in rs.items():
        for t in s["turnos"]:
            t_rs[t].append(sid)
        for d in s["da"]:
            da_rs[d].append(sid)
        for c in s["clars"]:
            clar_rs[c].append(sid)

    rf = [k for k in rs if rs[k]["tipo"] == "RF"]
    rnf = [k for k in rs if rs[k]["tipo"] == "RNF"]
    rf_sin_us = [k for k in rf if not rs_us[k]]
    rnf_sin_us = [k for k in rnf if not rs_us[k]]
    us_sin_rs = [u for u, i in us_info.items() if not i["rs"]]
    t_sin_req = [t for t in turnos if not t_ru[t] and not t_rs[t]]
    da_sin_rs = [d for d in das if not da_rs[d]]
    clar_sin_rs = [c for c in clars if not clar_rs[c] and not any(c in ru[r]["clars"] for r in ru)]
    rs_desconocidos = sorted({r for u in us_info.values() for r in u["rs"] if r not in rs}, key=num)
    bloqueadas = [u for u, i in us_info.items() if i["bloq"]]

    o = []
    w = o.append
    w("# Matriz de trazabilidad — Sistema de gestión para ópticas (óptica piloto)\n")
    w("**Fecha:** 03/12/2026 · **Analista:** Alberto · **Insumos:** "
      "[01_entrevista_reconstruida.md](01_entrevista_reconstruida.md) (turnos) · "
      "[02_curado_de_entrevista.md](02_curado_de_entrevista.md) (requerimientos, brechas y backlog) · "
      "[03_backlog_azure_boards.csv](03_backlog_azure_boards.csv) (tablero)\n")
    w("*Generada con `python 05_generar_matriz_trazabilidad.py`. Si cambia el curado, se vuelve a generar; "
      "no se edita a mano.*\n")
    w("**Cadena trazada:** turno de la entrevista (T) o decisión del analista (DA) → requerimiento de "
      "usuario (RU) → requerimiento del sistema (RS-RF / RS-RNF) → brecha abierta (CLAR) → "
      "Épica · Feature · User Story en Azure Boards. En Azure, las etiquetas (tags) de cada elemento "
      "repiten estos códigos, así que la cadena se puede recorrer en los dos sentidos.\n")
    w("1. [Resumen de cobertura](#1-resumen-de-cobertura)")
    w("2. [Matriz hacia adelante: requerimiento de usuario → tablero](#2-matriz-hacia-adelante-requerimiento-de-usuario--tablero)")
    w("3. [Matriz detallada: requerimiento del sistema → historia](#3-matriz-detallada-requerimiento-del-sistema--historia)")
    w("4. [Matriz hacia atrás: turno → requerimientos](#4-matriz-hacia-atrás-turno--requerimientos)")
    w("5. [Decisiones del analista → requerimientos](#5-decisiones-del-analista--requerimientos)")
    w("6. [Brechas → requerimientos afectados](#6-brechas--requerimientos-afectados)")
    w("7. [Huecos y observaciones](#7-huecos-y-observaciones)\n")
    w("---\n")

    # 1. Resumen
    pct = lambda a, b: f"{100 * a / b:.0f} %" if b else "—"
    w("## 1. Resumen de cobertura\n")
    w("| Eslabón | Total | Trazados | Cobertura | Sin trazar |")
    w("|---------|------:|---------:|----------:|------------|")
    t_con = len(turnos) - len(t_sin_req)
    w(f"| Turnos que originan al menos un requerimiento | {len(turnos)} | {t_con} | {pct(t_con, len(turnos))} | {lista(t_sin_req)} |")
    ru_con = [r for r in ru if ru_ft[r]]
    w(f"| RU con Feature en el tablero | {len(ru)} | {len(ru_con)} | {pct(len(ru_con), len(ru))} | {lista([r for r in ru if not ru_ft[r]])} |")
    w(f"| RS-RF con User Story | {len(rf)} | {len(rf) - len(rf_sin_us)} | {pct(len(rf) - len(rf_sin_us), len(rf))} | {lista(rf_sin_us)} |")
    w(f"| RS-RNF con User Story | {len(rnf)} | {len(rnf) - len(rnf_sin_us)} | {pct(len(rnf) - len(rnf_sin_us), len(rnf))} | {lista(rnf_sin_us)} |")
    w(f"| User Stories con RS | {len(us_info)} | {len(us_info) - len(us_sin_rs)} | {pct(len(us_info) - len(us_sin_rs), len(us_info))} | {lista(us_sin_rs)} |")
    w(f"| DA que respaldan algún RS | {len(das)} | {len(das) - len(da_sin_rs)} | {pct(len(das) - len(da_sin_rs), len(das))} | {lista(da_sin_rs)} |")
    w(f"| CLAR ligadas a algún RU o RS | {len(clars)} | {len(clars) - len(clar_sin_rs)} | {pct(len(clars) - len(clar_sin_rs), len(clars))} | {lista(clar_sin_rs)} |")
    w("")
    deriv = sum(1 for s in rs.values() if s["estado"] == "Derivado")
    w(f"De los {len(rs)} requerimientos del sistema, **{deriv} son Derivados** (salen de lo que dijo la óptica) "
      f"y **{len(rs) - deriv} Propuestos** (incluyen una DA, un supuesto o una norma). "
      f"**{len(bloqueadas)} de {len(us_info)} historias** llevan `Bloqueada-CLAR`: pueden refinarse, "
      "pero no comprometerse en un sprint hasta resolver su brecha.\n")
    w("---\n")

    # 2. RU -> tablero
    w("## 2. Matriz hacia adelante: requerimiento de usuario → tablero\n")
    w("| RU | Título | Módulo | Turnos | RS del sistema | Épica · Feature | User Stories | CLAR | Estado |")
    w("|----|--------|--------|--------|----------------|-----------------|--------------|------|--------|")
    for rid, r in ru.items():
        hijos = sorted((k for k, s in rs.items() if s["ru"] == rid), key=num)
        uss = sorted({u for k in hijos for u in rs_us[k]}, key=num)
        fts = backlog.unicos(ru_ft[rid])
        epft = "<br>".join(f"{ft_info[f][0]} · {f}" for f in fts) or "—"
        w(f"| {rid} | {r['titulo']} | {r['modulo']} | {lista(r['turnos'] + r['otros'])} | "
          f"{lista(hijos)} | {epft} | {lista(uss)} | {lista(r['clars'])} | {r['estado']} |")
    w("")
    w("---\n")

    # 3. RS -> historia
    w("## 3. Matriz detallada: requerimiento del sistema → historia\n")
    w("Una fila por requerimiento del sistema. **Origen** separa lo que dijo la óptica (turnos) de lo que "
      "propone el analista (DA) y de otras fuentes (supuestos de la guía, observaciones normativas). "
      "🔒 = la historia lleva `Bloqueada-CLAR`.\n")
    w("### 3.1 Funcionales\n")
    w("| RS-RF | RU | Turnos | DA / otro | CLAR | User Story | Feature | Épica | Estado |")
    w("|-------|----|--------|-----------|------|------------|---------|-------|--------|")
    for k in rf:
        s = rs[k]
        uss = rs_us[k]
        hist = "<br>".join(f"{u} {us_info[u]['titulo']}{' 🔒' if us_info[u]['bloq'] else ''}" for u in uss) or "**sin historia**"
        fts = backlog.unicos(us_info[u]["ft"] for u in uss)
        eps = backlog.unicos(us_info[u]["ep"] for u in uss)
        w(f"| {k} | {s['ru']} | {lista(s['turnos'])} | {lista(s['da'] + s['otros'])} | {lista(s['clars'])} | "
          f"{hist} | {lista(fts)} | {lista(eps)} | {s['estado']} |")
    w("")
    w("### 3.2 No funcionales\n")
    w("Los no funcionales no son historias propias: se verifican en la **Definición de terminado** de todas "
      "las features y en las historias que los citan.\n")
    w("| RS-RNF | Categoría | Turnos | DA / otro | CLAR | User Story que lo cita | Estado |")
    w("|--------|-----------|--------|-----------|------|------------------------|--------|")
    for k in rnf:
        s = rs[k]
        uss = rs_us[k]
        hist = "<br>".join(f"{u} {us_info[u]['titulo']}" for u in uss) or (
            "Definición de terminado" if k == "RS-RNF-09" else "transversal")
        w(f"| {k} | {s['categoria']} | {lista(s['turnos'])} | {lista(s['da'] + s['otros'])} | "
          f"{lista(s['clars'])} | {hist} | {s['estado']} |")
    w("")
    w("---\n")

    # 4. Turno -> requerimientos
    w("## 4. Matriz hacia atrás: turno → requerimientos\n")
    w("Para cada turno de la entrevista, qué requerimientos originó y en qué historias terminó. "
      "Responde a la pregunta *¿qué pasó con lo que dijo la óptica?*\n")
    sesion_actual = None
    for t, (sesion, texto) in sorted(turnos.items(), key=lambda x: num(x[0])):
        if sesion != sesion_actual:
            sesion_actual = sesion
            w(f"\n### {sesion}\n")
            w("| Turno | Lo que dijo la óptica | RU | RS | User Stories | Brechas que planteó |")
            w("|-------|----------------------|----|----|--------------|---------------------|")
        uss = sorted({u for k in t_rs[t] for u in rs_us[k]}, key=num)
        rus = sorted(set(t_ru[t]), key=num)
        rss = sorted(set(t_rs[t]), key=num)
        texto = texto.replace("|", "/") or "—"
        if not rus and not rss:
            texto += " *(sólo brecha)*" if t_clar[t] else " *(contexto)*"
        w(f"| {t} | {texto} | {lista(rus)} | {lista(rss)} | {lista(uss)} | {lista(sorted(set(t_clar[t]), key=num))} |")
    w("")
    w("---\n")

    # 5. DA
    w("## 5. Decisiones del analista → requerimientos\n")
    w("Lo que la óptica no dijo pero el analista propone. Cada DA debe validarse con la óptica (CLAR-46) "
      "antes de dar por firmes los requerimientos que respalda.\n")
    w("| DA | Requerimientos que respalda | User Stories |")
    w("|----|-----------------------------|--------------|")
    for d in das:
        rss = sorted(set(da_rs[d]), key=num)
        uss = sorted({u for k in rss for u in rs_us[k]}, key=num)
        w(f"| {d} | {lista(rss)} | {lista(uss)} |")
    w("")
    w("---\n")

    # 6. CLAR
    w("## 6. Brechas → requerimientos afectados\n")
    w("Qué queda en pausa mientras una brecha siga abierta. El texto de cada brecha está en el "
      "[catálogo de brechas](02_curado_de_entrevista.md#4-catálogo-de-brechas).\n")
    w("| CLAR | RU | RS afectados | User Stories afectadas |")
    w("|------|----|--------------|------------------------|")
    for c in clars:
        rus = [r for r in ru if c in ru[r]["clars"]]
        rss = sorted(set(clar_rs[c]), key=num)
        uss = sorted({u for k in rss for u in rs_us[k]}, key=num)
        w(f"| {c} | {lista(rus)} | {lista(rss)} | {lista(uss)} |")
    w("")
    w("---\n")

    # 7. Huecos
    w("## 7. Huecos y observaciones\n")
    obs = []
    if t_sin_req:
        detalle = "; ".join(f"{t} " + (f"planteó {lista(t_clar[t])}" if t_clar[t] else "es de contexto")
                            for t in t_sin_req)
        obs.append(f"**Turnos sin requerimiento ({len(t_sin_req)}):** {detalle}. "
                   "Ningún turno se excluyó (ver §1.13 del curado).")
    if rf_sin_us:
        obs.append(f"**RS-RF sin historia ({len(rf_sin_us)}):** {lista(rf_sin_us)}. Necesitan una historia "
                   "o una nota que diga dónde se cubren.")
    if rnf_sin_us:
        obs.append(f"**RS-RNF sin historia que los cite ({len(rnf_sin_us)}):** {lista(rnf_sin_us)}. "
                   "Se verifican de forma transversal (Definición de terminado y pruebas de plataforma).")
    if us_sin_rs:
        obs.append(f"**Historias sin requerimiento ({len(us_sin_rs)}):** {lista(us_sin_rs)}.")
    if da_sin_rs:
        obs.append(f"**DA que no respaldan ningún RS ({len(da_sin_rs)}):** {lista(da_sin_rs)}. "
                   "Se aplican a nivel de RU, de minuta o de plataforma.")
    if clar_sin_rs:
        obs.append(f"**CLAR sin requerimiento ligado ({len(clar_sin_rs)}):** {lista(clar_sin_rs)}. "
                   "Son preguntas generales del proyecto (alcance, validación, muestras).")
    if rs_desconocidos:
        obs.append(f"**Códigos citados en el backlog que no están en la matriz:** {lista(rs_desconocidos)}.")
    if not obs:
        obs.append("Sin huecos: toda la cadena está trazada.")
    for x in obs:
        w(f"- {x}")
    w("")

    DESTINO.write_text("\n".join(o), encoding="utf-8")
    print(f"Generado {DESTINO.name}: {len(turnos)} turnos, {len(ru)} RU, {len(rf)} RS-RF, {len(rnf)} RS-RNF, "
          f"{len(us_info)} US, {len(das)} DA, {len(clars)} CLAR")
    print(f"Turnos sin req: {t_sin_req}\nRF sin US: {rf_sin_us}\nRNF sin US: {rnf_sin_us}\n"
          f"US sin RS: {us_sin_rs}\nDA sin RS: {da_sin_rs}\nCLAR sin req: {clar_sin_rs}\n"
          f"Desconocidos: {rs_desconocidos}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
