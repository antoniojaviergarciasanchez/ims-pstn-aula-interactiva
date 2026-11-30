from pathlib import Path
from html import escape
import re

root=Path(__file__).resolve().parent.parent
out=root/'dist'
colors={'sip':('#eaf3fa','#3476b3'),'h248':('#f2ecfa','#765bb0'),'isup':('#fff1e6','#b66b36'),'media':('#e2f6ec','#16796d'),'neutral':('#f5f8f8','#597780')}
def text(x,y,s,size=18,weight=600,color='#16343d'):
 return f'<text x="{x}" y="{y}" text-anchor="middle" font-size="{size}" font-weight="{weight}" fill="{color}">{escape(s)}</text>'
def lines(x,y,items,size=16,color='#526c76'):
 return ''.join(text(x,y+i*24,s,size,400,color) for i,s in enumerate(items))
def box(x,y,title,body,kind='sip',step=None,w=246,h=108,release=None):
 bg,stroke=colors[kind]
 label=title+'. '+'. '.join(body)
 body_svg=f'<rect x="{x-w/2}" y="{y-h/2}" width="{w}" height="{h}" rx="12" fill="{bg}" stroke="{stroke}" stroke-width="1.6"/>'+text(x,y-h/2+31,title)+lines(x,y-h/2+58,body)
 if step is None:return f'<g>{body_svg}</g>'
 attrs=f' data-flow-step="{step}"'+(f' data-release="{release}"' if release else '')
 return f'<a class="flow-node" href="#recorrido"{attrs} aria-label="{escape(label,quote=True)}. Ver explicación">{body_svg}</a>'
def pill(x,y,label,w=150):
 return f'<g><rect x="{x-w/2}" y="{y-23}" width="{w}" height="46" rx="23" fill="#16343d"/>'+text(x,y+6,label,17,600,'#fff')+'</g>'
def arrow(d,label=None,lx=0,ly=0):
 return f'<path d="{d}" class="flow-connector" fill="none" stroke="#75928e" stroke-width="2" marker-end="url(#flow-arrow)"/>'+(text(lx,ly,label,16,600,'#496a63') if label else '')
def diamond(x,y,label,subtitle=None,w=254,h=118):
 return f'<g><path d="M{x} {y-h/2} L{x+w/2} {y} L{x} {y+h/2} L{x-w/2} {y} Z" fill="#fff9e9" stroke="#bf9745" stroke-width="1.7"/>'+text(x,y+(0 if subtitle else 6),label,18)+(text(x,y+24,subtitle,16,400) if subtitle else '')+'</g>'
def svg(name,desc,content,height):
 return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 {height}" width="1200" height="{height}" class="process-diagram" role="group" aria-label="{escape(name,quote=True)}">
