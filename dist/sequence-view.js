/* Controles compartidos de proyección y zoom para los dos flujogramas. */
(()=>{
  'use strict';
  const shell=document.querySelector('.sequence-shell');
  if(!shell)return;
  const q=s=>shell.querySelector(s),viewport=q('#seq-viewport'),paper=q('.sequence-paper');
  const slider=q('#seq-zoom'),out=q('#seq-zoom-value'),fullButton=q('#seq-fullscreen');
  const W=1440,HEADER=124,MIN=10,MAX=250;
  let mode='auto',percent=100,presenting=false,nativeEntered=false,previousFocus=null,background=[],resizeFrame=0;
  let drag=null,suppressDragClick=false;
  const savedAttrs=new Map(['role','aria-modal','aria-label'].map(a=>[a,shell.getAttribute(a)]));
  function updateZoom(){
    endPan();
    const oldWidth=paper.getBoundingClientRect().width;
    const width=mode==='fit'?viewport.clientWidth:mode==='auto'?Math.max(1240,viewport.clientWidth):W*percent/100;
    const ratio=oldWidth?width/oldWidth:1;
    const centerX=viewport.scrollLeft+viewport.clientWidth/2;
    const oldBodyHeight=Math.max(0,viewport.clientHeight-q('#seq-header').getBoundingClientRect().height);
    const atTop=viewport.scrollTop===0;
    const centerY=viewport.scrollTop+oldBodyHeight/2;
    paper.style.width=`${width}px`;
    paper.style.minWidth='0';
    paper.style.setProperty('--sequence-scale',width/W);
    q('#seq-header').classList.toggle('is-compact',width*HEADER/W>viewport.clientHeight*.35);
    viewport.scrollLeft=centerX*ratio-viewport.clientWidth/2;
    viewport.scrollTop=atTop?0:centerY*ratio-Math.max(0,viewport.clientHeight-q('#seq-header').getBoundingClientRect().height)/2;
    percent=Math.round(width/W*100);
    slider.value=Math.max(MIN,Math.min(MAX,percent));
    slider.setAttribute('aria-valuetext',`${percent} por ciento${mode==='fit'?', ajustado al ancho':''}`);
    out.textContent=`${percent} %`;
    q('#seq-zoom-out').disabled=percent<=MIN;
    q('#seq-zoom-in').disabled=percent>=MAX;
    q('#seq-fit').setAttribute('aria-pressed',String(mode==='fit'));
    viewport.dispatchEvent(new Event('sequenceviewchange'));
    updatePanAvailability();
  }
  function setZoom(value){mode='manual';percent=Math.max(MIN,Math.min(MAX,value));updateZoom()}
  function fit(){mode='fit';updateZoom();viewport.scrollLeft=0}
  function scheduleResize(){cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(updateZoom)}
  function isolateBackground(){
    for(let current=shell;current&&current!==document.body;current=current.parentElement){
      for(const sibling of current.parentElement.children){
        if(sibling!==current&&sibling instanceof HTMLElement&&!['SCRIPT','STYLE','LINK'].includes(sibling.tagName)){
          background.push([sibling,sibling.inert]);sibling.inert=true;
        }
      }
    }
  }
  function finishPresentation(){
    if(!presenting)return;
    endPan();
    presenting=false;nativeEntered=false;
    shell.classList.remove('is-presenting');document.documentElement.classList.remove('sequence-presentation-open');
    for(const [element,inert]of background)element.inert=inert;background=[];
    for(const [attr,value]of savedAttrs){if(value===null)shell.removeAttribute(attr);else shell.setAttribute(attr,value)}
    fullButton.textContent='Pantalla completa';fullButton.setAttribute('aria-pressed','false');
    q('#seq-view-status').textContent='Vista normal del diagrama.';
    scheduleResize();(previousFocus?.isConnected?previousFocus:fullButton).focus({preventScroll:true});
  }
  async function closePresentation(){
    if(document.fullscreenElement===shell){
      try{await document.exitFullscreen()}catch{q('#seq-view-status').textContent='Pulsa Esc para salir de pantalla completa.';return}
    }
    finishPresentation();
  }
  async function openPresentation(){
    if(presenting){await closePresentation();return}
    previousFocus=document.activeElement;presenting=true;isolateBackground();
    shell.classList.add('is-presenting');document.documentElement.classList.add('sequence-presentation-open');
    shell.setAttribute('role','dialog');shell.setAttribute('aria-modal','true');
    shell.setAttribute('aria-label',`Flujograma ${window.CALL_DIRECTION==='incoming'?'PSTN a IMS':'IMS a PSTN'} en pantalla completa`);
    fullButton.textContent='Salir de pantalla completa';fullButton.setAttribute('aria-pressed','true');
    fullButton.focus({preventScroll:true});scheduleResize();
    q('#seq-view-status').textContent='Modo de clase. Usa más o menos para el zoom, cero para ajustar el ancho y Esc para salir.';
    if(shell.requestFullscreen&&document.fullscreenEnabled!==false){
      try{
        await shell.requestFullscreen();
        if(!presenting&&document.fullscreenElement===shell)await document.exitFullscreen();
      }catch{
        if(presenting)q('#seq-view-status').textContent='Modo de clase ampliado a esta ventana. Pulsa Esc para salir.';
      }
    }
  }
  function updatePanAvailability(){
    const canPan=viewport.scrollWidth>viewport.clientWidth+1||viewport.scrollHeight>viewport.clientHeight+1;
    viewport.classList.toggle('can-pan',canPan);
    q('#seq-pan-hint').hidden=!canPan;
    if(!canPan)endPan();
  }
  function endPan(){
    if(!drag)return;
    const finished=drag;drag=null;
    if(finished.active)suppressDragClick=true;
    viewport.classList.remove('is-panning');
    if(viewport.hasPointerCapture(finished.id))viewport.releasePointerCapture(finished.id);
  }
  viewport.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='mouse'||e.button!==0||e.ctrlKey||e.metaKey||e.altKey)return;
    suppressDragClick=false;
    const bounds=viewport.getBoundingClientRect();
    const x=e.clientX-bounds.left-viewport.clientLeft,y=e.clientY-bounds.top-viewport.clientTop;
    if(x<0||y<0||x>=viewport.clientWidth||y>=viewport.clientHeight||!paper.contains(e.target))return;
    updatePanAvailability();if(!viewport.classList.contains('can-pan'))return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop,active:false};
  });
  window.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    if(!(e.buttons&1)){endPan();return}
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.active){
      if(Math.hypot(dx,dy)<6)return;
      drag.active=true;suppressDragClick=true;
      viewport.setPointerCapture(e.pointerId);
      viewport.classList.add('is-panning');
      viewport.dispatchEvent(new Event('sequencepanstart'));
      viewport.focus({preventScroll:true});
    }
    e.preventDefault();
    viewport.scrollLeft=drag.left-dx;
    viewport.scrollTop=drag.top-dy;
  },{passive:false});
  window.addEventListener('pointerup',e=>{if(drag?.id===e.pointerId)endPan()});
  window.addEventListener('pointercancel',e=>{if(drag?.id===e.pointerId)endPan()});
  viewport.addEventListener('lostpointercapture',e=>{if(drag?.id===e.pointerId)endPan()});
  window.addEventListener('blur',endPan);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)endPan()});
  viewport.addEventListener('click',e=>{
    if(suppressDragClick&&e.detail>0){suppressDragClick=false;e.preventDefault();e.stopImmediatePropagation()}
  },true);
  viewport.addEventListener('dragstart',e=>{if(drag)e.preventDefault()});
  if('ResizeObserver'in window)new ResizeObserver(updatePanAvailability).observe(paper);
  q('#seq-zoom-in').addEventListener('click',()=>setZoom(percent+10));
  q('#seq-zoom-out').addEventListener('click',()=>setZoom(percent-10));
  slider.addEventListener('input',()=>setZoom(Number(slider.value)));
  q('#seq-fit').addEventListener('click',fit);
  fullButton.addEventListener('click',openPresentation);
  document.addEventListener('fullscreenchange',()=>{
    if(document.fullscreenElement===shell){nativeEntered=true;scheduleResize()}
    else if(nativeEntered)finishPresentation();
  });
  shell.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&presenting){e.preventDefault();closePresentation();return}
    if(e.key==='Tab'&&presenting){
      const focusable=[...shell.querySelectorAll('button:not(:disabled),a[href],input,select,summary,[tabindex="0"]')].filter(el=>el.getClientRects().length&&!el.closest('[hidden]'));
      const first=focusable[0],last=focusable.at(-1);
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}
      return;
    }
    if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,select,textarea,[contenteditable="true"]'))return;
    if(e.key==='+'||e.key==='='){e.preventDefault();setZoom(percent+10)}
    else if(e.key==='-'||e.key==='−'){e.preventDefault();setZoom(percent-10)}
    else if(e.key==='0'){e.preventDefault();fit()}
  });
  if('ResizeObserver'in window)new ResizeObserver(scheduleResize).observe(viewport);
  else window.addEventListener('resize',scheduleResize);
  updateZoom();
})();
