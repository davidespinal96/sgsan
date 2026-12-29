"""Route and render the SGSAN Draw.io flow and relational model locally."""
from collections import defaultdict
from html import unescape
from heapq import heappop, heappush
from pathlib import Path
import re
import xml.etree.ElementTree as ET

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
FONT_PATH = Path(r"C:\Windows\Fonts\arial.ttf")
BOLD_PATH = Path(r"C:\Windows\Fonts\arialbd.ttf")
STEP = 20
SCALE = 1.35


def font(size, bold=False):
    return ImageFont.truetype(str(BOLD_PATH if bold else FONT_PATH), size)


def plain(value):
    value = re.sub(r"<br\s*/?>", "\n", value or "", flags=re.I)
    value = re.sub(r"</div\s*>", "\n", value, flags=re.I)
    value = re.sub(r"<[^>]*>", "", value)
    return unescape(value).strip()


def style_map(style):
    return dict(part.split("=", 1) for part in (style or "").split(";") if "=" in part)


def center(box):
    x, y, w, h = box
    return x + w / 2, y + h / 2


def ports(source, target, boxes):
    sx, sy, sw, sh = boxes[source]
    tx, ty, tw, th = boxes[target]
    scx, scy = center(boxes[source]); tcx, tcy = center(boxes[target])
    if abs(tcx - scx) >= abs(tcy - scy):
        if tcx >= scx:
            a, b, sa, sb = (sx + sw, scy), (tx, tcy), (sx + sw + STEP, round(scy / STEP) * STEP), (tx - STEP, round(tcy / STEP) * STEP)
        else:
            a, b, sa, sb = (sx, scy), (tx + tw, tcy), (sx - STEP, round(scy / STEP) * STEP), (tx + tw + STEP, round(tcy / STEP) * STEP)
    else:
        if tcy >= scy:
            a, b, sa, sb = (scx, sy + sh), (tcx, ty), (round(scx / STEP) * STEP, sy + sh + STEP), (round(tcx / STEP) * STEP, ty - STEP)
        else:
            a, b, sa, sb = (scx, sy), (tcx, ty + th), (round(scx / STEP) * STEP, sy - STEP), (round(tcx / STEP) * STEP, ty + th + STEP)
    return a, b, sa, sb


def route_edge(source, target, boxes, width, height, occupied):
    sx, sy, sw, sh = boxes[source]; tx, ty, tw, th = boxes[target]
    scx, scy = center(boxes[source]); tcx, tcy = center(boxes[target])
    if abs(scx-tcx) < 3:
        p0, p1 = ((scx,sy+sh),(tcx,ty)) if tcy > scy else ((scx,sy),(tcx,ty+th))
        lo,hi=sorted((p0[1],p1[1]))
        if not any(name not in (source,target) and x-6 < scx < x+w+6 and y < hi and y+h > lo for name,(x,y,w,h) in boxes.items()):
            return [p0,p1]
    if abs(scy-tcy) < 3:
        p0, p1 = ((sx+sw,scy),(tx,tcy)) if tcx > scx else ((sx,scy),(tx+tw,tcy))
        lo,hi=sorted((p0[0],p1[0]))
        if not any(name not in (source,target) and y-6 < scy < y+h+6 and x < hi and x+w > lo for name,(x,y,w,h) in boxes.items()):
            return [p0,p1]
    p0, p1, start, goal = ports(source, target, boxes)
    blocked = []
    for name, (x, y, w, h) in boxes.items():
        if name not in (source, target):
            blocked.append((x - 12, y - 12, x + w + 12, y + h + 12))

    def clear(node):
        x, y = node
        return 0 <= x <= width and 0 <= y <= height and not any(lx < x < rx and ty < y < by for lx, ty, rx, by in blocked)

    # Keep the first and last routing points on the grid and outside their shapes.
    start = (round(start[0] / STEP) * STEP, round(start[1] / STEP) * STEP)
    goal = (round(goal[0] / STEP) * STEP, round(goal[1] / STEP) * STEP)
    bounds = (max(0, min(start[0], goal[0]) - 500), max(0, min(start[1], goal[1]) - 500),
              min(width, max(start[0], goal[0]) + 500), min(height, max(start[1], goal[1]) + 500))
    queue = [(0, start, None)]
    came = {}
    cost = {(start, None): 0}
    final = None
    while queue:
        _, node, direction = heappop(queue)
        state = (node, direction)
        if node == goal:
            final = state; break
        x, y = node
        for nd, (dx, dy) in enumerate(((STEP, 0), (-STEP, 0), (0, STEP), (0, -STEP))):
            nxt = (x + dx, y + dy)
            if not (bounds[0] <= nxt[0] <= bounds[2] and bounds[1] <= nxt[1] <= bounds[3]) or (not clear(nxt) and nxt != goal):
                continue
            line_penalty = 70 if any(abs(nxt[0] - ox) < STEP * .55 and abs(nxt[1] - oy) < STEP * .55 for ox, oy in occupied) else 0
            step_cost = STEP + (11 if direction is not None and nd != direction else 0) + line_penalty
            new_cost = cost[state] + step_cost
            next_state = (nxt, nd)
            if new_cost < cost.get(next_state, 10**12):
                cost[next_state] = new_cost
                came[next_state] = state
                heuristic = abs(goal[0] - nxt[0]) + abs(goal[1] - nxt[1])
                heappush(queue, (new_cost + heuristic, nxt, nd))
    if final is None:
        middle = ((start[0], goal[1]),)
        return [p0, start, *middle, goal, p1]
    nodes = []
    while final in came:
        nodes.append(final[0]); final = came[final]
    nodes.append(start); nodes.reverse()
    # Preserve only bends for concise editable Draw.io waypoints.
    reduced = [nodes[0]]
    for i in range(1, len(nodes) - 1):
        a, b, c = nodes[i - 1], nodes[i], nodes[i + 1]
        if (b[0] - a[0], b[1] - a[1]) != (c[0] - b[0], c[1] - b[1]):
            reduced.append(b)
    reduced.append(nodes[-1])
    return [p0, *reduced, p1]


