"""Gera os ícones da página (imagens/icones/*.svg) a partir da tabela vetorial
do plugin (Common/IconesDoRibbon.cs, no repositório privado), para a home
mostrar os mesmos desenhos que o botão tem no Revit.

Uso: python3 .github/home/icones.py <IconesDoRibbon.cs> imagens/icones

Cores e traço seguem o tema claro do arquivo C#, no traço fino dos botões
grandes (1,5 x 0,8).
"""
import re
import sys
from pathlib import Path

CORES = {
    "Contorno": "#6E6E6E",
    "Acento": "#3B9CEB",
    "Cinza": "#E3E6E8",
    "AzulClaro": "#BDDCF3",
    "Branco": "#FFFFFF",
    "Sair": "#C0392B",
}
AFINAR = 0.8

origem, destino = Path(sys.argv[1]), Path(sys.argv[2])
texto = origem.read_text(encoding="utf-8")
destino.mkdir(parents=True, exist_ok=True)

blocos = re.findall(r'\["(\w+)"\] = new\[\]\s*\{(.*?)\n\s*\},', texto, re.S)
if not blocos:
    sys.exit("Nenhum ícone encontrado; o formato do IconesDoRibbon.cs mudou?")

num = r"([\d.]+)"
for nome, corpo in blocos:
    partes = []
    for linha in re.findall(r"new Parte\((.*?)\),?\s*$", corpo, re.M):
        traco, preenchimento = re.findall(r"Papel\.(\w+)", linha)[:2]
        espessura = 1.5
        if m := re.search(r"espessura: " + num, linha):
            espessura = float(m.group(1))
        atributos = [
            f'stroke="{CORES[traco]}"' if traco != "Nenhum" else 'stroke="none"',
            f'fill="{CORES[preenchimento]}"' if preenchimento != "Nenhum" else 'fill="none"',
        ]
        if traco != "Nenhum":
            atributos.append(f'stroke-width="{espessura * AFINAR:g}"')
        if m := re.search(r"tracejado: new double\[\] \{ ([\d., ]+) \}", linha):
            atributos.append(f'stroke-dasharray="{m.group(1).replace(",", "")}" stroke-linecap="butt"')
        attrs = " ".join(atributos)

        if m := re.search(r'Caminho\("(.*?)"\)', linha):
            partes.append(f'<path d="{m.group(1)}" {attrs}/>')
        elif m := re.search(r"Retangulo\(" + r",\s*".join([num] * 5) + r"\)", linha):
            x, y, w, h, r = m.groups()
            partes.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" {attrs}/>')
        elif m := re.search(r"Circulo\(" + r",\s*".join([num] * 3) + r"\)", linha):
            x, y, r = m.groups()
            partes.append(f'<circle cx="{x}" cy="{y}" r="{r}" {attrs}/>')
        else:
            sys.exit(f"Forma desconhecida em {nome}: {linha}")

    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" '
        'stroke-linecap="round" stroke-linejoin="round">' + "".join(partes) + "</svg>\n"
    )
    (destino / f"{nome}.svg").write_text(svg, encoding="utf-8")

print(f"{len(blocos)} ícones em {destino}")
