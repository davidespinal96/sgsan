from pathlib import Path
import re
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
FONT = Path(r"C:\Windows\Fonts\arial.ttf")
BOLD = Path(r"C:\Windows\Fonts\arialbd.ttf")


def font(size, bold=False):
    path = BOLD if bold else FONT
    return ImageFont.truetype(str(path), size)


def wrap(draw, text, face, max_width):
    words = text.split()
    lines, line = [], ""
    for word in words:
        candidate = f"{line} {word}".strip()
        if line and draw.textbbox((0, 0), candidate, font=face)[2] > max_width:
            lines.append(line); line = word
        else:
            line = candidate
    if line: lines.append(line)
    return lines


def class_png():
    source = ROOT / "07_Entregable_6_Diagrama_Clases/Diagrama_Clases.puml"
    text = source.read_text(encoding="utf-8")
    pattern = re.compile(r'^\s*(class|interface)\s+(\w+)(?:\s+<<(.+?)>>)?\s*\{\s*\n(.*?)^\s*\}', re.M | re.S)
    classes = []
    for kind, name, stereotype, body in pattern.findall(text):
        rows = [x.strip() for x in body.splitlines() if x.strip()]
        classes.append({"name": name, "stereo": stereotype or ("Interfaz" if kind == "interface" else "Clase"), "rows": rows, "interface": kind == "interface"})
    domain = [c for c in classes if c["stereo"] not in ("Servicio", "Simulación") and not c["interface"]]
    services = [c for c in classes if c not in domain]
    width, card_w, gap = 3200, 760, 28
    margin = 36
    body = Image.new("RGB", (width, 3600), "#f5f8fc")
    d = ImageDraw.Draw(body)
    title = font(42, True); subtitle = font(23)
    d.text((margin, 30), "SGSAN | Diagrama UML de clases", font=title, fill="#12304a")
    d.text((margin, 88), "Dominio separado de servicios de aplicación e interfaces de integración", font=subtitle, fill="#53697c")
    def section(items, label, y, color, light):
        d.rounded_rectangle((margin, y, width-margin, y+48), radius=10, fill=color)
        d.text((margin+18, y+8), label, font=font(24, True), fill="#ffffff")
        start_y = y+68
        cols = 4
        heights = []
        pos = {}
        for idx, c in enumerate(items):
            row, col = divmod(idx, cols)
            lines = c["rows"]
            h = 76 + max(1, len(lines))*29
            x = margin + col*(card_w+26)
            yy = start_y + row*410
            pos[c["name"]] = (x, yy, card_w, h)
            d.rounded_rectangle((x, yy, x+card_w, yy+h), radius=12, fill=light, outline=color, width=3)
            d.rounded_rectangle((x, yy, x+card_w, yy+50), radius=10, fill=color)
            d.rectangle((x, yy+38, x+card_w, yy+50), fill=color)
            d.text((x+14, yy+9), c["name"], font=font(23, True), fill="#ffffff")
            d.text((x+14, yy+58), f"<<{c['stereo']}>>", font=font(15), fill="#64788c")
            yytext = yy+84
            for entry in lines:
                color_text = "#243b51"
                for ln in wrap(d, entry, font(17), card_w-28):
                    d.text((x+15, yytext), ln, font=font(17), fill=color_text)
                    yytext += 25
            heights.append((row, h))
        total_rows = (len(items)+cols-1)//cols
        return start_y + total_rows*410 + 5, pos
    y, pos_domain = section(domain, "DOMINIO", 140, "#2f6f9f", "#e8f1f8")
    y += 20
    y, pos_services = section(services, "SERVICIOS E INTEGRACIONES", y, "#348354", "#e9f4ec")
    y += 25
    relations = [ln.strip() for ln in text.splitlines() if re.match(r'^\w+\s+"[^\"]+"\s+(?:<--|--|\*--|\.\.>|-->|\.\.|\|>).*', ln.strip())]
    d.rounded_rectangle((margin, y, width-margin, y+48), radius=10, fill="#475569")
    d.text((margin+18, y+8), "RELACIONES Y MULTIPLICIDADES", font=font(24, True), fill="white")
    y += 62
    col_w = (width-2*margin-40)//2
    for idx, rel in enumerate(relations):
        col = idx//((len(relations)+1)//2)
        row = idx%((len(relations)+1)//2)
        x = margin + col*(col_w+40)
        yy = y + row*26
        d.text((x+4, yy), rel, font=font(16), fill="#34485c")
    y += ((len(relations)+1)//2)*28 + 45
    d.text((margin, y), "FK, PK y decisiones de dominio se detallan en el modelo relacional y el diccionario de datos.", font=font(18), fill="#53697c")
    out = body.crop((0, 0, width, min(y+55, body.height)))
    out.save(ROOT / "07_Entregable_6_Diagrama_Clases/Diagrama_Clases.png", dpi=(180,180))


def sequence_png():
    source = ROOT / "08_Entregable_7_Diagrama_Secuencia/Diagrama_Secuencia.puml"
    text = source.read_text(encoding="utf-8")
    aliases = {}
    for m in re.finditer(r'^(?:actor|boundary|control|entity)\s+(?:"([^"]+)"|(\w+))(?:\s+as\s+(\w+))?\s*$', text, re.M):
        label = m.group(1) or m.group(2)
        alias = m.group(3) or m.group(2) or re.sub(r'\W+','',label)
        aliases[alias] = label
    lines = text.splitlines()
    events, blocks, stack = [], [], []
    for raw in lines:
        s = raw.strip()
        if not s or s.startswith('@') or s.startswith('title ') or s.startswith('hide ') or s == 'autonumber' or s.startswith('note '):
            continue
        if s == 'end note': continue
        if s.startswith('note over'): continue
        if s.startswith('alt ') or s.startswith('loop ') or s.startswith('opt '):
            kind, label = s.split(' ',1)
            idx=len(events); events.append((kind,label)); stack.append((idx,kind,label))
            continue
        if s.startswith('else'):
            events.append(('else',s[4:].strip())); continue
        if s == 'end':
            idx=len(events); events.append(('end',''))
            if stack:
                start,kind,label=stack.pop(); blocks.append((start,idx,kind,label))
            continue
        m = re.match(r'^(\w+)\s+(-+>?|<--|<->)\s+(\w+)\s*:\s*(.*)$',s)
        if m:
            a,arrow,b,label=m.groups(); events.append(('msg',(a,arrow,b,label)))
    # Close blocks at end if necessary and keep lifelines in declaration order.
    while stack:
        start,kind,label=stack.pop(); blocks.append((start,len(events)-1,kind,label))
    participants=list(aliases.items())
    n=len(participants); col_w=185; margin=38; width=margin*2+n*col_w
    row_h=53; top=180; bottom=90; height=top+len(events)*row_h+bottom
    img=Image.new('RGB',(width,height),'#ffffff'); d=ImageDraw.Draw(img)
    d.text((margin,25),'SGSAN | Secuencia de solicitud, revisión y expedición',font=font(36,True),fill='#12304a')
    d.text((margin,78),'Interacciones entre actores, servicios y entidades; alternativas en marcos UML',font=font(20),fill='#53697c')
    centers={alias: margin+i*col_w+col_w//2 for i,(alias,label) in enumerate(participants)}
    # Frames behind messages
    for start,end,kind,label in blocks:
        y1=top+start*row_h+7; y2=top+(end+1)*row_h-4
        if y2<=y1: continue
        col={'alt':'#d7a339','loop':'#4a78a8','opt':'#668d70'}.get(kind,'#64748b')
        d.rounded_rectangle((margin-15,y1,width-margin+15,y2),radius=10,outline=col,width=3)
        d.rounded_rectangle((margin-15,y1,width-margin+15,y1+32),radius=8,fill={'alt':'#fff3d7','loop':'#edf4fb','opt':'#edf5ee'}[kind])
        d.text((margin,y1+5),f"{kind.upper()} · {label}",font=font(15,True),fill='#243b51')
    # Lifelines and headers
    for alias,label in participants:
        cx=centers[alias]
        d.rounded_rectangle((cx-col_w//2+4,top-70,cx+col_w//2-4,top-12),radius=9,fill='#e8f1f8',outline='#2f6f9f',width=2)
        txt=wrap(d,label,font(16,True),col_w-20)
        yy=top-63
        for ln in txt[:2]: d.text((cx-d.textbbox((0,0),ln,font=font(16,True))[2]//2,yy),ln,font=font(16,True),fill='#17344d'); yy+=19
        for y in range(top, height-bottom, 16): d.line((cx,y,cx,y+8),fill='#a5b4c2',width=2)
    # Events and labels
    for idx,(kind,data) in enumerate(events):
        cy=top+idx*row_h+25
        if kind=='msg':
            a,arrow,b,label=data
            if a not in centers or b not in centers: continue
            x1,x2=centers[a],centers[b]
            col='#334155'
            if x1==x2:
                d.line((x1,cy,x1+42,cy),fill=col,width=2); d.line((x1+42,cy,x1+42,cy+12),fill=col,width=2); d.line((x1+42,cy+12,x1,cy+12),fill=col,width=2)
                d.polygon([(x1,cy+12),(x1+9,cy+7),(x1+9,cy+17)],fill=col)
                tx=x1+48
            else:
                d.line((x1,cy,x2,cy),fill=col,width=2)
                d.polygon([(x2,cy),(x2-10,cy-6),(x2-10,cy+6)],fill=col)
                tx=(x1+x2)//2
            f=font(14)
            label_lines=wrap(d,label,f,max(140,min(abs(x2-x1)-30,650)))
            for li,line in enumerate(label_lines[:2]):
                bb=d.textbbox((0,0),line,font=f); tw=bb[2]-bb[0]
                lx=tx-tw//2 if x1!=x2 else tx
                d.rectangle((lx-3,cy-19+li*16,lx+tw+3,cy-3+li*16),fill='white')
                d.text((lx,cy-19+li*16),line,font=f,fill='#243b51')
        elif kind=='else':
            d.line((margin,cy,width-margin,cy),fill='#c9952b',width=2)
            d.text((margin+8,cy-18),f"ELSE · {data}",font=font(14,True),fill='#6b4a0c')
    out=ROOT/'08_Entregable_7_Diagrama_Secuencia/Diagrama_Secuencia.png'
    img.save(out,dpi=(180,180))

if __name__ == '__main__':
    class_png()
    sequence_png()
    print('Updated class and sequence PNGs from their UML source files.')