def reroute_and_render(folder, source_name, image_name, kind):
    source = ROOT / folder / source_name
    tree = ET.parse(source); root = tree.getroot()
    model = root.find(".//mxGraphModel")
    page_w, page_h = float(model.get("pageWidth", "2400")), float(model.get("pageHeight", "2000"))
    root_el=model.find("root")
    if kind == "flow":
        legend_ids={f"flow_legend_{i}_{suffix}" for i in range(4) for suffix in ("shape","label")}
        for c in list(root_el):
            if c.get("id") in ("edge41", "end_unsubmitted", "end_abandon", "edge_unsubmitted", "edge_abandon") or c.get("id") in legend_ids:
                root_el.remove(c)
        def add_flow_node(node_id,text,x,y,w,h):
            c=ET.SubElement(root_el,"mxCell",{"id":node_id,"value":text,"style":"ellipse;whiteSpace=wrap;html=1;fillColor=#EEF2F6;strokeColor=#64748B;fontColor=#1F2937;fontSize=14;align=center;verticalAlign=middle;","vertex":"1","parent":"1"})
            ET.SubElement(c,"mxGeometry",{"x":str(x),"y":str(y),"width":str(w),"height":str(h),"as":"geometry"})
        def add_flow_edge(edge_id,source_id,target_id,label):
            c=ET.SubElement(root_el,"mxCell",{"id":edge_id,"value":label,"style":"edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;endArrow=block;endFill=1;strokeColor=#455A64;strokeWidth=2;fontSize=12;fontColor=#1F2937;labelBackgroundColor=#FFFFFF;","edge":"1","parent":"1","source":source_id,"target":target_id})
            ET.SubElement(c,"mxGeometry",{"relative":"1","as":"geometry"})
        add_flow_node("end_unsubmitted","Fin sin enviar",75,1140,525,76)
        add_flow_node("end_abandon","Fin sin radicar",1455,1900,625,76)
        add_flow_edge("edge_unsubmitted","noConsent","end_unsubmitted","Finalizar sin enviar")
        add_flow_edge("edge_abandon","retry","end_abandon","Abandonar")
        legend=[("Ciudadano","#DCEAFE","#2563EB"),("Funcionario","#DCFCE7","#15934A"),("Sistema","#EEF2F6","#64748B"),("Decisión","#FFF4D6","#D28A22")]
        for i,(label,fill,stroke) in enumerate(legend):
            x=60+i*300
            shape="rhombus;" if label=="Decisión" else "rounded=1;"
            bg=ET.SubElement(root_el,"mxCell",{"id":f"flow_legend_{i}_shape","value":"","style":f"{shape}whiteSpace=wrap;html=1;fillColor={fill};strokeColor={stroke};","vertex":"1","parent":"1"})
            ET.SubElement(bg,"mxGeometry",{"x":str(x),"y":"124","width":"24","height":"20","as":"geometry"})
            txt=ET.SubElement(root_el,"mxCell",{"id":f"flow_legend_{i}_label","value":label,"style":"text;html=1;align=left;verticalAlign=middle;strokeColor=none;fillColor=none;fontColor=#334155;fontSize=14;","vertex":"1","parent":"1"})
            ET.SubElement(txt,"mxGeometry",{"x":str(x+34),"y":"120","width":"180","height":"28","as":"geometry"})
        model.set("pageHeight","3650")
    if kind == "erd":
        for c in list(root_el):
            if c.get("id","").startswith("rel_legend"):
                root_el.remove(c)
        all_cells=model.findall(".//mxCell")
        name_map={c.get("id"):plain(c.get("value")).splitlines()[0] for c in all_cells if c.get("vertex")=="1" and c.get("id") not in ("erd_title","erd_sub")}
        edges_for_legend=[c for c in all_cells if c.get("edge")=="1"]
        palette=["#2f6f9f","#a25a28","#39784d","#79579c","#247f82","#a13b5b","#7b6a25","#4b608c","#915d37","#3c7d99","#75628d"]
        rel_lines=[]
        for index,edge in enumerate(edges_for_legend,1):
            rid=f"R{index:02d}"
            mult=re.search(r"1\s*:\s*[^)]+",edge.get("value", ""))
            edge.set("value",f"{rid} · {mult.group(0) if mult else ''}")
            edge.set("style",re.sub(r"strokeColor=[^;]+",f"strokeColor={palette[(index-1)%len(palette)]}",edge.get("style", "")))
            rel_lines.append(f"{rid}  {name_map.get(edge.get('source'),edge.get('source'))} → {name_map.get(edge.get('target'),edge.get('target'))}")
        for col,group in enumerate((rel_lines[:11],rel_lines[11:])):
            rows=["ÍNDICE DE RELACIONES · ID de línea → tablas"]+group
            c=ET.SubElement(root_el,"mxCell",{"id":f"rel_legend_{col}","value":"<br>".join(rows),"style":"rounded=1;whiteSpace=wrap;html=1;fillColor=#F8FAFC;strokeColor=#94A3B8;fontColor=#26384A;fontSize=13;align=left;verticalAlign=top;spacing=8;","vertex":"1","parent":"1"})
            ET.SubElement(c,"mxGeometry",{"x":str(55+col*1170),"y":"1840","width":"1120","height":"390","as":"geometry"})
        model.set("pageHeight","2280")
    cells = model.findall(".//mxCell")
    vertices, edges, boxes = [], [], {}
    for cell in cells:
        geom = cell.find("mxGeometry")
        if geom is None:
            continue
        if cell.get("vertex") == "1":
            x, y, w, h = (float(geom.get(k, "0")) for k in ("x", "y", "width", "height"))
            item = {"cell": cell, "box": (x, y, w, h), "text": plain(cell.get("value")), "style": style_map(cell.get("style"))}
            vertices.append(item); boxes[cell.get("id")] = item["box"]
        elif cell.get("edge") == "1":
            edges.append(cell)

    occupied = set()
    paths = {}
    for edge in edges:
        pts = route_edge(edge.get("source"), edge.get("target"), boxes, page_w, page_h, occupied)
        paths[edge.get("id")] = pts
        for a, b in zip(pts, pts[1:]):
            length = max(abs(b[0]-a[0]), abs(b[1]-a[1]))
            count = max(1, int(length / STEP))
            for i in range(count + 1):
                occupied.add((round((a[0] + (b[0]-a[0])*i/count) / STEP)*STEP,
                              round((a[1] + (b[1]-a[1])*i/count) / STEP)*STEP))
        geo = edge.find("mxGeometry")
        old = geo.find("Array")
        if old is not None:
            geo.remove(old)
        waypoint = ET.Element("Array", {"as": "points"})
        # Diagram editor anchors terminals to their node borders; use the interior bends only.
        for x, y in pts[1:-1]:
            ET.SubElement(waypoint, "mxPoint", {"x": f"{x:.1f}", "y": f"{y:.1f}"})
        if len(waypoint):
            geo.append(waypoint)
        geo.attrib.pop("x", None); geo.attrib.pop("y", None)
        # Keep relationship/branch labels away from the middle of shared trunks.
        geo.set("relative", "1")
        geo.set("x", "-0.35" if kind == "flow" else "0.05")
        geo.set("y", "-8")

    # Leave all original node text and positions intact; change only their routing.
    tree.write(source, encoding="utf-8", xml_declaration=True)

    width, height = int(page_w * SCALE), int(page_h * SCALE)
    img = Image.new("RGB", (width, height), "#ffffff")
    draw = ImageDraw.Draw(img)
    routed_scaled = {}
    for edge in edges:
        pts = paths[edge.get("id")]
        scaled = [(round(x*SCALE), round(y*SCALE)) for x, y in pts]
        routed_scaled[edge.get("id")] = scaled
        edge_color=style_map(edge.get("style")).get("strokeColor", "#40586a")
        draw.line(scaled, fill=edge_color, width=max(2, round(2*SCALE)), joint="curve")
        if len(scaled) > 1:
            x1, y1 = scaled[-2]; x2, y2 = scaled[-1]
            dx, dy = x2-x1, y2-y1
            mag = max(1, (dx*dx+dy*dy)**.5); ux, uy = dx/mag, dy/mag
            tip=(x2,y2); base=(x2-12*ux,y2-12*uy)
            draw.polygon([tip,(base[0]-7*uy,base[1]+7*ux),(base[0]+7*uy,base[1]-7*ux)],fill=edge_color)

    # Nodes are drawn over routes, so edges terminate cleanly at the borders.
    for item in vertices:
        cell=item["cell"]; x,y,w,h=item["box"]; sx,sy,sw,sh=(round(v*SCALE) for v in (x,y,w,h))
        if cell.get("id") in ("flow_title","erd_title","flow_sub","erd_sub"):
            continue
        style=item["style"]; fill=style.get("fillColor", "#ffffff"); stroke=style.get("strokeColor", "#475569")
        if fill.lower() in ("none", "transparent"): fill="#ffffff"
        if stroke.lower() in ("none", "transparent"): stroke="#ffffff"
        shape=style.get("shape", "")
        if kind == "flow" and ("rhombus" in shape or "rhombus" in cell.get("style", "")):
            points=[(sx+sw//2,sy),(sx+sw,sy+sh//2),(sx+sw//2,sy+sh),(sx,sy+sh//2)]
            draw.polygon(points,fill=fill,outline=stroke); draw.line(points+[points[0]],fill=stroke,width=3)
        elif kind == "flow" and "ellipse" in cell.get("style", ""):
            draw.ellipse((sx,sy,sx+sw,sy+sh),fill=fill,outline=stroke,width=3)
        else:
            draw.rounded_rectangle((sx,sy,sx+sw,sy+sh),radius=7,fill=fill,outline=stroke,width=3)
        lines=[line.strip() for line in item["text"].splitlines() if line.strip()]
        if kind == "erd" and lines:
            header_h=34*SCALE
            draw.rectangle((sx+2,sy+2,sx+sw-2,sy+header_h),fill="#dce7f0")
            draw.line((sx,sy+header_h,sx+sw,sy+header_h),fill="#34495e",width=2)
            draw.text((sx+11,sy+7),lines[0],font=font(round(15*SCALE),True),fill="#12304a")
            yy=sy+round(43*SCALE)
            for line in lines[1:]:
                draw.text((sx+10,yy),line,font=font(round(12*SCALE)),fill="#26384a"); yy+=round(20*SCALE)
        else:
            face=font(round(14*SCALE), style.get("fontStyle") == "1")
            line_h=round(19*SCALE); yy=sy+(sh-len(lines)*line_h)//2
            for line in lines:
                bb=draw.textbbox((0,0),line,font=face); tw=bb[2]-bb[0]
                draw.text((sx+(sw-tw)//2,yy),line,font=face,fill=style.get("fontColor", "#1f2937")); yy+=line_h

    # Put each edge label on a short, local white-backed label rather than over a shared trunk.
    for edge in edges:
        label=plain(edge.get("value"))
        if not label: continue
        path=routed_scaled[edge.get("id")]
        # Select a mid-segment point with enough room from both endpoints.
        lengths=[abs(b[0]-a[0])+abs(b[1]-a[1]) for a,b in zip(path,path[1:])]
        target=sum(lengths)*0.48; acc=0; point=path[len(path)//2]
        for a,b,length in zip(path,path[1:],lengths):
            if acc+length>=target:
                ratio=(target-acc)/max(1,length); point=(round(a[0]+(b[0]-a[0])*ratio),round(a[1]+(b[1]-a[1])*ratio)); break
            acc+=length
        face=font(round(11*SCALE),True); bb=draw.textbbox((0,0),label,font=face); tw=bb[2]-bb[0]; th=bb[3]-bb[1]
        px,py=point
        draw.rounded_rectangle((px-tw//2-5,py-th//2-3,px+tw//2+5,py+th//2+4),radius=3,fill="#ffffff",outline="#d4dde5",width=1)
        draw.text((px-tw//2,py-th//2-1),label,font=face,fill="#26384a")

    # Add diagram title and legend from the source labels.
    title=next((i["text"] for i in vertices if i["cell"].get("id", "").endswith("title")), "SGSAN")
    draw.text((40,20),title,font=font(28,True),fill="#12304a")
    img.save(ROOT/folder/image_name,dpi=(160,160))


if __name__ == "__main__":
    reroute_and_render("03_Entregable_2_Flujograma", "Flujograma_Proceso.drawio", "Flujograma_Proceso.png", "flow")
    reroute_and_render("05_Entregable_4_Modelo_Relacional", "Modelo_Entidad_Relacion.drawio", "Modelo_Entidad_Relacion.png", "erd")
    print("Updated editable routes and PNG previews for flow and relational diagrams.")