<title>{escape(name)}</title><desc>{escape(desc)}</desc>
<defs><marker id="flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="#75928e" stroke-width="1.5"/></marker></defs>
<rect width="1200" height="{height}" fill="#fff"/>
<g font-family="Arial, Helvetica, sans-serif">{content}</g></svg>'''

# Left-to-right on the first row, right-to-left on the second, then down.
a=''
a+=arrow('M160 78 V111')+arrow('M283 165 H327')+arrow('M573 165 H617')+arrow('M863 165 H907')
a+=arrow('M1030 219 V307')+arrow('M907 361 H867')
a+=arrow('M613 361 H573','No',592,343)
a+=arrow('M740 420 V469','Sí',760,450)
a+=arrow('M617 516 H450 V415')
a+=arrow('M327 361 H283')+arrow('M160 415 V572')+arrow('M283 626 H327')
a+=pill(160,55,'Inicio')
a+=box(160,165,'Iniciar y encaminar',['INVITE + SDP','UE · núcleo IMS · MGCF'],'sip',1)
a+=box(450,165,'Reservar el lado IP',['ADD → C1 / RTP1','Respuesta: 183 + SDP'],'h248',2)
a+=box(740,165,'Conectar con PSTN',['ADD TDM1 en C1','Enviar IAM hacia PSTN'],'h248',4)
a+=box(1030,165,'Concretar los medios',['PRACK · MODIFY códec','200 OK (PRACK)'],'sip',6)
a+=box(1030,361,'Preparar el acceso',['Activación PDP · UPDATE','200 OK (UPDATE)'],'sip',7)
a+=diamond(740,361,'¿Procede COT?')
a+=box(740,516,'Enviar COT',['Resultado de continuidad'],'isup',7,h=94)
a+=box(450,361,'Avisar al destinatario',['ACM · 180 Ringing','Tono temprano · PRACK'],'isup',8)
a+=box(160,361,'El destinatario responde',['ANM · MODIFY RTP1','MODIFY TDM1'],'h248',10)
a+=box(160,626,'Aceptar la sesión SIP',['200 OK (INVITE)','ACK del terminal'],'sip',11)
a+=box(450,626,'Conversación',['RTP ⇄ IM-MGW ⇄ TDM','Audio en ambos sentidos'],'media',12)
a+=text(875,625,'La llamada ya está establecida.',21)
a+=lines(875,658,['Consulta «Finalizar» para seguir el cierre.'],17)
a+=lines(285,746,['Sigue las flechas. Cada caja abre su explicación en el recorrido.'],15)
setup=svg('Flujograma de establecimiento de IMS a PSTN','Inicio, INVITE, reserva RTP y TDM, PRACK, preparación del acceso, decisión de enviar COT, aviso, respuesta, aceptación SIP y conversación. COT se omite cuando no procede.',a,780)

b=arrow('M600 78 V111')
b+=arrow('M600 229 V258 H150 V314')+arrow('M600 258 H450 V314')+arrow('M600 258 H750 V314')+arrow('M600 258 H1050 V314')
b+='<path d="M150 478 V530 H1050 V478 M450 478 V530 M750 478 V530" fill="none" stroke="#75928e" stroke-width="2"/>'+arrow('M600 530 V574')
b+=arrow('M600 682 V742')
b+=pill(600,55,'En conversación',210)+diamond(600,170,'¿Quién inicia','el cierre?',w=280,h=118)
b+=box(150,396,'Usuario IMS',['UE → MGCF: BYE','MGCF → UE: 200 OK','MGCF → PSTN: REL'],'sip',13,w=270,h=164,release='ims')
b+=box(450,396,'Usuario PSTN',['PSTN → MGCF: REL','MGCF → UE: BYE'],'isup',13,w=270,h=164,release='pstn')
b+=box(750,396,'Red IMS',['S-CSCF: BYE a ambos lados','UE y MGCF: 200 OK','MGCF → PSTN: REL'],'sip',13,w=270,h=164,release='network')
b+=box(1050,396,'MGCF',['MGCF → UE: BYE','MGCF → PSTN: REL'],'sip',13,w=270,h=164,release='mgcf')
b+=box(600,628,'Liberar las dos terminaciones',['H.248 SUBTRACT RTP1 y TDM1','C1 queda vacío; recursos disponibles'],'h248',14,w=420,h=108)
b+=pill(600,765,'Llamada cerrada',230)
b+=text(600,822,'RLC: MGCF → PSTN si inició PSTN; PSTN → MGCF en las otras ramas.',17,400)
b+=text(600,851,'Cada BYE recibe su 200 OK según la rama; no todos los acuses llegan al final.',16,400,'#526c76')
release=svg('Flujograma de las cuatro variantes de liberación','La llamada puede finalizar por el usuario IMS, el usuario PSTN, la red IMS o el MGCF. Las alternativas convergen en liberar RTP1 y TDM1 con H.248 y confirmar el cierre SIP y PSTN.',b,890)

# Distinct marker identifiers are necessary when both diagrams share one HTML document.
setup=setup.replace('flow-arrow','flow-setup-arrow')
release=release.replace('flow-arrow','flow-release-arrow')
for filename,body in [('flujograma-establecimiento.svg',setup),('flujograma-liberacion.svg',release)]:
 static=re.sub(r'<a class="flow-node"[^>]*>', '<g>', body).replace('</a>','</g>').replace('role="group"','role="img"')
 static=static.replace('Sigue las flechas. Cada caja abre su explicación en el recorrido.','Adaptación didáctica del póster IMS a PSTN · EventHelix, 2013.').replace('Consulta «Finalizar» para seguir el cierre.','Continúa con el flujograma de liberación.')
 (out/filename).write_text(static)
section='''<section class="flow-section" id="flujograma"><div class="wrap">
<div class="section-heading"><div><span class="eyebrow">EL PROCESO DE UN VISTAZO</span><h2>El flujograma de la llamada.</h2></div><p>Sigue las flechas y pulsa una etapa<br class="desktop-only"> para abrir su explicación.</p></div>
<div class="flow-shell"><div class="flow-toolbar"><div class="flow-tabs" role="tablist" aria-label="Vistas del flujograma"><button id="tab-setup" role="tab" aria-selected="true" aria-controls="flow-setup" tabindex="0" data-flow-view="setup">Establecer y conversar</button><button id="tab-release" role="tab" aria-selected="false" aria-controls="flow-release" tabindex="-1" data-flow-view="release">Finalizar</button></div><a id="flow-download" href="flujograma-establecimiento.svg" download>Descargar SVG</a></div>
<div id="flow-setup" role="tabpanel" aria-labelledby="tab-setup"><p class="flow-context">Recorrido de una llamada completada. El rombo pregunta si corresponde enviar COT; no representa una prueba con una rama de fallo.</p><div class="flow-scroll" tabindex="0" aria-label="Flujograma de establecimiento; desplazable horizontalmente">'''+setup+'''</div><div class="flow-caption"><span>Rectángulo: acción</span><span>Rombo: decisión</span><span>Cápsula: inicio o fin</span></div><details class="flow-text"><summary>Leer el flujograma en texto</summary><ol><li>El UE envía INVITE y el núcleo IMS lo encamina al MGCF.</li><li>Se reserva C1/RTP1 y se anuncia el extremo de medios con 183.</li><li>Se añade TDM1 a C1 y se envía IAM a PSTN.</li><li>PRACK y MODIFY concretan los medios; UPDATE comunica la preparación del acceso.</li><li>Si procede, se envía COT. Si no, se continúa sin ese mensaje.</li><li>ACM y 180 anuncian el aviso al destinatario; en este ejemplo hay tono temprano y PRACK.</li><li>Al responder el destinatario, ANM provoca los MODIFY de la pasarela.</li><li>200 OK (INVITE) y ACK confirman la aceptación; comienza la conversación.</li></ol></details></div>
<div id="flow-release" role="tabpanel" aria-labelledby="tab-release" hidden><p class="flow-context">Las cuatro ramas son alternativas: elige un iniciador. Todas devuelven los recursos de la pasarela y cierran los tramos SIP y PSTN.</p><div class="flow-scroll" tabindex="0" aria-label="Flujograma de liberación; desplazable horizontalmente">'''+release+'''</div><details class="flow-text"><summary>Leer las alternativas en texto</summary><ul><li><strong>Usuario IMS:</strong> BYE desde el UE, 200 OK desde el MGCF y REL hacia PSTN.</li><li><strong>Usuario PSTN:</strong> REL hacia el MGCF y BYE hacia el UE.</li><li><strong>Red IMS:</strong> el S-CSCF envía BYE hacia UE y MGCF; recibe sus respuestas y el MGCF envía REL a PSTN.</li><li><strong>MGCF:</strong> inicia BYE hacia el UE y REL hacia PSTN.</li></ul><p>Las ramas convergen en SUBTRACT RTP1 y TDM1. RLC confirma la liberación PSTN en el sentido correspondiente; los 200 OK de BYE se producen según cada variante.</p></details></div>
<div class="flow-footnote">Vista simplificada del póster: agrupa intercambios. La preparación del acceso puede solaparse con la negociación de medios.</div></div>
</div></section>'''
page=(out/'index.html').read_text()
start='<!-- FLOWCHART START -->';end='<!-- FLOWCHART END -->'
if start in page: page=page[:page.index(start)]+start+'\n'+section+'\n'+end+page[page.index(end)+len(end):]
else: page=page.replace('<section class="gateway-section"',start+'\n'+section+'\n'+end+'\n<section class="gateway-section"',1)
(out/'index.html').write_text(page)
