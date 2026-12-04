"""Genera el CSV de importación para Azure Boards a partir de 02_curado_de_entrevista.md.

Uso:  python 03_generar_backlog_azure.py
Sale: 03_backlog_azure_boards.csv (UTF-8 con BOM, formato jerárquico Title 1..3)

Jerarquía Epic -> Feature -> User Story, igual que el modelo de clase
(07_backlog_azure_boards.csv), sin tareas: las tareas se definen en la planeación
del sprint. Story Points se dejan vacíos: se estiman en el refinamiento.
"""
import csv
import html
import re
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent
ORIGEN = BASE / "02_curado_de_entrevista.md"
DESTINO = BASE / "03_backlog_azure_boards.csv"

COLUMNAS = ["ID", "Work Item Type", "Title 1", "Title 2", "Title 3", "Description",
            "Acceptance Criteria", "Priority", "Story Points", "Value Area", "Risk", "Tags"]

DOD = ("Criterios de aceptación probados y aprobados; permisos por rol verificados; "
       "operaciones registradas en bitácora; funciona en los dispositivos acordados (RS-RNF-09); "
       "validado con el dueño de la óptica piloto.")


def tags_de(texto):
    """Extrae las etiquetas en `código` y expande rangos como `RS-RF-11a`…`RS-RF-11e`."""
    texto = re.sub(r"`RS-RF-11a`…`RS-RF-11e`", " ".join(f"`RS-RF-11{c}`" for c in "abcde"), texto)
    return re.findall(r"`([^`]+)`", texto)


def sin_tags(texto):
    return re.sub(r"\s*`[^`]+`(…`[^`]+`)?", "", texto).strip()


def lista_html(items):
    return "<ul>" + "".join(f"<li>{html.escape(i[:1].upper() + i[1:])}</li>" for i in items) + "</ul>"


def leer_matriz(md):
    """Diccionario ID -> enunciado para RU, RS-RF y RS-RNF."""
    req = {}
    for linea in md.splitlines():
        m = re.match(r"^\| (RU-\d+|RS-RF-\w+|RS-RNF-\d+) \|(.*)\|$", linea)
        if not m:
            continue
        celdas = [c.strip() for c in m.group(2).split("|")]
        if m.group(1).startswith("RU-"):
            req[m.group(1)] = f"{celdas[0]}: {celdas[1]}"
        elif m.group(1).startswith("RS-RF-"):
            req[m.group(1)] = celdas[1]
        else:
            req[m.group(1)] = celdas[0]
    return req


def leer_backlog(md):
    seccion = md.split("## 5. Backlog para Azure Boards", 1)[1].split("\n## 6.", 1)[0]
    epicas = []
    for linea in seccion.splitlines():
        if m := re.match(r"^### (EP\d+) · (.+)$", linea):
            epicas.append({"id": m.group(1), "titulo": m.group(2), "criterios": [], "features": []})
        elif m := re.match(r"^\*Criterios de la épica:\* (.+)$", linea):
            epicas[-1]["criterios"] = [c.strip().rstrip(".") for c in m.group(1).split(" · ")]
        elif m := re.match(r"^\*\*(FT\d+\.\d+) (.+?)\*\* — (.*)$", linea):
            resto = m.group(3)
            crit = re.search(r"\*Criterios:\* (.+?)(?= `|$)", resto)
            epicas[-1]["features"].append({
                "id": m.group(1), "titulo": m.group(2),
                "criterios": [c.strip().rstrip(".") for c in crit.group(1).split(" · ")] if crit else [],
                "tags": tags_de(resto), "historias": []})
        elif m := re.match(r"^- \*\*(US-\d+) (.+?)\*\* — (.*)$", linea):
            resto = m.group(3)
            epicas[-1]["features"][-1]["historias"].append({
                "id": m.group(1), "titulo": m.group(2), "historia": sin_tags(resto),
                "tags": tags_de(resto), "criterios": []})
        elif m := re.match(r"^  - (Dado .+)$", linea):
            hist = epicas[-1]["features"][-1]["historias"][-1]
            hist["criterios"].append(sin_tags(m.group(1)))
            hist["tags"] += tags_de(m.group(1))
    return epicas


