/* Adaptación didáctica del póster IMS–PSTN. Sin dependencias de ejecución. */
'use strict';
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const phases = ['Enrutar', 'Preparar', 'Sonar', 'Conversar', 'Finalizar'];
const steps = [
  { phase:0, title:'El terminal pide llamar', protocol:'SIP', kind:'sip', message:'INVITE + SDP', route:'UE → P-CSCF', description:'El usuario marca un número de teléfono. Su terminal envía una petición INVITE al primer servidor de IMS, el P-CSCF.', takeaway:'La llamada empieza con una petición; todavía no hay una conversación de voz.', detail:'El SDP de la petición describe los códecs disponibles, la dirección IP y el puerto RTP del terminal. El póster parte de un terminal ya registrado y una asociación de seguridad IPsec establecida.', page:1, map:'invite', state:0 },
  { phase:0, title:'IMS encuentra la salida', protocol:'SIP', kind:'sip', message:'INVITE · 100 Trying', route:'P-CSCF → S-CSCF → BGCF → MGCF', description:'El S-CSCF encamina la llamada hacia PSTN. El BGCF selecciona la salida y entrega la petición al MGCF que coordinará la conexión.', takeaway:'BGCF elige la salida. MGCF se ocupa de interconectar los dos mundos.', detail:'En este escenario se elige un MGCF de la misma red. La decisión combina el análisis del número y la política de encaminamiento; un fallo de DNS no implica por sí solo que todo destino pertenezca a PSTN. 100 Trying indica que la petición se está procesando.', page:1, map:'route', state:0 },
  { phase:1, title:'Se reserva el extremo IP', protocol:'H.248', kind:'h248', message:'ADD → C1 / RTP1', route:'MGCF ⇄ IM-MGW', description:'El MGCF pide a la pasarela un recurso para la voz en paquetes. El IM-MGW crea el contexto C1 y reserva la terminación RTP1.', takeaway:'C1 es el contexto de esta llamada dentro de la pasarela. RTP1 es su extremo IP.', detail:'La petición aporta las capacidades del terminal y sus parámetros remotos. La respuesta ADD incluye C1, RTP1, los códecs comunes y la IP y el puerto locales del IM-MGW. En el póster el extremo IMS se prepara inicialmente en un solo sentido.', page:1, map:'h248', state:1 },
  { phase:1, title:'La pasarela anuncia sus medios', protocol:'SIP', kind:'sip', message:'183 Session Progress + SDP', route:'MGCF → UE, por la ruta de señalización SIP', description:'El MGCF devuelve al terminal la información de medios del IM-MGW: dirección, puerto y códecs compatibles.', takeaway:'183 comunica progreso. No significa que el destinatario haya contestado.', detail:'Los parámetros del audio se negocian mediante SDP, transportado en SIP. En el mapa se agrupan los saltos intermedios de la señalización para destacar el intercambio entre el terminal y el MGCF.', page:1, map:'sipback', state:1 },
  { phase:1, title:'Se añade el extremo de circuitos', protocol:'H.248', kind:'h248', message:'ADD → C1 / TDM1', route:'MGCF ⇄ IM-MGW', description:'El MGCF solicita un circuito hacia PSTN. La pasarela incorpora TDM1 al mismo contexto C1 en el que ya está RTP1.', takeaway:'El mismo contexto relaciona los dos extremos de la llamada.', detail:'La respuesta ADD confirma la terminación TDM1. El póster configura este extremo como bidireccional. Eso no significa que la conversación completa esté habilitada: el lado RTP todavía debe ajustarse y la llamada debe ser aceptada.', page:1, map:'h248', state:2 },
  { phase:1, title:'La petición llega a PSTN', protocol:'ISUP', kind:'isup', message:'IAM · Initial Address Message', route:'MGCF → red PSTN', description:'El MGCF envía a la red telefónica el número del destinatario y la referencia del circuito seleccionado.', takeaway:'En el lado IMS se habla SIP; en el lado telefónico de este ejemplo se habla ISUP.', detail:'IAM es el mensaje inicial de dirección de ISUP. El MGCF coordina la señalización SIP/ISUP y emplea la información del circuito reservado en la pasarela.', page:1, map:'isupout', state:2 },
  { phase:1, title:'Se concreta el códec', protocol:'SIP + H.248', kind:'h248', message:'PRACK · MODIFY · 200 OK (PRACK)', route:'UE → MGCF ⇄ IM-MGW', description:'El terminal confirma la respuesta provisional fiable. En este flujo también se concreta el códec y el MGCF ajusta RTP1 con H.248.', takeaway:'PRACK confirma una respuesta provisional fiable; MODIFY actualiza la pasarela.', detail:'PRACK puede llevar una oferta SDP y su respuesta 200 OK, la respuesta SDP. El póster lo usa para concretar el códec y muestra la activación de recursos del acceso en paralelo. No hay que confundir 200 OK (PRACK) con la aceptación del INVITE.', page:2, map:'codec', state:2 },
  { phase:1, title:'Los recursos quedan preparados', protocol:'SIP + ISUP', kind:'sip', message:'UPDATE · 200 OK (UPDATE) · COT*', route:'UE ⇄ MGCF; MGCF → PSTN si procede', description:'El terminal informa de que su acceso está preparado. Si el circuito lo requiere, se comunica también el resultado de continuidad hacia PSTN.', takeaway:'Preparar recursos permite transportar audio; no equivale a que alguien haya descolgado.', detail:'El documento muestra la finalización de la activación del contexto PDP y una actualización SIP. El contexto PDP pertenece al acceso de paquetes y es distinto de C1. *COT depende del procedimiento de continuidad del circuito: no es obligatorio en todas las llamadas.', page:2, map:'resources', state:2 },
  { phase:2, title:'El teléfono está sonando', protocol:'ISUP + SIP', kind:'isup', message:'ACM → 180 Ringing', route:'PSTN → MGCF → UE', description:'La red PSTN informa de que el abonado está siendo avisado. El MGCF transmite ese estado al terminal IMS mediante 180 Ringing.', takeaway:'Sonar y contestar son dos momentos distintos.', detail:'En el caso ilustrado, ACM (Address Complete Message) incluye la indicación de abonado libre y aviso de llamada. La correspondencia concreta entre mensajes depende del estado y la información recibida.', page:2, map:'ringing', state:2 },
  { phase:2, title:'El llamante escucha el tono', protocol:'MEDIOS', kind:'media', message:'Tono PSTN → audio RTP', route:'PSTN → IM-MGW → UE', description:'En este ejemplo, el tono llega desde PSTN. La pasarela lo adapta a RTP y el terminal lo reproduce mientras espera la respuesta.', takeaway:'Puede existir audio antes de que comience la conversación: son medios tempranos.', detail:'El póster también incluye PRACK y 200 OK (PRACK) para confirmar el 180 fiable. Aquí se representa el tono recibido por la red; en otros escenarios el terminal puede generar el tono localmente.', page:2, map:'early', state:2 },
  { phase:3, title:'El destinatario descuelga', protocol:'ISUP + H.248', kind:'h248', message:'ANM · MODIFY RTP1 · MODIFY TDM1', route:'PSTN → MGCF ⇄ IM-MGW', description:'PSTN envía ANM para indicar la respuesta. El MGCF habilita el paso de audio en ambos sentidos y activa el tratamiento de voz del lado TDM.', takeaway:'La pasarela queda preparada para que ambas personas puedan hablar.', detail:'ANM significa Answer Message. El póster muestra dos intercambios MODIFY: uno para hacer bidireccional la conexión IMS y otro para activar el procesamiento de voz en la terminación TDM.', page:2, map:'answer', state:3 },
  { phase:3, title:'IMS confirma la aceptación', protocol:'SIP', kind:'sip', message:'200 OK (INVITE) · ACK', route:'MGCF → UE; UE → MGCF', description:'El MGCF envía la respuesta final de aceptación del INVITE. El terminal la confirma con ACK.', takeaway:'Este 200 OK corresponde al INVITE: ahora sí se ha aceptado la llamada.', detail:'ACK confirma la respuesta final exitosa del INVITE. PRACK, en cambio, confirma una respuesta provisional fiable. Se omiten los saltos SIP intermedios en este mapa de resumen.', page:2, map:'accepted', state:3 },
  { phase:3, title:'La conversación está en marcha', protocol:'MEDIOS', kind:'media', message:'RTP ⇄ IM-MGW ⇄ TDM', route:'UE ⇄ IM-MGW ⇄ PSTN', description:'La voz circula en ambos sentidos. Hacia IMS viaja en paquetes RTP; hacia PSTN utiliza el circuito de voz reservado.', takeaway:'La voz pasa por IM-MGW. No atraviesa P-CSCF, S-CSCF, BGCF ni MGCF.', detail:'El MGCF sigue controlando la llamada, pero no transporta su audio. El IM-MGW adapta los medios entre el transporte IP y el transporte por circuitos, con procesamiento de voz según la configuración.', page:2, map:'voice', state:3 },
  { phase:4, title:'Alguien termina la llamada', protocol:'SIP + ISUP', kind:'sip', message:'BYE · REL', route:'Según el iniciador seleccionado', description:'', takeaway:'Finalizar requiere coordinar el cierre SIP y la liberación de la llamada en PSTN.', detail:'El selector situado bajo el recorrido permite comparar los cuatro iniciadores que aparecen en el PDF. La secuencia mostrada agrupa las acciones por etapas; no impone una temporización universal.', page:'2–6', map:'release', state:2 },
  { phase:4, title:'Se devuelven los recursos', protocol:'H.248', kind:'h248', message:'SUBTRACT RTP1 · SUBTRACT TDM1', route:'MGCF ⇄ IM-MGW', description:'El MGCF retira las dos terminaciones del contexto C1. La pasarela libera los recursos de audio asociados a la llamada.', takeaway:'Colgar también significa dejar los recursos disponibles para otra llamada.', detail:'El póster abrevia SUBTRACT como SUB.req y SUB.resp. La terminación RTP es efímera; la terminación física TDM se desasocia de C1 y vuelve al contexto nulo. Liberar el circuito no destruye el puerto físico.', page:'3–6', map:'h248', state:0 },
  { phase:4, title:'La llamada queda cerrada', protocol:'SIP + ISUP', kind:'isup', message:'RLC · cierre SIP confirmado', route:'Según el iniciador seleccionado', description:'', takeaway:'Se han cerrado la sesión SIP, la llamada PSTN y los recursos de la pasarela.', detail:'RLC significa Release Complete. Su dirección depende de quién haya enviado REL. La respuesta 200 OK confirma el BYE correspondiente; en el cierre iniciado por el llamante IMS ya apareció al principio de la liberación.', page:'3–6', map:'closed', state:0 }
];
const colors={sip:'#3476b3',isup:'#ba612e',h248:'#765bb0',media:'#16816d'};
let current=0, releaseMode='ims', timer=null, quizIndex=0, responses=[];
const escapeHTML=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function resolvedStep(index){
  const step={...steps[index]}; const release=window.LEARNING.release[releaseMode];
  if(index===13){step.description=release.start;step.title=release.title;step.message=releaseMode==='pstn'?'REL · BYE':releaseMode==='network'?'BYE a ambos lados · REL':'BYE · REL';step.route={ims:'UE → MGCF → PSTN',pstn:'PSTN → MGCF → UE',network:'S-CSCF → UE y MGCF; MGCF → PSTN',mgcf:'MGCF → UE y PSTN'}[releaseMode];}
  if(index===15){step.description=release.finish;step.route=releaseMode==='pstn'?'MGCF → PSTN: RLC; UE → MGCF: 200 OK':'PSTN → MGCF: RLC; respuestas SIP según el iniciador';}
  if(index>=13)step.page={ims:index===13?'2–3':3,pstn:4,network:5,mgcf:6}[releaseMode];
  return step;
}
const actorList=[{id:'ue',x:70,y:107,label:'UE',sub:'Terminal IMS'},{id:'p',x:210,y:107,label:'P-CSCF',sub:'Primer contacto'},{id:'s',x:350,y:107,label:'S-CSCF',sub:'Sesión'},{id:'bg',x:490,y:107,label:'BGCF',sub:'Salida a PSTN'},{id:'mgcf',x:630,y:107,label:'MGCF',sub:'Control'},{id:'pstn',x:785,y:107,label:'PSTN',sub:'Red telefónica'},{id:'mgw',x:630,y:274,label:'IM-MGW',sub:'Pasarela de voz'}];
function drawMap(step){
  let active=[], routes=[];
  const edge=(d,kind,both=false)=>routes.push({d,kind,both});
  const sip=(direction='back',both=false)=>{active.push('ue','mgcf');edge(direction==='out'?'M70 72 V39 H630 V72':'M630 72 V39 H70 V72','sip',both)};
  const h248=()=>{active.push('mgcf','mgw');edge('M630 143 V238','h248',true)};
  const isup=(direction='out',both=false)=>{active.push('mgcf','pstn');edge(direction==='out'?'M687 107 H727':'M728 107 H687','isup',both)};
  const voice=(both=false)=>{active.push('ue','mgw','pstn');edge('M785 144 V274 H704','media',both);edge('M556 274 H70 V144','media',both)};
  switch(step.map){
    case 'invite':active=['ue','p'];edge('M127 107 H152','sip');break;
    case 'route':active=['p','s','bg','mgcf'];edge('M267 107 H292','sip');edge('M407 107 H432','sip');edge('M547 107 H572','sip');break;
    case 'h248':h248();break;
    case 'sipback':sip();break;
    case 'isupout':isup();break;
    case 'codec':sip('out');h248();break;
    case 'resources':sip('out',true);isup();break;
    case 'ringing':isup('back');sip();break;
    case 'early':voice();break;
    case 'answer':isup('back');h248();break;
    case 'accepted':sip('back',true);break;
    case 'voice':voice(true);break;
    case 'release':
      if(releaseMode==='network'){active.push('s','ue','mgcf');edge('M350 72 V39 H70 V72','sip');edge('M350 72 V39 H630 V72','sip');isup();}
      else{sip(releaseMode==='ims'?'out':'back');isup(releaseMode==='pstn'?'back':'out');} break;
    case 'closed':isup(releaseMode==='pstn'?'out':'back');break;
  }
  const defs=Object.entries(colors).map(([kind,color])=>`<marker id="arrow-${kind}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1 L9 5 L1 9" fill="none" stroke="${color}" stroke-width="1.8"/></marker>`).join('');
  const base='<path class="base-route" d="M127 107 H153 M267 107 H293 M407 107 H433 M547 107 H573 M687 107 H728 M630 143 V239 M70 144 V274 H556 M704 274 H785 V144"/>';
  const flows=routes.map(r=>`<path class="flow-route ${step.kind==='media'?'animated':''}" stroke="${colors[r.kind]}" d="${r.d}" marker-end="url(#arrow-${r.kind})" ${r.both?`marker-start="url(#arrow-${r.kind})"`:''}/>`).join('');
  const nodes=actorList.map(a=>`<g class="network-node ${a.id==='mgw'?'gateway':''} ${active.includes(a.id)?'active':''}"><rect x="${a.x-(a.id==='mgw'?74:56)}" y="${a.y-35}" width="${a.id==='mgw'?148:112}" height="70" rx="9"/><text x="${a.x}" y="${a.y-2}" text-anchor="middle">${a.label}</text><text class="node-caption" x="${a.x}" y="${a.y+19}" text-anchor="middle">${a.sub}</text></g>`).join('');
  let labels='<text class="region-label" x="210" y="184" text-anchor="middle">SEÑALIZACIÓN IMS</text><text class="region-label" x="330" y="313" text-anchor="middle">RECORRIDO DE LA VOZ</text><text x="312" y="263" text-anchor="middle" class="flow-label" fill="#16816d">RTP</text><text x="752" y="259" class="flow-label" fill="#16816d">TDM</text><text x="646" y="197" class="flow-label" fill="#765bb0">H.248</text>';
  if(routes.some(r=>r.kind==='sip') && step.map!=='invite'&&step.map!=='route')labels+=`<text x="350" y="30" class="flow-label" fill="${colors.sip}" text-anchor="middle">${({sipback:'183 + SDP',codec:'PRACK',resources:'UPDATE',ringing:'180 Ringing',accepted:'200 OK / ACK',release:'BYE'})[step.map]||'SIP'} · saltos agrupados</text>`;
  if(step.map==='invite'||step.map==='route')labels+=`<text x="350" y="40" class="flow-label" fill="${colors.sip}" text-anchor="middle">${step.map==='invite'?'INVITE + SDP':'INVITE · encaminamiento hacia PSTN'}</text>`;
  $('#network').innerHTML=`<title id="network-title">Paso ${current+1}: ${escapeHTML(step.title)}</title><desc id="network-desc">${escapeHTML(step.route)}. ${escapeHTML(step.takeaway)}</desc><defs>${defs}</defs>${base}${flows}${nodes}${labels}`;
}
function renderStep(){
  const step=resolvedStep(current);
  $('#step-count').textContent=`PASO ${String(current+1).padStart(2,'0')} / ${steps.length}`;
  $('#step-title').textContent=step.title;$('#step-description').textContent=step.description;
  $('#step-protocol').textContent=step.protocol;$('#step-protocol').className=`protocol-label ${step.kind}`;
  $('#step-message').textContent=step.message;$('#step-route').textContent=step.route;
  $('#step-takeaway').textContent=step.takeaway;$('#step-detail').textContent=step.detail;
  $('#source-page').textContent=`Referencia: póster original, pág. ${step.page}.`;
  $('#map-state').textContent=['Buscando la salida a PSTN','Preparando la conexión','Esperando respuesta','Conectando la conversación','Liberando la llamada'][step.phase];
  if(current===12)$('#map-state').textContent='Conversación bidireccional';if(current===15)$('#map-state').textContent='Llamada finalizada';
  $('#context-state').textContent=['Sin recursos reservados','C1 · extremo IP reservado','C1 · dos extremos asociados','C1 · audio bidireccional'][step.state];
  if(current===13)$('#context-state').textContent='C1 · pendiente de liberación';
  if(current>=14)$('#context-state').textContent='C1 liberado · recursos disponibles';
  $('#rtp-chip').className=step.state===3?'live':step.state>=1?'on':'';
  $('#tdm-chip').className=step.state===3?'live':step.state>=2?'on':'';
  $$('.phase-tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step.phase)));
  $$('.progress-dots button').forEach((b,i)=>{b.classList.toggle('done',i<current);if(i===current)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
  $('#prev').disabled=current===0;$('#next').disabled=current===steps.length-1;
  drawMap(step);
}
function stop(){if(timer)clearInterval(timer);timer=null;$('#play').innerHTML='<span aria-hidden="true">▶</span> Reproducir';$('#play').setAttribute('aria-label','Reproducir el recorrido automáticamente');}
function goTo(index){stop();current=Math.max(0,Math.min(steps.length-1,index));renderStep()}
function renderTranscript(){
  $('#message-list').innerHTML=steps.map((_,i)=>{const s=resolvedStep(i);return `<li><strong>${escapeHTML(s.message)}</strong><span>${escapeHTML(s.route)}</span><span>${escapeHTML(s.description)}</span></li>`}).join('');
}
function setupTour(){
  $('.phase-tabs').innerHTML=phases.map((p,i)=>`<button aria-pressed="${i===0}" data-phase="${i}"><span>${String(i+1).padStart(2,'0')}</span>${p}</button>`).join('');
  $$('.phase-tabs button').forEach((b,i)=>b.addEventListener('click',()=>goTo(steps.findIndex(s=>s.phase===i))));
  $('.progress-dots').innerHTML=steps.map((s,i)=>`<button aria-label="Paso ${i+1}: ${escapeHTML(s.title)}" title="${i+1}. ${escapeHTML(s.title)}"></button>`).join('');
  $$('.progress-dots button').forEach((b,i)=>b.addEventListener('click',()=>goTo(i)));
  $('#prev').addEventListener('click',()=>goTo(current-1));$('#next').addEventListener('click',()=>goTo(current+1));
  $('#play').addEventListener('click',()=>{
    if(timer){stop();return}if(current===steps.length-1){current=0;renderStep()}
    $('#play').innerHTML='<span aria-hidden="true">Ⅱ</span> Pausar';$('#play').setAttribute('aria-label','Pausar el recorrido automático');
    timer=setInterval(()=>{if(current<steps.length-1){current++;renderStep()}if(current===steps.length-1)stop()},6500);
  });
  $('#release-mode').addEventListener('change',e=>{stop();releaseMode=e.target.value;renderStep();renderTranscript()});
  $('#jump-release').addEventListener('click',()=>{goTo(13);$('#recorrido').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});$('#step-title').setAttribute('tabindex','-1');$('#step-title').focus({preventScroll:true})});
  $('#actor-help').addEventListener('click',()=>{const expanded=$('#actor-help').getAttribute('aria-expanded')==='true';$('#actor-help').setAttribute('aria-expanded',String(!expanded));$('#actor-info').hidden=expanded});
  $('#technical-details').addEventListener('toggle',()=>{if($('#technical-details').open)stop()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  $('.call-lab').addEventListener('keydown',e=>{if(e.target.matches('input,select'))return;if(e.key==='ArrowRight'){e.preventDefault();goTo(current+1)}if(e.key==='ArrowLeft'){e.preventDefault();goTo(current-1)}});
  renderStep();renderTranscript();
}
const operations={
  add:{label:'Contexto C1',state:'Dos terminaciones asociadas, recursos reservados',code:'ADD RTP1 a C1\nADD TDM1 a C1',text:'Dos peticiones ADD crean o incorporan los extremos al mismo contexto. Reservar ambos lados no implica que la conversación ya esté activa.'},
  modify:{label:'Contexto C1',state:'Conexión de voz habilitada en ambos sentidos',code:'MODIFY RTP1: conexión bidireccional\nMODIFY TDM1: procesamiento de voz',text:'MODIFY cambia propiedades de terminaciones existentes. En el flujo se usa para ajustar el códec y, cuando el destinatario responde, habilitar la conversación.'},
  subtract:{label:'C1 deja de existir al quedar vacío',state:'Recursos de la llamada liberados',code:'SUBTRACT RTP1 de C1\nSUBTRACT TDM1 de C1',text:'SUBTRACT retira las terminaciones del contexto. RTP1 es efímera; la terminación física TDM1 vuelve al contexto nulo y puede reutilizarse.'}
};
function setOperation(key){const op=operations[key];$('.gateway-demo').dataset.operation=key;$('#gateway-context-title').textContent=op.label;$('#operation-state').textContent=op.state;$('#operation-code').textContent=op.code;$('#operation-text').textContent=op.text;$$('[data-operation]').filter(e=>e.tagName==='BUTTON').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.operation===key)))}
function normalize(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function renderGlossary(){
  const query=normalize($('#glossary-search').value.trim());const terms=window.LEARNING.glossary.filter(t=>normalize([t.term,t.full,t.meaning,t.group].join(' ')).includes(query));
  $('#glossary-list').innerHTML=terms.map(t=>`<details><summary><strong>${escapeHTML(t.term)}</strong></summary><span class="full-name">${escapeHTML(t.full)}</span><p>${escapeHTML(t.meaning)}</p></details>`).join('');
  $('#glossary-empty').hidden=terms.length>0;$('#glossary-count').textContent=`${terms.length} términos encontrados`;
}
function renderQuiz(focus=false){
  const q=window.LEARNING.quiz[quizIndex],done=quizIndex>=window.LEARNING.quiz.length;
  $('#quiz-progress').innerHTML=window.LEARNING.quiz.map((_,i)=>`<span class="${responses[i]!==undefined?(responses[i]===window.LEARNING.quiz[i].correct?'correct':'incorrect'):i===quizIndex?'current':''}" aria-label="Pregunta ${i+1}: ${responses[i]!==undefined?(responses[i]===window.LEARNING.quiz[i].correct?'correcta':'revisada'):i===quizIndex?'actual':'pendiente'}"></span>`).join('');
  if(done){const score=responses.reduce((n,v,i)=>n+(v===window.LEARNING.quiz[i].correct),0);$('#quiz-content').innerHTML=`<div class="quiz-result"><div class="quiz-count">REPASO COMPLETADO</div><div class="quiz-score">${score} / 5</div><h3 tabindex="-1">${score===5?'Has conectado las ideas.':'Cada mensaje tiene su función.'}</h3><p>${score===5?'Distingues el control, la señalización y el camino del audio. Vuelve al recorrido para comparar quién inicia cada cierre.':'Vuelve al recorrido y fíjate en la diferencia entre MGCF e IM-MGW, las confirmaciones SIP y las operaciones H.248.'}</p><button class="button primary" id="restart-quiz">Repetir el repaso</button></div>`;$('#restart-quiz').addEventListener('click',()=>{quizIndex=0;responses=[];renderQuiz(true)});if(focus)$('#quiz-content h3').focus({preventScroll:true});return}
  const answer=responses[quizIndex],answered=answer!==undefined;
  $('#quiz-content').innerHTML=`<div class="quiz-count">PREGUNTA ${quizIndex+1} DE 5</div><h3 tabindex="-1">${escapeHTML(q.question)}</h3><div class="answer-options" role="group" aria-label="Opciones de respuesta">${q.answers.map((a,i)=>`<button ${answered?'disabled':''} class="${answered&&i===q.correct?'correct':answered&&i===answer?'incorrect':''}" data-answer="${i}"><span aria-hidden="true">${String.fromCharCode(65+i)}</span>${escapeHTML(a)}${answered&&i===q.correct?'<span class="sr-only">Respuesta correcta</span>':''}${answered&&i===answer?'<span class="sr-only">Tu respuesta</span>':''}</button>`).join('')}</div>${answered?`<div class="quiz-feedback" role="status"><strong>${answer===q.correct?'Correcto.':'Revisemos la idea.'}</strong>${escapeHTML(q.explanation)}</div><button class="button primary small quiz-next" id="next-question">${quizIndex===4?'Ver resultado':'Siguiente pregunta'}</button>`:''}`;
  $$('[data-answer]').forEach(b=>b.addEventListener('click',()=>{responses[quizIndex]=Number(b.dataset.answer);renderQuiz();$('#next-question').focus({preventScroll:true})}));
  if(answered)$('#next-question').addEventListener('click',()=>{quizIndex++;renderQuiz(true)});
  if(focus)$('#quiz-content h3').focus({preventScroll:true});
}
setupTour();
$$('.gateway-tabs button').forEach(b=>b.addEventListener('click',()=>setOperation(b.dataset.operation)));
setOperation('add');$('#glossary-search').addEventListener('input',renderGlossary);renderGlossary();renderQuiz();

// El flujograma comparte los pasos y las variantes del recorrido guiado.
function setFlowView(view,focus=false){
  const release=view==='release';
  $('#flow-setup').hidden=release;$('#flow-release').hidden=!release;
  $$('.flow-tabs button').forEach(b=>{const selected=b.dataset.flowView===view;b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;if(selected&&focus)b.focus()});
  $('#flow-download').href=release?'flujograma-liberacion.svg':'flujograma-establecimiento.svg';
}
$$('.flow-tabs button').forEach(b=>{
  b.addEventListener('click',()=>setFlowView(b.dataset.flowView));
  b.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const view=e.key==='Home'?'setup':e.key==='End'?'release':b.dataset.flowView==='setup'?'release':'setup';setFlowView(view,true)}});
});
$$('[data-flow-step]').forEach(node=>node.addEventListener('click',e=>{
  e.preventDefault();
  if(node.dataset.release){releaseMode=node.dataset.release;$('#release-mode').value=releaseMode;renderTranscript()}
  goTo(Number(node.dataset.flowStep));
  $('#recorrido').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  $('#step-title').setAttribute('tabindex','-1');$('#step-title').focus({preventScroll:true});
}));
