/* El sentido se conserva en la URL para poder compartir cada recorrido. */
window.CALL_DIRECTION=new URLSearchParams(location.search).get('direction')==='incoming'?'incoming':'outgoing';
(()=>{
  const incoming=window.CALL_DIRECTION==='incoming';
  const q=s=>document.querySelector(s);
  document.body.dataset.direction=window.CALL_DIRECTION;
  document.querySelectorAll('[data-direction-link]').forEach(a=>{
    const selected=a.dataset.directionLink===window.CALL_DIRECTION;
    if(selected)a.setAttribute('aria-current','page');
    a.href=`?direction=${a.dataset.directionLink}${location.hash||'#inicio'}`;
  });
  addEventListener('hashchange',()=>document.querySelectorAll('[data-direction-link]').forEach(a=>a.href=`?direction=${a.dataset.directionLink}${location.hash||'#inicio'}`));
  document.querySelectorAll('[data-column]').forEach(el=>el.classList.toggle('selected-direction',el.dataset.column===window.CALL_DIRECTION));
  document.title=`${incoming?'PSTN a IMS':'IMS a PSTN'} · Aula de redes`;
  q('#direction-eyebrow').textContent=incoming?'PSTN → IMS · ORIGEN PSTN':'IMS → PSTN · ORIGEN IMS';
  q('#recorrido h2').textContent=incoming?'De PSTN a IMS, paso a paso.':'De IMS a PSTN, paso a paso.';
  q('#flujograma h2').textContent=incoming?'El diagrama PSTN a IMS.':'El diagrama IMS a PSTN.';
  if(!incoming)return;
  q('.hero-lead').textContent='¿Qué ocurre cuando un teléfono de la red tradicional llama a un terminal IMS?';
  q('.hero-description').textContent='Parte del mensaje IAM, localiza al usuario IMS y sigue cómo la pasarela conecta el circuito telefónico con los paquetes de voz.';
  q('.source-link').href='poster-pstn-ims.pdf';
  q('footer > a:last-child').href='poster-pstn-ims.pdf';
  q('.distinctions article:last-child p').textContent='SDP comunica direcciones, puertos y códecs en mensajes SIP. RTP transporta el audio entre IM-MGW y el UE. En este sentido, el tono previo lo genera la pasarela hacia PSTN por TDM.';
  q('.sequence-notes').innerHTML=`<summary>Cómo leer el diagrama y relacionarlo con el PDF</summary><p>Se conserva la disposición del póster: IM-MGW, MGCF, I-CSCF, S-CSCF, P-CSCF y UE llamado. La columna PSTN añadida a la izquierda hace explícito el extremo que queda fuera del original. H.248 aparece en rojo; SIP e ISUP, en azul; los medios, en verde; las acciones locales, en bloques azules. El tiempo avanza hacia abajo, sin una escala real de duración.</p><p>Las respuestas H.248 se separan de sus peticiones. El I-CSCF localiza el S-CSCF mediante el HSS; no transporta voz. Los mensajes SIP con varios saltos se agrupan en una fila. Puedes comparar los dos cierres del documento: PSTN retira TDM1 antes de RTP1; el cierre IMS sigue el orden contrario.</p><p><strong>Erratas del original:</strong> dos respuestas de la página 1 están rotuladas ADD.req; aquí se muestran como ADD.resp. La primera reserva tiene una nota contradictoria sobre el extremo IMS: se siguen los identificadores dibujados, C1/TDM1 y después RTP1. También se corrigen las referencias al llamante en acciones del UE llamado. C1 pertenece a la pasarela; el contexto PDP pertenece al acceso del UE IMS.</p><p><a href="poster-pstn-ims.pdf" target="_blank" rel="noopener">Consultar el póster PSTN a IMS de EventHelix (2013)</a>.</p>`;
  q('#direction-sources').innerHTML=`<p>Adaptación didáctica en español de <a href="poster-pstn-ims.pdf" target="_blank" rel="noopener">PSTN Subscriber to IMS Subscriber Call, EventHelix / EventStudio (10 de enero de 2013, 4 páginas)</a>. Representa una llamada originada en PSTN con ISUP, señalización SIP hacia IMS y control Megaco/H.248 de la pasarela. Incluye cierres iniciados por PSTN y por el usuario IMS llamado.</p><p>Se respeta el orden de los intercambios dibujados y se corrigen erratas de etiquetas y participantes: las respuestas ADD, el remitente del primer 100 Trying, el UE que negocia códecs y la finalidad de BYE. La primera reserva mezcla una nota de conexión IMS con una respuesta TDM1; se siguen los identificadores del diagrama y se señala la discrepancia.</p><p>El contexto PDP representa el acceso del UE IMS en este escenario histórico. No se atribuye un contexto PDP al llamante de circuitos. Las dos terminaciones H.248 se asocian en C1. El tono se genera en IM-MGW hacia PSTN y la conversación une el UE con la pasarela mediante RTP.</p>`;
})();
