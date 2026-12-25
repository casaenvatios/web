"""Imagen del precio de un día (1080x1350) para compartir. Usa el precio sin impuestos, como la
imagen diaria de redes. Función: crea(p, iso, ruta) con p = 24 precios en €/kWh."""
import datetime
import os
from PIL import Image, ImageDraw, ImageFont

FUENTES = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fuentes")
DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre",
         "octubre", "noviembre", "diciembre"]


def crea(p, dia, ruta):
    f = lambda w, s: ImageFont.truetype(os.path.join(FUENTES, f"Inter-{w}.otf"), s)
    W, H = 1080, 1350
    BG, INK, MUTED = (250, 248, 243), (28, 33, 38), (110, 116, 122)
    VERDE, AMAR, ROJO = (46, 160, 90), (236, 178, 46), (214, 69, 65)
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    fe = datetime.date.fromisoformat(dia)
    fecha = f"{DIAS[fe.weekday()]} {fe.day} de {MESES[fe.month - 1]}"
    M = 72
    d.text((M, 70), "PRECIO DE LA LUZ", font=f("Bold", 34), fill=MUTED)
    d.text((M, 112), fecha.capitalize(), font=f("ExtraBold", 72), fill=INK)
    s = sorted(p)
    t1, t2 = s[7], s[15]
    col = lambda v: VERDE if v <= t1 else (AMAR if v <= t2 else ROJO)
    imin, imax = p.index(min(p)), p.index(max(p))
    media = sum(p) / 24
    b = min(range(22), key=lambda i: sum(p[i:i + 3]))

    def tarjeta(x, y, w, titulo, valor, sub, c):
        d.rounded_rectangle((x, y, x + w, y + 190), 24, fill=(255, 255, 255), outline=(230, 226, 218), width=2)
        d.text((x + 28, y + 24), titulo, font=f("SemiBold", 28), fill=MUTED)
        d.text((x + 28, y + 64), valor, font=f("ExtraBold", 60), fill=c)
        d.text((x + 28, y + 138), sub, font=f("Regular", 28), fill=MUTED)

    cw = (W - 2 * M - 2 * 24) // 3
    y0 = 250
    cent = lambda v: f"{v * 100:.1f}".replace(".", ",")
    tarjeta(M, y0, cw, "Más barata", f"{imin:02d}-{imin + 1:02d} h", cent(p[imin]) + " c€/kWh", VERDE)
    tarjeta(M + cw + 24, y0, cw, "Más cara", f"{imax:02d}-{imax + 1:02d} h", cent(p[imax]) + " c€/kWh", ROJO)
    tarjeta(M + 2 * (cw + 24), y0, cw, "Media", cent(media), "c€/kWh", INK)
    gx0, gx1, gy0, gy1 = M, W - M, 520, 1000
    d.text((M, 470), "Hora a hora", font=f("Bold", 32), fill=INK)
    vmax = max(p) * 1.05
    bw = (gx1 - gx0) / 24
    for i, v in enumerate(p):
        h = (v / vmax) * (gy1 - gy0)
        x = gx0 + i * bw
        d.rounded_rectangle((x + 4, gy1 - h, x + bw - 4, gy1), 8, fill=col(v))
    for i in range(0, 24, 3):
        d.text((gx0 + i * bw + bw / 2, gy1 + 14), f"{i:02d}", font=f("SemiBold", 24), fill=MUTED, anchor="mt")
    d.line((gx0, gy1, gx1, gy1), fill=(210, 205, 196), width=2)
    d.rounded_rectangle((M, 1075, W - M, 1195), 24, fill=(232, 245, 236))
    d.text((M + 32, 1097), "Lavadora o lavavajillas:", font=f("SemiBold", 30), fill=INK)
    d.text((M + 32, 1139), f"de {b:02d}:00 a {b + 3:02d}:00, la franja de 3 horas más barata", font=f("Regular", 30), fill=INK)
    d.text((M, 1232), "Casa en Vatios", font=f("ExtraBold", 36), fill=INK)
    d.text((M, 1280), "PVPC 2.0TD, término de energía sin impuestos. Fuente: Red Eléctrica.", font=f("Regular", 22), fill=MUTED)
    d.text((W - M, 1240), "casaenvatios.es", font=f("SemiBold", 28), fill=VERDE, anchor="ra")
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    im.save(ruta, quality=84, optimize=True)
