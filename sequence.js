/* Diagrama de secuencia inspirado en la disposición del póster original. */
(()=>{
  'use strict';
  const incoming=window.CALL_DIRECTION==='incoming';
  const data=incoming?window.SEQUENCE_INCOMING_DATA:window.SEQUENCE_DATA;
  const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
  const W=1440,H=124,SEP=1020;
  const xs=Object.fromEntries(data.actors.map((a,i)=>[a.id,84+i*144]));
  const actorName=id=>data.actors.find(a=>a.id===id)?.label||id;
  const phases=[...data.phases,{id:'release',label:'Liberación de la llamada'}];
  const shortNames=data.phaseShortLabels?[...data.phaseShortLabels,'Liberar']:['Encaminar','Preparar pasarela','Negociar recursos','Sonar','Conversar','Liberar'];
  const scenarios=data.scenarioLabels||{ims:'Cuelga el usuario IMS',pstn:'Cuelga el abonado PSTN',network:'Cierre iniciado por S-CSCF',mgcf:'Cierre iniciado por MGCF'};
  const states={none:['Sin recursos reservados','Todavía no hay terminaciones asociadas a esta llamada.'],rtp:['C1 · solo RTP1','C1 contiene la terminación de paquetes; no tiene una terminación TDM asociada en este paso.'],both:['C1 · RTP1 + TDM1','Ambas terminaciones están asociadas; su modo depende de la fase.'],live:['C1 · audio bidireccional','La pasarela permite la conversación en los dos sentidos.'],tdm:['C1 · solo TDM1','C1 contiene la terminación de circuitos; no tiene una terminación RTP asociada en este paso.'],released:['Recursos liberados','C1 ha quedado vacío. El circuito físico TDM puede reutilizarse.']};
  const labels={sip:'SIP',h248:'H.248',isup:'ISUP',media:'MEDIOS',action:'ACCIÓN LOCAL'};
  let scenario=data.defaultScenario||'ims',index=0,all=false,clock=null,layout=[],downloadUrl=null,renderedPhase=null;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const sequence=()=>[...data.setup,...data.release[scenario]];
  function wrap(value,width,size=17){
    const limit=Math.max(12,Math.floor(width/(size*.53))),lines=[];
    for(const paragraph of String(value||'').split('\n')){
      let line='';
      for(const word of paragraph.split(/\s+/).filter(Boolean)){
        if(line&&(line+' '+word).length>limit){lines.push(line);line=word}else line+=(line?' ':'')+word;
      }
      if(line)lines.push(line);
    }
    return lines;
  }
  function tx(x,y,lines,klass='',size=17,anchor='start',fill){
    return `<text x="${x}" y="${y}" class="${klass}" font-size="${size}" text-anchor="${anchor}"${fill?` fill="${fill}"`:''}>${lines.map((line,i)=>`<tspan x="${x}" dy="${i?size+5:0}">${esc(line)}</tspan>`).join('')}</text>`;
  }
  function cell(x,y,w,h,label,size=16){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="white" stroke="#162735" stroke-width="1"/>${tx(x+w/2,y+h/2+6,[label],'',size,'middle','#162735')}`}
  function header(){
    let s=`<rect x="12" y="1" width="1416" height="122" fill="white" stroke="#162735" stroke-width="1.2"/>${tx(22,25,[data.title||'IMS Originating to PSTN ISUP Call · Megaco / H.248'],'',19,'start','#162735')}${tx(1416,25,[scenarios[scenario]],'',16,'end','#365b7d')}`;
    if(incoming){
      s+=cell(12,36,288,30,'PSTN')+cell(300,36,576,30,'Núcleo IMS')+cell(876,36,144,30,'UE llamado');
      s+=cell(12,66,144,27,'Red de circuitos',14)+cell(156,66,144,27,'Pasarela de medios',14)+cell(300,66,144,27,'Interfaz PSTN',14)+cell(444,66,432,27,'Servidores CSCF',15)+cell(876,66,144,27,'Equipo de usuario',14);
    }else{
    s+=cell(12,36,144,30,'UE llamante')+cell(156,36,288,30,'Núcleo IMS')+cell(444,36,432,30,'Interfaz PSTN')+cell(876,36,144,30,'Destino');
    s+=cell(12,66,144,27,'Equipo de usuario',14)+cell(156,66,144,27,'IMS visitada',14)+cell(300,66,144,27,'IMS de origen',14)+cell(444,66,288,27,'Señalización',15)+cell(732,66,144,27,'Medios',15)+cell(876,66,144,27,'Red de circuitos',14);
    }
    data.actors.forEach((a,i)=>s+=cell(12+i*144,93,144,30,a.label,16));
    s+=cell(1020,36,408,87,'¿Qué está ocurriendo?',18);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Cabecera: ${esc(data.actors.map(a=>a.label).join(', '))}; explicaciones a la derecha" font-family="Arial, sans-serif">${s}</svg>`;
  }
  function makeLayout(entries){
    let y=0,previous=null;const rows=[],groups=[];
    entries.forEach(({r,n})=>{
      if(r.phase!==previous){if(groups.length)groups.at(-1).bottom=y;groups.push({id:r.phase,y,title:phases.find(p=>p.id===r.phase)?.label||r.phase});y+=42;previous=r.phase;}
      const action=r.type==='action',distance=Math.abs(xs[r.to]-xs[r.from]),textWidth=action?218:Math.min(620,Math.max(170,distance-16));
      const title=wrap(r.label,textWidth,action?17:18),params=wrap(r.params,Math.min(640,Math.max(190,distance-12)),14),note=wrap(r.note,372,17);
      const height=Math.max(102,24+note.length*22,action?40+title.length*22+params.length*19:40+title.length*23+params.length*19);
      rows.push({r,n,y,height,title,params,note});y+=height;
    });
    if(groups.length)groups.at(-1).bottom=y;
    return {rows,groups,height:y+15};
  }
  function rowSvg(row,exporting=false){
    const {r,n,y,height,title,params,note}=row;
    const active=n===index&&!exporting;
    let s=`<rect class="seq-row-bg" x="13" y="${y+1}" width="1414" height="${height-2}" rx="2"/>`;
    const x1=xs[r.from],x2=xs[r.to];
    if(r.type==='action'){
      const width=Math.max(244,Math.min(430,Math.abs(x2-x1)+126));
      const left=Math.max(16,Math.min(SEP-width-10,(x1+x2)/2-width/2));
      const rectH=title.length*22+18;
      s+=`<rect class="seq-operation" x="${left}" y="${y+12}" width="${width}" height="${rectH}"/>`;
      s+=tx(left+width/2,y+35,title,'',17,'middle','#fff');
      const paramLines=wrap(r.params,width,14);
      s+=tx(left,y+rectH+33,paramLines,'seq-param',14);
    }else{
      const cx=Math.max(112,Math.min(SEP-110,(x1+x2)/2));
      const arrowY=y+title.length*23+18;
      s+=tx(cx,y+22,title,'seq-label',18,'middle');
      const route=[r.from,...(r.via||[]),r.to].map(a=>xs[a]);
      route.slice(0,-1).forEach((x,i)=>{
        const target=route[i+1],d=`M${x} ${arrowY} L${target} ${arrowY}`;
        s+=`<path class="seq-arrow" d="${d}" marker-end="url(#seq-tip-${incoming?r.protocol:'blue'})"${r.bidirectional?` marker-start="url(#seq-tip-${incoming?r.protocol:'blue'})"`:''}/>`;
        if(active)s+=`<circle class="seq-moving-dot" r="4" fill="#063eae"><animateMotion dur="1.6s" repeatCount="indefinite" path="${d}"/></circle>`;
      });
      const paramLeft=Math.max(22,Math.min(SEP-220,Math.min(x1,x2)+3));
      s+=tx(paramLeft,arrowY+22,params,'seq-param',14);
    }
    s+=tx(1043,y+23,note,'seq-note',17);
    if(exporting)return `<g class="seq-protocol-${r.protocol}">${s}</g>`;
    return `<g class="seq-row seq-protocol-${r.protocol}${active?' is-current':''}" role="button" tabindex="0" data-seq-row="${n}" aria-label="Paso ${n+1}: ${esc(r.label)}. ${esc(actorName(r.from))} a ${esc(actorName(r.to))}. ${esc(r.note)}" aria-pressed="${active}"><title>${esc(r.label)}</title>${s}</g>`;
  }
  const arrowColors={blue:'#248aff',sip:'#248aff',isup:'#248aff',h248:'#e32736',media:'#15834e'};
  const defs='<defs>'+Object.entries(arrowColors).map(([key,color])=>`<marker id="seq-tip-${key}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="${color}"/></marker>`).join('')+'</defs>';

  function svgBody(model,exporting=false){
    let s=defs+`<rect width="${W}" height="${model.height}" fill="white"/>`;
    data.actors.forEach(a=>s+=`<line class="seq-lifeline" x1="${xs[a.id]}" x2="${xs[a.id]}" y1="0" y2="${model.height}"/>`);
    s+=`<line x1="1020" x2="1020" y1="0" y2="${model.height}" stroke="#d6e2ed"/>`;
    model.groups.forEach(g=>{s+=`<rect x="12" y="${g.y+2}" width="1008" height="${g.bottom-g.y-2}" fill="none" stroke="#293c4e" stroke-width="1"/><rect x="13" y="${g.y+3}" width="1006" height="33" fill="white"/>${tx(22,g.y+27,[g.title],'seq-section-title',18)}`});
    s+=model.rows.map(row=>rowSvg(row,exporting)).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${model.height}" class="sequence-canvas-svg" role="group" aria-label="Mensajes y acciones en orden temporal">${s}</svg>`;
  }
  function renderDiagram(reveal=false){
    const rows=sequence(),selected=rows[index],view=all?rows.map((r,n)=>({r,n})):rows.map((r,n)=>({r,n})).filter(o=>o.r.phase===selected.phase);
    const model=makeLayout(view);layout=model.rows;
    const oldTop=!all&&renderedPhase!==selected.phase?0:q('#seq-viewport').scrollTop;
    renderedPhase=selected.phase;
    q('#seq-header').innerHTML=header();q('#seq-canvas').innerHTML=svgBody(model);
    qa('[data-seq-row]').forEach(el=>{
      const choose=()=>{pause();index=Number(el.dataset.seqRow);renderDiagram(false);updateDetails()};
      el.addEventListener('click',choose);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();const n=el.dataset.seqRow;choose();q(`[data-seq-row="${n}"]`)?.focus({preventScroll:true})}});
    });
    q('#seq-viewport').scrollTop=oldTop;
    qa('[data-seq-phase]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.seqPhase===selected.phase)));
    if(reveal)revealRow();
  }
  function revealRow(){
    const row=layout.find(r=>r.n===index);if(!row)return;
    const viewport=q('#seq-viewport'),scale=q('.sequence-paper').getBoundingClientRect().width/W;
    const headerH=q('#seq-header').getBoundingClientRect().height,top=row.y*scale,bottom=(row.y+row.height)*scale;
    const bodyHeight=viewport.clientHeight-headerH;
    if(top<viewport.scrollTop||bottom>viewport.scrollTop+bodyHeight){viewport.scrollTop=Math.max(0,top-20);}
  }
  function updateDetails(){
    const rows=sequence(),r=rows[index];
    q('#seq-counter').textContent=`Paso ${index+1} de ${rows.length}`;q('#seq-position').max=rows.length-1;q('#seq-position').value=index;
    q('#seq-position').setAttribute('aria-valuetext',`Paso ${index+1}: ${r.label}`);
    q('#seq-page').textContent=`PDF · pág. ${r.page}`;
    q('#seq-current-title').textContent=r.label;q('#seq-current-note').textContent=r.note;q('#seq-current-params').textContent=r.params;
    const tag=q('#seq-current-kind');tag.textContent=labels[r.protocol];tag.className=`protocol-label ${r.protocol==='action'?'sip':r.protocol}`;
    q('#seq-current-route').textContent=r.type==='action'?`Acción en ${actorName(r.from)}`:[r.from,...(r.via||[]),r.to].map(actorName).join(r.bidirectional?' ⇄ ':' → ');
    const state=states[r.context]||states.none;q('#seq-current-context').textContent=state[0];q('#seq-context-note').textContent=state[1];
    q('#seq-rtp').className=r.context==='live'?'live':['rtp','both'].includes(r.context)?'on':'';q('#seq-tdm').className=r.context==='live'?'live':['tdm','both'].includes(r.context)?'on':'';
    q('#seq-prev').disabled=index===0;q('#seq-next').disabled=index===rows.length-1;
  }
  function pause(){if(clock)clearInterval(clock);clock=null;q('.sequence-shell').classList.remove('seq-running');q('#seq-play').textContent='Reproducir';q('#seq-play').setAttribute('aria-pressed','false');}
  function change(n){pause();index=Math.max(0,Math.min(sequence().length-1,n));renderDiagram(true);updateDetails()}
  function play(){
    if(clock){pause();return}if(index===sequence().length-1)index=0;
    if(typeof stop==='function')stop();
    q('.sequence-shell').classList.add('seq-running');q('#seq-play').textContent='Pausar';q('#seq-play').setAttribute('aria-pressed','true');renderDiagram(true);updateDetails();
    clock=setInterval(()=>{if(index<sequence().length-1){index++;renderDiagram(true);updateDetails()}if(index===sequence().length-1)pause()},Number(q('#seq-speed').value));
  }
  function download(){
    const model=makeLayout(sequence().map((r,n)=>({r,n})));
    let css='.seq-lifeline{stroke:#5d94cb;stroke-width:1}.seq-arrow{stroke:#238aff;stroke-width:1.65;fill:none}.seq-label{fill:#062e94;font-size:18px;font-family:Arial,sans-serif}.seq-param{fill:#536e87;font-size:14px;font-family:monospace}.seq-note{fill:#3677ad;font-size:17px;font-family:Arial,sans-serif}.seq-section-title{fill:#13283d;font-size:18px;font-family:Arial,sans-serif}.seq-operation{fill:#278aff}.seq-row-bg{fill:none}';
    if(incoming)css+='.seq-protocol-h248 .seq-arrow{stroke:#e32736}.seq-protocol-h248 .seq-label{fill:#ca1928}.seq-protocol-media .seq-arrow{stroke:#15834e}.seq-protocol-media .seq-label{fill:#146d45}';
    const head=header().replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
    const body=svgBody(model,true).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${model.height+H}" viewBox="0 0 ${W} ${model.height+H}"><title>${incoming?'PSTN a IMS':'IMS a PSTN'} · ${esc(scenarios[scenario])}</title><desc>Adaptación didáctica del diagrama de secuencia EventHelix, 2013.</desc><style>${css}</style><g font-family="Arial,sans-serif">${head}</g><g transform="translate(0 ${H})">${body}</g></svg>`;
    if(downloadUrl)URL.revokeObjectURL(downloadUrl);downloadUrl=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
    const a=document.createElement('a');a.href=downloadUrl;a.download=`${incoming?'pstn-ims':'ims-pstn'}-secuencia-${scenario}.svg`;document.body.appendChild(a);a.click();a.remove();
  }
  q('#seq-scenario').innerHTML=Object.entries(scenarios).map(([value,label])=>`<option value="${value}">${esc(label)}</option>`).join('');
  q('#seq-scenario').value=scenario;
  if(incoming){const legend=document.createElement('div');legend.className='sequence-legend';legend.innerHTML='<span><i></i>SIP / ISUP</span><span><i class="red"></i>H.248</span><span><i class="green"></i>Medios</span>';q('#seq-viewport').before(legend)}
  q('#seq-phases').innerHTML=phases.map((p,i)=>`<button data-seq-phase="${p.id}" aria-pressed="${i===0}" title="${esc(p.label)}">${shortNames[i]}</button>`).join('');
  qa('[data-seq-phase]').forEach(b=>b.addEventListener('click',()=>change(sequence().findIndex(r=>r.phase===b.dataset.seqPhase))));
  q('#seq-play').addEventListener('click',play);q('#seq-next').addEventListener('click',()=>change(index+1));q('#seq-prev').addEventListener('click',()=>change(index-1));q('#seq-reset').addEventListener('click',()=>change(0));
  q('#seq-position').addEventListener('input',e=>change(Number(e.target.value)));
  q('#seq-speed').addEventListener('change',()=>{if(clock){pause();play()}});
  q('#seq-all').addEventListener('change',e=>{pause();all=e.target.checked;renderDiagram(true)});
  q('#seq-scenario').addEventListener('change',e=>{pause();scenario=e.target.value;index=Math.min(index,sequence().length-1);renderDiagram(true);updateDetails()});
  q('#seq-go-release').addEventListener('click',()=>change(data.setup.length));q('#seq-download').addEventListener('click',download);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  q('#seq-viewport').addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();change(index+(e.key==='ArrowDown'?1:-1))}});
  q('#seq-viewport').addEventListener('sequenceviewchange',revealRow);
  q('#seq-viewport').addEventListener('sequencepanstart',pause);
  renderDiagram();updateDetails();
})();
