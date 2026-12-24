"""Junta tudo em um único arquivo: python3 montar.py [destino]"""
import base64, pathlib, sys
s = pathlib.Path(__file__).resolve().parent
fontes = "".join(
    '@font-face{font-family:"Baloo 2";font-weight:%d;src:url(data:font/woff2;base64,%s) format("woff2")}\n'
    % (p, base64.b64encode((s / f"baloo-2-latin-{p}-normal.woff2").read_bytes()).decode()) for p in (600, 800))
h = (s / "pagina.html").read_text("utf-8")
h = h.replace("/*CSS*/", fontes + (s / "estilo.css").read_text("utf-8")).replace("/*JS*/", (s / "jogo.js").read_text("utf-8").replace("/*TEXTOS*/", (s / "textos.js").read_text("utf-8")).replace("/*CONTAS*/", (s / "contas.js").read_text("utf-8")))
pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else s.parent / "Digitador.html").write_text(h, "utf-8")
