"""Render scenarios from out/scen.json (made by dump.ts) as step-by-step images in out/, to check
that tokens sit where the text says. Needs Pillow and Windows' Arial fonts.
Usage: python scripts/scenarios/draw.py techies riki   (hero or role ids; numbers pick scenario indices; none = all)"""
import json, os, re, sys
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); OUT = os.path.join(HERE, "out")
# 20 px per map unit
base = Image.open(os.path.join(ROOT, "public", "map", "7.42.webp")).convert("RGB").resize((2000, 1891))
_d=ImageDraw.Draw(base); _f=ImageFont.truetype("arialbd.ttf",22)
_m=open(os.path.join(ROOT, "src", "lib", "map.ts"), encoding="utf8").read()
for k,x,y in re.findall(r'(\w+): \[([\d.]+), ([\d.]+)\]',_m):
    if re.search(r'T\d$|Ancient$|Fountain$',k):
        X,Y=float(x)*20,float(y)*20; c=(0,255,255)
        _d.rectangle((X-8,Y-8,X+8,Y+8),fill=c); _d.text((X+10,Y-12),k.replace("rad","R").replace("dire","D"),fill=c,font=_f,stroke_width=2,stroke_fill=(0,0,0))
S=json.load(open(os.path.join(OUT, "scen.json"),encoding="utf8"))
f=ImageFont.truetype("arialbd.ttf",16); fs=ImageFont.truetype("arial.ttf",15)
COL={"ally":(255,217,138),"enemy":(255,70,50),"allyCreeps":(255,217,138),"enemyCreeps":(255,70,50),"ward":(255,255,255),"sentry":(170,170,190),"smoke":(180,80,255)}
TONE={"ally":(255,217,138),"enemy":(255,70,50),"neutral":(245,130,32)}
only=[i for i,s in enumerate(S) if not sys.argv[1:] or str(i) in sys.argv[1:] or s["owner"] in sys.argv[1:]]
for x,y,side,tier in re.findall(r'at: \[([\d.]+), ([\d.]+)\], side: "(\w+)", tier: "(\w+)"',_m):
    X,Y=float(x)*20,float(y)*20; c=(0,255,120)
    _d.polygon([(X,Y-14),(X+13,Y+10),(X-13,Y+10)],outline=c,width=4); _d.text((X+14,Y-4),tier[0].upper(),fill=c,font=_f,stroke_width=2,stroke_fill=(0,0,0))
for n in only:
    sc=S[n]; pts=[]
    for st in sc["steps"]:
        pts+= [t["at"] for t in st["tokens"]]+[a["from"] for a in st["arrows"]]+[a["to"] for a in st["arrows"]]+([st["focus"]] if st["focus"] else [])
    xs=[p[0]*20 for p in pts]; ys=[p[1]*20 for p in pts]
    cx,cy=(min(xs)+max(xs))/2,(min(ys)+max(ys))/2; R=max(max(xs)-min(xs),max(ys)-min(ys))/2+140; R=max(R,300)
    box=(int(cx-R),int(cy-R),int(cx+R),int(cy+R)); scale=520/(2*R)
    panels=[]
    for i,st in enumerate(sc["steps"]):
        im=base.copy(); d=ImageDraw.Draw(im)
        if st["focus"]:
            x,y=st["focus"][0]*20,st["focus"][1]*20; d.ellipse((x-60,y-60,x+60,y+60),outline=(245,130,32),width=4)
        for a in st["arrows"]:
            d.line([(a["from"][0]*20,a["from"][1]*20),(a["to"][0]*20,a["to"][1]*20)],fill=TONE[a["tone"]],width=5)
            x,y=a["to"][0]*20,a["to"][1]*20; d.ellipse((x-9,y-9,x+9,y+9),fill=TONE[a["tone"]])
        for t in st["tokens"]:
            x,y=t["at"][0]*20,t["at"][1]*20; c=COL[t["kind"]]
            if "Creeps" in t["kind"]: d.rectangle((x-14,y-14,x+14,y+14),outline=c,width=4)
            elif t["kind"] in("ward","sentry"): d.ellipse((x-12,y-8,x+12,y+8),fill=c)
            elif t["kind"]=="smoke": d.ellipse((x-50,y-50,x+50,y+50),outline=c,width=4)
            else:
                d.ellipse((x-30,y-30,x+30,y+30),outline=c,width=6)
                d.text((x-8,y-12),(t.get("label") or (t.get("hero") or "?")[:2]),fill=c,font=ImageFont.truetype("arialbd.ttf",26))
        p=im.crop(box).resize((520,520)); dp=ImageDraw.Draw(p)
        dp.rectangle((0,0,520,24),fill=(0,0,0)); dp.text((4,3),f"step {i+1}: {st['title']}"[:60],fill=(255,255,0),font=f)
        panels.append(p)
    W=520*len(panels); sheet=Image.new("RGB",(W,520+60),(0,0,0)); ds=ImageDraw.Draw(sheet)
    ds.text((4,4),f"#{n} {sc['owner']} / {sc['title']}",fill=(0,255,255),font=f)
    ds.text((4,26),sc["situation"][:200],fill=(220,220,220),font=fs)
    for i,p in enumerate(panels): sheet.paste(p,(i*520,60))
    sheet.save(os.path.join(OUT, f"{sc['owner']}-{sc['id']}.jpg"),quality=80)
print(len(only), "images in", OUT)
