window.LEARNING = {
  glossary: [
    { term: 'UE', full: 'User Equipment · Equipo de usuario', meaning: 'Terminal del llamante IMS. Inicia la llamada con INVITE, negocia los medios y envía o recibe paquetes RTP con el audio.', group: 'Elementos' },
    { term: 'IMS', full: 'IP Multimedia Subsystem · Subsistema multimedia IP', meaning: 'Arquitectura que controla sesiones multimedia sobre redes IP. En este ejemplo, utiliza SIP para establecer una llamada hacia la red telefónica.', group: 'Redes' },
    { term: 'PSTN', full: 'Public Switched Telephone Network · Red telefónica pública conmutada', meaning: 'Red telefónica de circuitos a la que pertenece el abonado llamado en el póster. La interconexión ilustrada utiliza señalización ISUP y transporte TDM.', group: 'Redes' },
    { term: 'P-CSCF', full: 'Proxy Call Session Control Function', meaning: 'Primer punto de contacto SIP del terminal dentro de IMS. Recibe el INVITE y lo encamina hacia el S-CSCF. No transporta la voz de esta llamada.', group: 'Elementos' },
    { term: 'S-CSCF', full: 'Serving Call Session Control Function', meaning: 'Controla y encamina la sesión IMS. En el escenario del póster, dirige la llamada hacia el BGCF para alcanzar el destino PSTN.', group: 'Elementos' },
    { term: 'BGCF', full: 'Breakout Gateway Control Function', meaning: 'Selecciona la salida hacia la red de circuitos. En este ejemplo elige un MGCF de la misma red; también podría encaminar hacia otro BGCF.', group: 'Elementos' },
    { term: 'MGCF', full: 'Media Gateway Control Function', meaning: 'Coordina la señalización SIP e ISUP y da órdenes H.248 a la pasarela de medios. Decide cómo establecer y liberar la conexión; no transporta el audio.', group: 'Elementos' },
    { term: 'IM-MGW', full: 'IP Multimedia Media Gateway · Pasarela de medios', meaning: 'Conecta el flujo RTP del lado IMS con el circuito TDM del lado PSTN. Aloja el contexto C1 y las terminaciones RTP1 y TDM1.', group: 'Elementos' },
    { term: 'SIP', full: 'Session Initiation Protocol', meaning: 'Protocolo de señalización usado para iniciar, modificar y terminar la sesión IMS. INVITE, PRACK, UPDATE, ACK y BYE son mensajes SIP; la voz viaja por los medios.', group: 'Protocolos' },
    { term: 'SDP', full: 'Session Description Protocol', meaning: 'Describe los medios de la sesión: códecs, direcciones IP y puertos, entre otros parámetros. Se intercambia dentro de mensajes SIP para negociar cómo se enviará el audio.', group: 'Protocolos' },
    { term: 'RTP', full: 'Real-time Transport Protocol', meaning: 'Transporta el audio en paquetes por el lado IP. En el póster, une el UE con la terminación RTP1 de la IM-MGW, tanto para el tono de llamada como para la conversación.', group: 'Medios' },
    { term: 'TDM', full: 'Time Division Multiplexing · Multiplexación por división de tiempo', meaning: 'Transporte por canales temporales utilizado en el lado de circuitos de este escenario. TDM1 representa la terminación de la IM-MGW hacia PSTN.', group: 'Medios' },
    { term: 'H.248 / Megaco', full: 'Protocolo de control de pasarelas de medios', meaning: 'Permite al MGCF controlar la IM-MGW. ADD incorpora terminaciones, MODIFY cambia sus propiedades y SUBTRACT las retira del contexto. No transporta la conversación.', group: 'Protocolos' },
    { term: 'Contexto C1', full: 'Contexto de medios H.248', meaning: 'Asociación lógica dentro de la IM-MGW que reúne RTP1 y TDM1 para conectar sus medios. C1 es el identificador usado por el póster; no es un contexto PDP del acceso.', group: 'H.248' },
    { term: 'Terminación', full: 'Punto de entrada o salida de medios en H.248', meaning: 'Recurso que origina o recibe medios dentro de la pasarela. RTP1 representa el extremo RTP y TDM1 el circuito. Compartir C1 permite asociarlos según su configuración.', group: 'H.248' },
    { term: 'Contexto PDP', full: 'Packet Data Protocol context · Contexto de datos del acceso', meaning: 'Recurso de conectividad de paquetes del acceso móvil representado en este póster de 2013. Su activación prepara el transporte de medios y es distinta de la creación del contexto H.248 C1.', group: 'Recursos' },
    { term: 'INVITE', full: 'Solicitud SIP de establecimiento de sesión', meaning: 'Inicia la llamada. En el ejemplo lleva el número de destino y una oferta SDP con los códecs y los datos de recepción del UE. Su 200 OK final se confirma con ACK.', group: 'Mensajes' },
    { term: 'PRACK', full: 'Provisional Response Acknowledgement', meaning: 'Confirma una respuesta provisional SIP enviada de forma fiable, como las representadas en el póster. También puede llevar SDP para negociar medios. No equivale al ACK del 200 OK a INVITE.', group: 'Mensajes' },
    { term: 'UPDATE', full: 'Solicitud SIP de actualización de sesión', meaning: 'Permite actualizar parámetros de la sesión antes de que termine el establecimiento inicial. Aquí comunica el avance de la preparación de recursos tras activar el contexto PDP.', group: 'Mensajes' },
    { term: 'ISUP', full: 'ISDN User Part · Parte de usuario de RDSI', meaning: 'Señalización utilizada para establecer y liberar la llamada en el lado PSTN del ejemplo. IAM, ACM, ANM, REL y RLC son mensajes ISUP; no son paquetes de voz.', group: 'Protocolos' },
    { term: 'IAM · ACM · ANM', full: 'Initial Address · Address Complete · Answer Message', meaning: 'IAM inicia el establecimiento hacia PSTN. En este escenario, ACM indica que se ha alcanzado la fase de aviso al abonado y ANM que este ha contestado. MGCF relaciona esos eventos con la señalización SIP.', group: 'Mensajes' },
    { term: 'REL · RLC', full: 'Release · Release Complete', meaning: 'REL solicita liberar la llamada en PSTN. RLC confirma la liberación en ese lado. Se coordinan con BYE y 200 OK en SIP y con SUBTRACT para devolver los recursos de la pasarela.', group: 'Mensajes' }
  ],
  quiz: [
    {
      question: 'Durante la conversación, ¿qué elemento conecta el audio RTP con el circuito TDM?',
      answers: ['La IM-MGW', 'El MGCF', 'El S-CSCF'],
      correct: 0,
      explanation: 'La IM-MGW es la pasarela de medios. El MGCF la controla mediante H.248 y el S-CSCF participa en el control de la sesión.'
    },
    {
      question: '¿Por qué RTP1 y TDM1 se añaden al mismo contexto C1?',
      answers: ['Para que SIP pueda transportar el audio', 'Para asociar los medios de ambas terminaciones', 'Porque son dos nombres del mismo puerto'],
      correct: 1,
      explanation: 'C1 asocia las dos terminaciones dentro de la pasarela. RTP1 y TDM1 son recursos diferentes, que conectan respectivamente con el lado IP y el lado de circuitos.'
    },
    {
      question: 'Llega un 200 OK en respuesta a PRACK. ¿Qué puedes concluir?',
      answers: ['Que el abonado PSTN ha contestado', 'Que ya se ha liberado el circuito TDM', 'Que la transacción PRACK ha sido aceptada'],
      correct: 2,
      explanation: 'Hay que identificar a qué petición responde cada 200 OK. La aceptación final del establecimiento corresponde al 200 OK de INVITE; en este flujo sigue al ANM de PSTN.'
    },
    {
      question: 'Si cuelga primero el abonado PSTN, ¿qué mensaje recibe el MGCF desde esa red?',
      answers: ['ISUP REL', 'SIP INVITE', 'H.248 ADD'],
      correct: 0,
      explanation: 'La liberación llega desde PSTN mediante REL. El MGCF envía BYE hacia el UE, ordena retirar las terminaciones y responde a PSTN con RLC.'
    },
    {
      question: '¿Qué orden H.248 retira una terminación de C1 al finalizar la llamada?',
      answers: ['MODIFY', 'SUBTRACT', 'PRACK'],
      correct: 1,
      explanation: 'SUBTRACT retira una terminación del contexto. Se libera el recurso RTP efímero y el circuito físico queda disponible para reutilizarse. MODIFY cambia propiedades; PRACK pertenece a SIP.'
    }
  ],
  release: {
    ims: {
      title: 'Cuelga el llamante IMS',
      start: 'El usuario del terminal IMS cuelga. Su UE envía BYE hacia el MGCF por el camino de señalización SIP y libera el contexto de medios del acceso. El MGCF responde con 200 OK a ese BYE.',
      finish: 'El MGCF solicita la liberación en PSTN con REL y ordena a la IM-MGW retirar RTP1 y TDM1 de C1. La red PSTN confirma con RLC. Quedan cerrada la sesión y disponibles los recursos para otras llamadas.',
      messages: ['UE → MGCF: SIP BYE', 'MGCF → UE: 200 OK (BYE)', 'MGCF → PSTN: ISUP REL', 'MGCF → IM-MGW: SUBTRACT RTP1 de C1; respuesta', 'MGCF → IM-MGW: SUBTRACT TDM1 de C1; respuesta', 'PSTN → MGCF: ISUP RLC']
    },
    pstn: {
      title: 'Cuelga el abonado PSTN',
      start: 'El abonado del lado PSTN cuelga. La liberación llega al MGCF mediante ISUP REL. Para comunicar el cierre al extremo IMS, el MGCF envía una petición SIP BYE hacia el UE.',
      finish: 'El MGCF retira RTP1 y TDM1 mediante H.248 y después confirma a PSTN la liberación con RLC. El UE libera su contexto de medios del acceso y responde con 200 OK al BYE recibido.',
      messages: ['PSTN → MGCF: ISUP REL', 'MGCF → UE: SIP BYE', 'MGCF → IM-MGW: SUBTRACT RTP1 de C1; respuesta', 'MGCF → IM-MGW: SUBTRACT TDM1 de C1; respuesta', 'MGCF → PSTN: ISUP RLC', 'UE → MGCF: 200 OK (BYE)']
    },
    network: {
      title: 'La red IMS inicia el cierre',
      start: 'En esta variante del póster, el S-CSCF origina la liberación y envía BYE hacia el UE y hacia el MGCF. Ambos extremos confirman sus respectivas peticiones con 200 OK; el UE libera los recursos de medios del acceso.',
      finish: 'Al recibir el cierre desde IMS, el MGCF envía REL hacia PSTN y ordena retirar las dos terminaciones de C1. PSTN responde con RLC, con lo que también queda liberado el tramo de circuitos.',
      messages: ['S-CSCF → UE: SIP BYE', 'S-CSCF → MGCF: SIP BYE', 'UE y MGCF → S-CSCF: 200 OK a cada BYE', 'MGCF → PSTN: ISUP REL', 'MGCF → IM-MGW: SUBTRACT RTP1 y TDM1 de C1; respuestas', 'PSTN → MGCF: ISUP RLC']
    },
    mgcf: {
      title: 'El MGCF inicia el cierre',
      start: 'El propio MGCF decide terminar la llamada. Envía SIP BYE hacia el UE e ISUP REL hacia la red PSTN para comunicar la liberación a los dos lados de la interconexión.',
      finish: 'El MGCF ordena a la IM-MGW retirar RTP1 y TDM1. PSTN confirma con RLC. El UE libera el contexto de medios del acceso y responde con 200 OK al BYE. Se cierran así los dos tramos y se devuelven los recursos.',
      messages: ['MGCF → UE: SIP BYE', 'MGCF → PSTN: ISUP REL', 'MGCF → IM-MGW: SUBTRACT RTP1 de C1; respuesta', 'MGCF → IM-MGW: SUBTRACT TDM1 de C1; respuesta', 'PSTN → MGCF: ISUP RLC', 'UE → MGCF: 200 OK (BYE)']
    }
  }
};
