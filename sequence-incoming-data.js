// Adaptación didáctica del póster PSTN → IMS, EventHelix (2013), páginas 1–4.
// Corrige erratas de rotulación; conserva el orden gráfico de las terminaciones y mensajes.
window.SEQUENCE_INCOMING_DATA = {
  "title": "PSTN Originating to IMS Call · Megaco / H.248",
  "direction": "incoming",
  "sourceFile": "poster-pstn-ims.pdf",
  "defaultScenario": "pstn",
  "scenarioLabels": {
    "pstn": "Cuelga el abonado PSTN",
    "ims": "Cuelga el usuario IMS"
  },
  "phaseShortLabels": [
    "Preparar pasarela",
    "Localizar usuario",
    "Negociar recursos",
    "Sonar",
    "Conversar"
  ],
  "actors": [
    {
      "id": "pstn",
      "label": "Red PSTN",
      "role": "Red de circuitos del llamante"
    },
    {
      "id": "mgw",
      "label": "IM-MGW",
      "role": "Conversión de medios TDM y RTP"
    },
    {
      "id": "mgcf",
      "label": "MGCF",
      "role": "Interconexión ISUP/SIP y control H.248"
    },
    {
      "id": "i",
      "label": "I-CSCF",
      "role": "Consulta al HSS para localizar el S-CSCF"
    },
    {
      "id": "s",
      "label": "Term S-CSCF",
      "role": "Control de sesión del abonado llamado"
    },
    {
      "id": "p",
      "label": "Term P-CSCF",
      "role": "Contacto SIP con el terminal llamado"
    },
    {
      "id": "ue",
      "label": "UE llamado",
      "role": "Terminal del abonado IMS"
    }
  ],
  "phases": [
    {
      "id": "gateway",
      "label": "IAM y preparación del IM-MGW"
    },
    {
      "id": "routing",
      "label": "Localización del abonado y primer intercambio SIP"
    },
    {
      "id": "resources",
      "label": "Selección de códec y recursos del acceso"
    },
    {
      "id": "ringing",
      "label": "Aviso al usuario y tono hacia PSTN"
    },
    {
      "id": "conversation",
      "label": "Respuesta y conversación"
    }
  ],
  "corrections": [
    "Página 1: las dos flechas de retorno desde IM-MGW están rotuladas ADD.req, pero su dirección y explicación corresponden a respuestas. Se muestran como ADD.resp.",
    "Página 1: la primera anotación de ADD mezcla la reserva IMS con una respuesta TDM. Esta adaptación sigue las terminaciones y el orden gráfico: TDM1 y después RTP1.",
    "Página 1: 100 Trying se describe como respuesta a P-CSCF aunque la flecha conecta I-CSCF con MGCF; se nombra el emisor y receptor de la flecha.",
    "Página 2: la activación PDP pertenece al terminal IMS llamado; el abonado PSTN utiliza circuitos y no activa un contexto PDP.",
    "Página 4: BYE finaliza la llamada; la indicación inglesa de que la inicia es una errata.",
    "Se conservan los saltos de control dibujados en el póster: I-CSCF participa en el encaminamiento inicial y en las respuestas 183 y 180; los mensajes posteriores del diálogo se resumen vía S-CSCF y P-CSCF."
  ],
  "setup": [
    {
      "phase": "gateway",
      "type": "message",
      "from": "pstn",
      "to": "mgcf",
      "label": "ISUP IAM",
      "params": "Identidad del circuito · número del usuario IMS",
      "note": "La llamada nace en la red de circuitos. IAM identifica el circuito y el destino; la señalización llega al MGCF a través de una pasarela de señalización, omitida como columna.",
      "page": 1,
      "protocol": "isup",
      "context": "none"
    },
    {
      "phase": "gateway",
      "type": "action",
      "from": "mgcf",
      "to": "mgcf",
      "label": "Seleccionar IM-MGW",
      "params": "Circuito indicado en IAM",
      "note": "El MGCF elige la pasarela de medios que atiende el circuito recibido desde PSTN.",
      "page": 1,
      "protocol": "action",
      "context": "none"
    },
    {
      "phase": "gateway",
      "type": "message",
      "from": "mgcf",
      "to": "mgw",
      "label": "H.248: ADD.req",
      "params": "Nuevo contexto · terminación del lado TDM",
      "note": "El MGCF pide incorporar el extremo de circuitos a un contexto nuevo. Seguimos el orden de las flechas y de las terminaciones del póster: primero TDM1 y después RTP1.",
      "page": 1,
      "protocol": "h248",
      "context": "none"
    },
    {
      "phase": "gateway",
      "type": "message",
      "from": "mgw",
      "to": "mgcf",
      "label": "H.248: ADD.resp",
      "params": "C1 · TDM1",
      "note": "La pasarela devuelve el contexto C1 y la terminación TDM1. En el PDF esta flecha de respuesta está rotulada ADD.req; aquí se corrige a ADD.resp.",
      "page": 1,
      "protocol": "h248",
      "context": "tdm"
    },
    {
      "phase": "gateway",
      "type": "message",
      "from": "mgcf",
      "to": "mgw",
      "label": "H.248: ADD.req",
      "params": "C1 · nueva terminación RTP · conexión inicial backward",
      "note": "Ahora se solicita el extremo IP dentro del mismo contexto. Se reservan los recursos RTP y se prepara la conexión inicial indicada en el póster; la conversación bidireccional llegará más adelante.",
      "page": 1,
      "protocol": "h248",
      "context": "tdm"
    },
    {
      "phase": "gateway",
      "type": "message",
      "from": "mgw",
      "to": "mgcf",
      "label": "H.248: ADD.resp",
      "params": "C1 · RTP1 · dirección IP y puerto de la pasarela",
      "note": "La respuesta confirma RTP1. C1 ya asocia el circuito TDM1 con el extremo RTP1. Esta segunda respuesta también aparece mal rotulada ADD.req en el PDF.",
      "page": 1,
      "protocol": "h248",
      "context": "both"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "mgcf",
      "to": "i",
      "label": "INVITE",
      "params": "Destino IMS · SDP con IP, puerto RTP y códecs del IM-MGW",
      "note": "El MGCF traduce el inicio de llamada a SIP. Envía al I-CSCF una oferta SDP que describe el extremo RTP de la pasarela, no un terminal SIP en PSTN.",
      "page": 1,
      "protocol": "sip",
      "context": "both"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "i",
      "to": "mgcf",
      "label": "100 Trying",
      "params": "Respuesta provisional al INVITE",
      "note": "El I-CSCF confirma al MGCF que está procesando la petición. Esto todavía no significa que el usuario haya contestado.",
      "page": 1,
      "protocol": "sip",
      "context": "both"
    },
    {
      "phase": "routing",
      "type": "action",
      "from": "i",
      "to": "i",
      "label": "Consultar HSS",
      "params": "Identificar el S-CSCF del usuario llamado",
      "note": "El I-CSCF consulta qué S-CSCF sirve al abonado IMS. HSS aparece como consulta local del diagrama y no como una columna adicional.",
      "page": 1,
      "protocol": "action",
      "context": "both"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "i",
      "to": "s",
      "label": "INVITE",
      "params": "S-CSCF del abonado identificado",
      "note": "Una vez localizada la función de servicio, el I-CSCF le entrega la solicitud de llamada.",
      "page": 1,
      "protocol": "sip",
      "context": "both"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "s",
      "to": "p",
      "label": "INVITE",
      "params": "Contacto registrado del UE · ruta hacia P-CSCF",
      "note": "El S-CSCF utiliza la información de registro del usuario para dirigir la llamada a su P-CSCF.",
      "page": 1,
      "protocol": "sip",
      "context": "both"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "p",
      "to": "ue",
      "label": "INVITE",
      "params": "Petición SIP y oferta SDP",
      "note": "El P-CSCF entrega al terminal IMS la llamada entrante y la propuesta de medios. La señalización llega por los nodos de control; el audio tendrá otro recorrido.",
      "page": 1,
      "protocol": "sip",
      "context": "both"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "s",
      "to": "i",
      "label": "100 Trying",
      "params": "Procesamiento del INVITE",
      "note": "El S-CSCF confirma el procesamiento al I-CSCF. Se conserva la posición de esta respuesta en el orden del póster.",
      "page": 1,
      "protocol": "sip",
      "context": "both"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "p",
      "to": "s",
      "label": "100 Trying",
      "params": "Procesamiento del INVITE",
      "note": "El P-CSCF confirma el procesamiento al S-CSCF. Estas respuestas son provisionales y no establecen la conversación.",
      "page": 1,
      "protocol": "sip",
      "context": "both"
    },
    {
      "phase": "routing",
      "type": "action",
      "from": "ue",
      "to": "ue",
      "label": "Preparar códecs comunes",
      "params": "Comparar capacidades del UE con la oferta SDP",
      "note": "El terminal llamado elimina de la oferta los códecs que no admite. Comunicará las opciones compatibles en la respuesta provisional.",
      "page": 1,
      "protocol": "action",
      "context": "both"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "ue",
      "to": "mgcf",
      "label": "183 Session Progress",
      "params": "SDP del UE · códecs comunes · condiciones de QoS",
      "note": "El terminal informa de que la sesión progresa y devuelve su propuesta de medios. La respuesta sigue el recorrido de retorno del INVITE a través de P-CSCF, S-CSCF e I-CSCF.",
      "page": 1,
      "protocol": "sip",
      "context": "both",
      "via": [
        "p",
        "s",
        "i"
      ]
    },
    {
      "phase": "resources",
      "type": "message",
      "from": "mgcf",
      "to": "mgw",
      "label": "H.248: MOD.req",
      "params": "C1 · RTP1 · IP y puerto remotos del UE · códec",
      "note": "El MGCF configura en la pasarela el destino RTP del terminal IMS y la selección de códec. Modifica recursos ya creados; no añade otra terminación.",
      "page": 2,
      "protocol": "h248",
      "context": "both"
    },
    {
      "phase": "resources",
      "type": "action",
      "from": "mgw",
      "to": "mgw",
      "label": "Seleccionar códec",
      "params": "Aplicar la configuración de RTP1",
      "note": "La pasarela fija el códec que utilizará para intercambiar audio RTP con el terminal IMS.",
      "page": 2,
      "protocol": "action",
      "context": "both"
    },
    {
      "phase": "resources",
      "type": "message",
      "from": "mgw",
      "to": "mgcf",
      "label": "H.248: MOD.resp",
      "params": "C1 · RTP1 · códec seleccionado",
      "note": "La pasarela confirma la configuración y comunica la selección final de códec al MGCF.",
      "page": 2,
      "protocol": "h248",
      "context": "both"
    },
    {
      "phase": "resources",
      "type": "message",
      "from": "mgcf",
      "to": "ue",
      "label": "PRACK",
      "params": "Confirmar 183 fiable · SDP y recursos del lado MGCF",
      "note": "PRACK reconoce la respuesta provisional fiable. En este escenario también comunica el códec y que los recursos del lado de interconexión están disponibles.",
      "page": 2,
      "protocol": "sip",
      "context": "both",
      "via": [
        "s",
        "p"
      ]
    },
    {
      "phase": "resources",
      "type": "message",
      "from": "ue",
      "to": "mgcf",
      "label": "200 OK (PRACK)",
      "params": "Respuesta a la petición PRACK",
      "note": "Este 200 OK confirma PRACK. El usuario llamado aún no ha respondido a la llamada.",
      "page": 2,
      "protocol": "sip",
      "context": "both",
      "via": [
        "p",
        "s"
      ]
    },
    {
      "phase": "resources",
      "type": "action",
      "from": "ue",
      "to": "ue",
      "label": "Iniciar activación PDP",
      "params": "Reservar recursos de acceso para los medios",
      "note": "El terminal comienza a reservar los recursos de su acceso de paquetes. Este contexto PDP pertenece al acceso y es distinto de C1 en el IM-MGW.",
      "page": 2,
      "protocol": "action",
      "context": "both"
    },
    {
      "phase": "resources",
      "type": "action",
      "from": "ue",
      "to": "ue",
      "label": "Completar activación PDP",
      "params": "Recursos de acceso disponibles",
      "note": "El acceso del terminal IMS ya dispone de los recursos necesarios para los medios. El extremo PSTN usa circuitos; no tiene un contexto PDP.",
      "page": 2,
      "protocol": "action",
      "context": "both"
    },
    {
      "phase": "ringing",
      "type": "action",
      "from": "ue",
      "to": "ue",
      "label": "Hacer sonar el terminal",
      "params": "Avisar al usuario IMS",
      "note": "Con los recursos preparados, el terminal avisa al destinatario de que tiene una llamada entrante.",
      "page": 2,
      "protocol": "action",
      "context": "both"
    },
    {
      "phase": "ringing",
      "type": "message",
      "from": "ue",
      "to": "mgcf",
      "label": "180 Ringing",
      "params": "El terminal IMS está avisando al usuario",
      "note": "El aviso de llamada llega al MGCF. En este póster, 180 también indica de forma implícita que se han satisfecho las condiciones de recursos del lado llamado.",
      "page": 2,
      "protocol": "sip",
      "context": "both",
      "via": [
        "p",
        "s",
        "i"
      ]
    },
    {
      "phase": "ringing",
      "type": "message",
      "from": "mgcf",
      "to": "ue",
      "label": "PRACK",
      "params": "Reconocer el 180 fiable del escenario",
      "note": "El MGCF reconoce la respuesta provisional fiable que anuncia el aviso. Se mantiene la ruta del diálogo a través de S-CSCF y P-CSCF.",
      "page": 2,
      "protocol": "sip",
      "context": "both",
      "via": [
        "s",
        "p"
      ]
    },
    {
      "phase": "ringing",
      "type": "message",
      "from": "ue",
      "to": "mgcf",
      "label": "200 OK (PRACK)",
      "params": "PRACK aceptado",
      "note": "El UE confirma esta segunda petición PRACK. Todavía no es la respuesta definitiva al INVITE.",
      "page": 2,
      "protocol": "sip",
      "context": "both",
      "via": [
        "p",
        "s"
      ]
    },
    {
      "phase": "ringing",
      "type": "message",
      "from": "mgcf",
      "to": "pstn",
      "label": "ISUP ACM",
      "params": "Información de progreso hacia PSTN",
      "note": "El MGCF comunica el progreso de la llamada a la red de circuitos. La siguiente interacción configura el tono que escuchará quien llama.",
      "page": 2,
      "protocol": "isup",
      "context": "both"
    },
    {
      "phase": "ringing",
      "type": "message",
      "from": "mgcf",
      "to": "mgw",
      "label": "H.248: MOD.req",
      "params": "C1 · TDM1 · Send TDM Tone",
      "note": "El MGCF ordena al IM-MGW generar el tono de llamada hacia el usuario PSTN.",
      "page": 2,
      "protocol": "h248",
      "context": "both"
    },
    {
      "phase": "ringing",
      "type": "action",
      "from": "mgw",
      "to": "mgw",
      "label": "Comenzar tono en TDM1",
      "params": "Generación de tono en la pasarela",
      "note": "La pasarela inicia el tono en el circuito TDM. El usuario llamado suena en IMS y el llamante escucha este tono desde la pasarela.",
      "page": 2,
      "protocol": "action",
      "context": "both"
    },
    {
      "phase": "ringing",
      "type": "message",
      "from": "mgw",
      "to": "pstn",
      "label": "Tono de llamada",
      "params": "Audio sobre el circuito TDM",
      "note": "En este escenario el tono lo genera el IM-MGW y viaja hacia PSTN. No atraviesa los servidores CSCF ni es todavía voz de los interlocutores.",
      "page": 2,
      "protocol": "media",
      "context": "both"
    },
    {
      "phase": "ringing",
      "type": "message",
      "from": "mgw",
      "to": "mgcf",
      "label": "H.248: MOD.resp",
      "params": "C1 · TDM1 · tono activado",
      "note": "El IM-MGW confirma al MGCF la operación de generación de tono.",
      "page": 2,
      "protocol": "h248",
      "context": "both"
    },
    {
      "phase": "conversation",
      "type": "action",
      "from": "ue",
      "to": "ue",
      "label": "Contestar la llamada",
      "params": "El usuario IMS acepta",
      "note": "El destinatario responde. Este acto desencadena la respuesta SIP definitiva al INVITE.",
      "page": 2,
      "protocol": "action",
      "context": "both"
    },
    {
      "phase": "conversation",
      "type": "message",
      "from": "ue",
      "to": "mgcf",
      "label": "200 OK (INVITE)",
      "params": "Respuesta definitiva: llamada aceptada",
      "note": "Este 200 OK sí responde al INVITE y anuncia que el usuario ha contestado. Se diferencia de los 200 OK anteriores que confirmaban PRACK.",
      "page": 2,
      "protocol": "sip",
      "context": "both",
      "via": [
        "p",
        "s"
      ]
    },
    {
      "phase": "conversation",
      "type": "message",
      "from": "mgcf",
      "to": "mgw",
      "label": "H.248: MOD.req",
      "params": "C1 · TDM1 · Stop TDM Tone",
      "note": "El MGCF ordena detener el tono que estaba oyendo el llamante PSTN.",
      "page": 2,
      "protocol": "h248",
      "context": "both"
    },
    {
      "phase": "conversation",
      "type": "action",
      "from": "mgw",
      "to": "mgw",
      "label": "Detener tono en TDM1",
      "params": "Fin del tono de llamada",
      "note": "El IM-MGW deja de inyectar el tono para dar paso al audio de la conversación.",
      "page": 2,
      "protocol": "action",
      "context": "both"
    },
    {
      "phase": "conversation",
      "type": "message",
      "from": "mgw",
      "to": "mgcf",
      "label": "H.248: MOD.resp",
      "params": "C1 · TDM1 · tono detenido",
      "note": "La pasarela confirma que el tono ya no se genera.",
      "page": 2,
      "protocol": "h248",
      "context": "both"
    },
    {
      "phase": "conversation",
      "type": "message",
      "from": "mgcf",
      "to": "mgw",
      "label": "H.248: MOD.req",
      "params": "C1 · RTP1 · conexión en ambos sentidos",
      "note": "El MGCF solicita que los extremos asociados permitan el paso bidireccional de los medios entre PSTN e IMS.",
      "page": 3,
      "protocol": "h248",
      "context": "both"
    },
    {
      "phase": "conversation",
      "type": "message",
      "from": "mgw",
      "to": "mgcf",
      "label": "H.248: MOD.resp",
      "params": "C1 · RTP1 · conexión bidireccional",
      "note": "La pasarela confirma la conexión de medios en ambos sentidos. Los recursos del contexto ya están configurados para la conversación.",
      "page": 3,
      "protocol": "h248",
      "context": "live"
    },
    {
      "phase": "conversation",
      "type": "message",
      "from": "mgcf",
      "to": "pstn",
      "label": "ISUP ANM",
      "params": "Indicación de respuesta a PSTN",
      "note": "ANM comunica a la red de circuitos que el destinatario ha contestado.",
      "page": 3,
      "protocol": "isup",
      "context": "live"
    },
    {
      "phase": "conversation",
      "type": "message",
      "from": "mgcf",
      "to": "ue",
      "label": "ACK",
      "params": "Confirmar el 200 OK del INVITE",
      "note": "El MGCF confirma la respuesta definitiva al INVITE. La sesión entra en conversación.",
      "page": 3,
      "protocol": "sip",
      "context": "live",
      "via": [
        "s",
        "p"
      ]
    },
    {
      "phase": "conversation",
      "type": "message",
      "from": "pstn",
      "to": "ue",
      "label": "Voz bidireccional",
      "params": "PSTN ⇄ PCM/TDM ⇄ IM-MGW ⇄ RTP ⇄ UE",
      "note": "El IM-MGW convierte entre el audio de circuitos y los paquetes RTP. La voz pasa por la pasarela de medios; MGCF, I-CSCF, S-CSCF y P-CSCF gestionan señalización.",
      "page": 3,
      "protocol": "media",
      "context": "live",
      "via": [
        "mgw"
      ],
      "bidirectional": true
    }
  ],
  "release": {
    "pstn": [
      {
        "phase": "release",
        "type": "message",
        "from": "pstn",
        "to": "mgcf",
        "label": "ISUP REL",
        "params": "PSTN solicita liberar la llamada",
        "note": "El cierre de este escenario lo inicia la red PSTN y llega al MGCF como REL.",
        "page": 3,
        "protocol": "isup",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "ue",
        "label": "BYE",
        "params": "Finalizar el diálogo SIP",
        "note": "El MGCF convierte la liberación de circuitos en una petición SIP BYE al terminal IMS.",
        "page": 3,
        "protocol": "sip",
        "context": "both",
        "via": [
          "s",
          "p"
        ]
      },
      {
        "phase": "release",
        "type": "action",
        "from": "ue",
        "to": "ue",
        "label": "Notificar fin de llamada",
        "params": "Aviso al usuario IMS",
        "note": "El terminal informa al usuario de que la llamada ha terminado.",
        "page": 3,
        "protocol": "action",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "ue",
        "to": "ue",
        "label": "Iniciar liberación PDP",
        "params": "Retirar recursos de acceso",
        "note": "El UE comienza a liberar los recursos de medios de su acceso. Este proceso es independiente de las terminaciones de C1.",
        "page": 3,
        "protocol": "action",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "mgw",
        "label": "H.248: SUB.req",
        "params": "C1 · TDM1",
        "note": "En el cierre iniciado desde PSTN, el póster retira primero la terminación TDM.",
        "page": 3,
        "protocol": "h248",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgw",
        "to": "mgcf",
        "label": "H.248: SUB.resp",
        "params": "C1 · TDM1 retirada",
        "note": "La pasarela confirma la retirada del extremo TDM. RTP1 sigue pendiente de liberar.",
        "page": 3,
        "protocol": "h248",
        "context": "rtp"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "mgw",
        "to": "mgw",
        "label": "Liberar terminación TDM",
        "params": "El circuito queda disponible",
        "note": "Termina la liberación del extremo de circuitos mostrado en el póster.",
        "page": 3,
        "protocol": "action",
        "context": "rtp"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "mgcf",
        "to": "mgcf",
        "label": "Solicitar liberación IMS",
        "params": "Preparar retirada de RTP1",
        "note": "El MGCF continúa la limpieza del contexto con el extremo de paquetes.",
        "page": 3,
        "protocol": "action",
        "context": "rtp"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "mgw",
        "label": "H.248: SUB.req",
        "params": "C1 · RTP1",
        "note": "El MGCF solicita retirar del contexto la terminación RTP del lado IMS.",
        "page": 3,
        "protocol": "h248",
        "context": "rtp"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgw",
        "to": "mgcf",
        "label": "H.248: SUB.resp",
        "params": "C1 · RTP1 retirada",
        "note": "El IM-MGW confirma la retirada de RTP1. C1 ya no contiene terminaciones de esta llamada.",
        "page": 3,
        "protocol": "h248",
        "context": "released"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "mgw",
        "to": "mgw",
        "label": "Liberar terminación IMS",
        "params": "Fin de los recursos de medios en C1",
        "note": "La pasarela completa la liberación del extremo IP; sus recursos pueden reutilizarse.",
        "page": 3,
        "protocol": "action",
        "context": "released"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "pstn",
        "label": "ISUP RLC",
        "params": "Liberación completa hacia PSTN",
        "note": "El MGCF confirma a PSTN que la liberación de la llamada ha finalizado.",
        "page": 3,
        "protocol": "isup",
        "context": "released"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "ue",
        "to": "ue",
        "label": "Completar liberación PDP",
        "params": "Recursos de acceso retirados",
        "note": "El UE concluye la liberación de su contexto PDP de medios. No debe confundirse con la liberación de C1.",
        "page": 3,
        "protocol": "action",
        "context": "released"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "ue",
        "to": "mgcf",
        "label": "200 OK (BYE)",
        "params": "Confirmar BYE",
        "note": "La respuesta SIP cierra la petición BYE que había enviado el MGCF.",
        "page": 3,
        "protocol": "sip",
        "context": "released",
        "via": [
          "p",
          "s"
        ]
      }
    ],
    "ims": [
      {
        "phase": "release",
        "type": "action",
        "from": "ue",
        "to": "ue",
        "label": "Colgar la llamada",
        "params": "El usuario IMS decide terminar",
        "note": "En esta variante el destinatario IMS inicia el cierre de la llamada.",
        "page": 4,
        "protocol": "action",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "ue",
        "to": "ue",
        "label": "Iniciar liberación PDP",
        "params": "Retirar recursos del acceso",
        "note": "El UE empieza a liberar los recursos de medios de su acceso de paquetes.",
        "page": 4,
        "protocol": "action",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "ue",
        "to": "mgcf",
        "label": "BYE",
        "params": "Solicitar fin del diálogo SIP",
        "note": "El terminal envía BYE al MGCF. BYE termina una sesión existente; la frase del PDF que habla de iniciar la llamada es una errata.",
        "page": 4,
        "protocol": "sip",
        "context": "both",
        "via": [
          "p",
          "s"
        ]
      },
      {
        "phase": "release",
        "type": "action",
        "from": "ue",
        "to": "ue",
        "label": "Completar liberación PDP",
        "params": "Recursos de acceso retirados",
        "note": "El póster sitúa aquí el fin de la liberación PDP. Las terminaciones del IM-MGW se retirarán mediante H.248.",
        "page": 4,
        "protocol": "action",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "ue",
        "label": "200 OK (BYE)",
        "params": "Aceptar la petición BYE",
        "note": "El MGCF confirma al terminal que ha recibido y aceptado el cierre del diálogo.",
        "page": 4,
        "protocol": "sip",
        "context": "both",
        "via": [
          "s",
          "p"
        ]
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "pstn",
        "label": "ISUP REL",
        "params": "Solicitar liberación del circuito",
        "note": "El MGCF comunica el fin de la llamada a la red PSTN.",
        "page": 4,
        "protocol": "isup",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "mgw",
        "label": "H.248: SUB.req",
        "params": "C1 · RTP1",
        "note": "En el cierre iniciado desde IMS, el póster retira primero la terminación RTP.",
        "page": 4,
        "protocol": "h248",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgw",
        "to": "mgcf",
        "label": "H.248: SUB.resp",
        "params": "C1 · RTP1 retirada",
        "note": "La pasarela confirma la retirada del extremo IP. TDM1 permanece pendiente de liberar.",
        "page": 4,
        "protocol": "h248",
        "context": "tdm"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "mgw",
        "to": "mgw",
        "label": "Liberar terminación IMS",
        "params": "Retirar los recursos RTP",
        "note": "Se completa la liberación del extremo de paquetes mostrado en el póster.",
        "page": 4,
        "protocol": "action",
        "context": "tdm"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "mgcf",
        "to": "mgcf",
        "label": "Solicitar liberación TDM",
        "params": "Preparar retirada de TDM1",
        "note": "El MGCF continúa con el extremo de circuitos del mismo contexto.",
        "page": 4,
        "protocol": "action",
        "context": "tdm"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "mgw",
        "label": "H.248: SUB.req",
        "params": "C1 · TDM1",
        "note": "El MGCF solicita retirar la terminación de circuitos que aún queda asociada a C1.",
        "page": 4,
        "protocol": "h248",
        "context": "tdm"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgw",
        "to": "mgcf",
        "label": "H.248: SUB.resp",
        "params": "C1 · TDM1 retirada",
        "note": "La pasarela confirma la retirada de TDM1. No quedan terminaciones de la llamada en el contexto.",
        "page": 4,
        "protocol": "h248",
        "context": "released"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "mgw",
        "to": "mgw",
        "label": "Liberar terminación TDM",
        "params": "Circuito disponible para reutilizar",
        "note": "El IM-MGW completa la liberación de los recursos de circuitos.",
        "page": 4,
        "protocol": "action",
        "context": "released"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "pstn",
        "to": "mgcf",
        "label": "ISUP RLC",
        "params": "PSTN confirma la liberación",
        "note": "La respuesta RLC llega desde PSTN y completa este escenario de cierre.",
        "page": 4,
        "protocol": "isup",
        "context": "released"
      }
    ]
  }
};
