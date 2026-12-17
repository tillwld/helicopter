# Baut die Playgama-Fassung aus der Offline-Datei (Heli-Einsatz-3D.html).
# Aufruf: python3 mkpg.py <Heli-Einsatz-3D.html> <Ausgabeordner> [<zip-Datei>]
# Aufgenommene Sounds (mp3) aus dem Ordner sounds/ neben diesem Skript werden mit eingepackt.
import sys,re,os,shutil,zipfile
src,outdir=sys.argv[1],sys.argv[2]
h=open(src,encoding='utf-8').read()
here=os.path.dirname(os.path.abspath(__file__))
ad=open(os.path.join(here,'adapter.js'),encoding='utf-8').read()
assert 'localStorage' not in ad
# 1) Bridge-SDK als erstes Skript im <head>, Seite bis zur Initialisierung unsichtbar
a='<meta charset="utf-8">'
assert h.count(a)==1 and h.find('<script')>h.find('</head>')
h=h.replace(a,a+'\n<script src="https://bridge.playgama.com/v2/stable/playgama-bridge.js"></script>'
              '\n<style id="pgPre">html,body{background:#0d2235}body{visibility:hidden}</style>',1)
# 2) Engine (three.js) und Spiel zurückhalten, der Adapter startet sie nach bridge.initialize()
blocks=[m for m in re.finditer(r'<script>(.*?)</script>',h,re.S)]
assert len(blocks)==2,len(blocks)
three,game=blocks[0].group(1),blocks[1].group(1)
assert 'THREE' in three[:4000] and 'window.__G=' in game
n=game.count('localStorage');assert n>=20,n
game=game.replace('localStorage','__pgStore')
out=(h[:blocks[0].start()]+'<script type="text/plain" id="heliThree">'+three+'</script>'
     +h[blocks[0].end():blocks[1].start()]+'<script type="text/plain" id="heliGame">'+game+'</script>\n<script>\n'+ad+'\n</script>'
     +h[blocks[1].end():])
assert 'localStorage' not in out
# 3) Sichtbarer Seiteninhalt als <template>: vor bridge.initialize() wird nichts vom Spiel angezeigt
bi=out.find('<body>');si=out.find('<script type="text/plain" id="heliThree">')
assert bi>0 and si>bi and out.count('<body>')==1
inner=out[bi+6:si]
assert '<script' not in inner and '<template' not in inner
out=out[:bi+6]+'\n<template id="pgBody">'+inner+'</template>\n'+out[si:]
# 4) Aufgenommene Sounds (sounds/*.mp3) – nur die vorhandenen werden geladen
sd=os.environ.get('SNDDIR') or os.path.join(here,'sounds');names=sorted(f[:-4] for f in os.listdir(sd) if f.endswith('.mp3')) if os.path.isdir(sd) else []
out=out.replace('window.__SNDPACK=true;','window.__SNDPACK='+repr(names).replace("'",'"')+';',1)
import json
lj=os.path.join(sd,'loops.json');loops=json.load(open(lj)) if names and os.path.exists(lj) else {}
out=out.replace('window.__SNDLOOP={};','window.__SNDLOOP='+json.dumps(loops,separators=(',',':'))+';',1)
os.makedirs(outdir,exist_ok=True)
open(os.path.join(outdir,'index.html'),'w',encoding='utf-8').write(out)
shutil.copy(os.path.join(here,'playgama-bridge-config.json'),outdir)
od=os.path.join(outdir,'sounds')
if os.path.isdir(od):shutil.rmtree(od)
if names:
    os.makedirs(od)
    for n in names:shutil.copy(os.path.join(sd,n+'.mp3'),od)
print('sounds:',names)
if len(sys.argv)>3:
    zp=sys.argv[3]
    with zipfile.ZipFile(zp,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for root,_,files in os.walk(outdir):
            for f in sorted(files):
                full=os.path.join(root,f);z.write(full,os.path.relpath(full,outdir))
    print('zip',zp,os.path.getsize(zp))
print('ok',len(out))
