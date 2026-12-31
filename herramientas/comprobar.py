"""Comprueba la web sin abrirla: que index.html está al día y que no falta ningún archivo.

Uso: python herramientas/comprobar.py
"""
import re
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
fallos = []

antes = (RAIZ / "index.html").read_text(encoding="utf-8")
subprocess.run([sys.executable, str(RAIZ / "herramientas/generar.py")], check=True)
html = (RAIZ / "index.html").read_text(encoding="utf-8")
if html != antes:
    fallos.append("index.html no coincide con los textos: ejecuta herramientas/generar.py y súbelo")

# archivos que piden el HTML, el CSS y los módulos
for ruta in set(re.findall(r'(?:src|href|poster)="((?!https?:|mailto:|data:|#)[^"]+)"', html)):
    if not (RAIZ / ruta.split('?')[0]).exists():
        fallos.append(f"index.html pide {ruta} y no existe")
for css in (RAIZ / "css").glob("*.css"):
    for ruta in re.findall(r"url\((?![\"']?data:)[\"']?([^)\"']+)", css.read_text(encoding="utf-8")):
        if not (css.parent / ruta).exists():
            fallos.append(f"{css.name} pide {ruta} y no existe")
for js in (RAIZ / "js").rglob("*.js"):
    for ruta in re.findall(r"(?:from\s*|import\()['\"](\.[^'\"]+)", js.read_text(encoding="utf-8")):
        if not (js.parent / ruta).exists():
            fallos.append(f"{js.name} importa {ruta} y no existe")
for idioma in ("en", "it"):
    for giro in "pl":
        for copia in range(1, 6):
            for tipo in ("webp", "pdf"):
                if not (RAIZ / f"doc/{idioma}-{giro}-{copia}.{tipo}").exists():
                    fallos.append(f"falta doc/{idioma}-{giro}-{copia}.{tipo}")

# enlaces internos
ids = set(re.findall(r'\bid="([^"]+)"', html)) | set(re.findall(r'data-vista="([^"]+)"', html))
for ancla in set(re.findall(r'href="#([^"]+)"', html)) - ids:
    fallos.append(f"el enlace #{ancla} no lleva a ningún sitio")

print("\n".join(fallos) if fallos else "Todo en su sitio.")
raise SystemExit(bool(fallos))