def unicos(seq):
    return list(dict.fromkeys(seq))


def main():
    md = ORIGEN.read_text(encoding="utf-8")
    req = leer_matriz(md)
    epicas = leer_backlog(md)
    filas, cubiertos = [], set()

    for ep in epicas:
        rus = unicos(t for f in ep["features"] for t in f["tags"] if t.startswith("RU-"))
        desc = (f"<p>Épica {ep['id']} del sistema de gestión para la óptica piloto.</p>"
                f"<p><b>Features:</b></p>"
                + lista_html([f"{f['id']} {f['titulo']}" for f in ep["features"]])
                + f"<p><b>Requerimientos de usuario:</b></p>"
                + lista_html([f"{r} — {req.get(r, '')}" for r in rus]))
        filas.append(["", "Epic", f"{ep['id']} {ep['titulo']}", "", "", desc,
                      lista_html(ep["criterios"]), "1", "", "Business", "",
                      "; ".join([ep["id"]] + rus)])

        for ft in ep["features"]:
            bloqueada_ft = "Bloqueada-CLAR" in ft["tags"]
            rus_ft = [t for t in ft["tags"] if t.startswith("RU-")]
            desc = (lista_html([f"{r} — {req.get(r, '')}" for r in rus_ft])
                    + f"<p><b>Definición de terminado:</b> {html.escape(DOD)}</p>")
            filas.append(["", "Feature", "", f"{ft['id']} {ft['titulo']}", "", desc,
                          lista_html(ft["criterios"]), "2" if bloqueada_ft else "1", "",
                          "Business", "", "; ".join(unicos([ep["id"], ft["id"]] + ft["tags"]))])

            for us in ft["historias"]:
                tags = unicos(us["tags"])
                rfs = [t for t in tags if t.startswith(("RS-RF-", "RS-RNF-"))]
                cubiertos.update(rfs)
                clars = unicos([t for t in ft["tags"] + tags if t.startswith("CLAR-")])
                bloqueada = bloqueada_ft or "Bloqueada-CLAR" in tags
                desc = (f"<p><b>Historia:</b> {html.escape(us['historia'])}</p>"
                        f"<p><b>Requerimientos del sistema:</b></p>"
                        + lista_html([f"{r} — {req.get(r, '')}" for r in rfs])
                        + f"<p><b>Origen en la entrevista:</b> "
                        + (", ".join(t for t in tags if re.match(r"^(T\d+|DA-\d+)$", t)) or "—") + "</p>")
                if clars:
                    desc += f"<p><b>Brechas abiertas:</b> {', '.join(clars)}</p>"
                if bloqueada:
                    desc += ("<p><b>Bloqueada por CLAR:</b> puede refinarse, pero no comprometerse "
                             "en un sprint hasta resolver la brecha.</p>")
                etiquetas = [ep["id"], ft["id"], us["id"]] + [t for t in tags if t != "Bloqueada-CLAR"]
                if bloqueada:
                    etiquetas.append("Bloqueada-CLAR")
                filas.append(["", "User Story", "", "", f"{us['id']} {us['titulo']}", desc,
                              lista_html(us["criterios"]), "2" if bloqueada else "1", "",
                              "Business", "2 - Medium" if bloqueada else "3 - Low",
                              "; ".join(unicos(etiquetas))])

    with DESTINO.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(COLUMNAS)
        w.writerows(filas)

    tipos = {t: sum(1 for x in filas if x[1] == t) for t in ("Epic", "Feature", "User Story")}
    bloqueadas = sum(1 for x in filas if x[1] == "User Story" and "Bloqueada-CLAR" in x[-1])
    sin_cubrir = sorted(r for r in req if r.startswith("RS-RF-") and r not in cubiertos)
    sin_criterios = [x[2] or x[3] or x[4] for x in filas if x[6] == "<ul></ul>"]
    print(f"Generado {DESTINO.name}: {tipos}; historias bloqueadas: {bloqueadas}")
    print(f"RS-RF sin historia: {sin_cubrir or 'ninguno'}")
    print(f"Elementos sin criterios: {sin_criterios or 'ninguno'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
