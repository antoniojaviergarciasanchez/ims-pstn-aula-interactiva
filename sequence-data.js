// Secuencia didáctica basada en el póster EventHelix (2013), páginas 1–6.
// Los saltos SIP intermedios se indican con via; contexto PDP y C1 son recursos distintos.
window.SEQUENCE_DATA = {
  "actors": [
    {
      "id": "ue",
      "label": "UE llamante",
      "role": "Equipo del usuario IMS"
    },
    {
      "id": "p",
      "label": "Orig P-CSCF",
      "role": "Primer contacto SIP"
    },
    {
      "id": "s",
      "label": "Orig S-CSCF",
      "role": "Control y encaminamiento de sesión"
    },
    {
      "id": "bg",
      "label": "BGCF",
      "role": "Selección de salida a PSTN"
    },
    {
      "id": "mgcf",
      "label": "MGCF",
      "role": "Interconexión de señalización y control"
    },
    {
      "id": "mgw",
      "label": "IM-MGW",
      "role": "Pasarela que transporta la voz"
    },
    {
      "id": "pstn",
      "label": "Red PSTN",
      "role": "Red telefónica del destinatario"
    }
  ],
  "phases": [
    {
      "id": "routing",
      "label": "Encaminamiento vía BGCF"
    },
    {
      "id": "gateway",
      "label": "Preparación del IM-MGW"
    },
    {
      "id": "resources",
      "label": "Negociación y recursos del acceso"
    },
    {
      "id": "ringing",
      "label": "Aviso y tono de llamada"
    },
    {
      "id": "conversation",
      "label": "Respuesta y conversación"
    }
  ],
  "setup": [
    {
      "phase": "routing",
      "type": "action",
      "from": "ue",
      "to": "ue",
      "label": "Iniciar llamada",
      "params": "Número telefónico PSTN",
      "note": "El usuario marca el número del destinatario. El terminal ya está registrado en IMS en el escenario del póster.",
      "page": 1,
      "protocol": "action",
      "context": "none"
    },
    {
      "phase": "routing",
      "type": "action",
      "from": "ue",
      "to": "ue",
      "label": "Preparar lista de códecs",
      "params": "Capacidades de audio del terminal",
      "note": "El terminal identifica cómo puede codificar el audio. Esta información se ofrecerá al otro extremo mediante SDP.",
      "page": 1,
      "protocol": "action",
      "context": "none"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "ue",
      "to": "p",
      "label": "INVITE",
      "params": "Número llamado · SDP: códecs, IP y puerto RTP del UE",
      "note": "El UE solicita la llamada al P-CSCF. SDP describe dónde y cómo recibir audio; no contiene la conversación.",
      "page": 1,
      "protocol": "sip",
      "context": "none"
    },
    {
      "phase": "routing",
      "type": "action",
      "from": "p",
      "to": "p",
      "label": "Comprobar asociación IPsec",
      "params": "Asociación de seguridad del registro",
      "note": "El P-CSCF comprueba que el INVITE procede de la asociación de seguridad prevista en este escenario.",
      "page": 1,
      "protocol": "action",
      "context": "none"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "p",
      "to": "s",
      "label": "INVITE",
      "params": "Destino telefónico · oferta SDP",
      "note": "El P-CSCF reenvía la petición al S-CSCF encargado de la sesión del usuario.",
      "page": 1,
      "protocol": "sip",
      "context": "none"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "p",
      "to": "ue",
      "label": "100 Trying",
      "params": "Procesando INVITE",
      "note": "Esta respuesta provisional indica que se está procesando la petición. Todavía no informa de que el destinatario esté sonando.",
      "page": 1,
      "protocol": "sip",
      "context": "none"
    },
    {
      "phase": "routing",
      "type": "action",
      "from": "s",
      "to": "s",
      "label": "Analizar el destino",
      "params": "Resolución del número y política de encaminamiento",
      "note": "El póster muestra una búsqueda de destino SIP que no resuelve el número. La decisión de salir a PSTN depende del análisis y de la política de red; un fallo DNS aislado no basta para deducirlo.",
      "page": 1,
      "protocol": "action",
      "context": "none"
    },
    {
      "phase": "routing",
      "type": "action",
      "from": "s",
      "to": "s",
      "label": "Encaminar hacia el BGCF",
      "params": "Salida a la red de circuitos",
      "note": "En este caso, el S-CSCF determina que debe alcanzar el destino a través de la interconexión con PSTN.",
      "page": 1,
      "protocol": "action",
      "context": "none"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "s",
      "to": "bg",
      "label": "INVITE",
      "params": "Solicitud de salida a PSTN",
      "note": "El S-CSCF entrega la petición al BGCF, que selecciona la salida hacia la red de circuitos.",
      "page": 1,
      "protocol": "sip",
      "context": "none"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "s",
      "to": "p",
      "label": "100 Trying",
      "params": "Petición en curso",
      "note": "El S-CSCF confirma al P-CSCF que está procesando el INVITE. Los 100 Trying son respuestas de los saltos de señalización.",
      "page": 1,
      "protocol": "sip",
      "context": "none"
    },
    {
      "phase": "routing",
      "type": "action",
      "from": "bg",
      "to": "bg",
      "label": "Seleccionar MGCF",
      "params": "MGCF de la misma red en este ejemplo",
      "note": "El BGCF elige el MGCF que realizará la interconexión. En otros casos podría encaminar hacia un BGCF de otra red.",
      "page": 1,
      "protocol": "action",
      "context": "none"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "bg",
      "to": "mgcf",
      "label": "INVITE",
      "params": "Número PSTN · oferta SDP del UE",
      "note": "La petición llega al MGCF. Este elemento coordina SIP con ISUP y controla la pasarela mediante H.248.",
      "page": 1,
      "protocol": "sip",
      "context": "none"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "bg",
      "to": "s",
      "label": "100 Trying",
      "params": "Procesando la salida a PSTN",
      "note": "El BGCF informa al S-CSCF de que la petición sigue en curso; no se ha aceptado todavía la llamada.",
      "page": 1,
      "protocol": "sip",
      "context": "none"
    },
    {
      "phase": "routing",
      "type": "message",
      "from": "mgcf",
      "to": "bg",
      "label": "100 Trying",
      "params": "INVITE recibido por MGCF",
      "note": "El MGCF confirma que ha recibido la petición y comienza la preparación de recursos.",
      "page": 1,
      "protocol": "sip",
      "context": "none"
    },
    {
      "phase": "gateway",
      "type": "action",
      "from": "mgcf",
      "to": "mgcf",
      "label": "Seleccionar IM-MGW",
      "params": "Pasarela con circuitos hacia el destino",
      "note": "El MGCF selecciona una pasarela de medios apropiada según el SDP y la configuración de la interconexión.",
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
      "params": "Nuevo contexto · nueva terminación · SDP remoto del UE",
      "note": "ADD solicita incorporar un extremo de medios. Aquí se pide un contexto nuevo y una terminación RTP; aún se espera su asignación.",
      "page": 1,
      "protocol": "h248",
      "context": "none"
    },
    {
      "phase": "gateway",
      "type": "action",
      "from": "mgw",
      "to": "mgw",
      "label": "Preparar códecs comunes",
      "params": "Intersección de capacidades UE / IM-MGW",
      "note": "La pasarela identifica los códecs que puede utilizar con el terminal. La selección definitiva se concretará en la negociación representada más adelante.",
      "page": 1,
      "protocol": "action",
      "context": "none"
    },
    {
      "phase": "gateway",
      "type": "action",
      "from": "mgw",
      "to": "mgw",
      "label": "Reservar extremo RTP",
      "params": "Crear C1 / RTP1 · conexión inicial en un sentido",
      "note": "El IM-MGW reserva el recurso RTP y configura los parámetros remotos del terminal. El póster prepara inicialmente el paso de medios hacia el llamante.",
      "page": 1,
      "protocol": "action",
      "context": "rtp"
    },
    {
      "phase": "gateway",
      "type": "message",
      "from": "mgw",
      "to": "mgcf",
      "label": "H.248: ADD.resp",
      "params": "C1 · RTP1 · códecs comunes · IP y puerto locales",
      "note": "La respuesta confirma los recursos asignados. El MGCF ya conoce la dirección y el puerto de la pasarela que debe anunciar al terminal.",
      "page": 1,
      "protocol": "h248",
      "context": "rtp"
    },
    {
      "phase": "gateway",
      "type": "message",
      "from": "mgcf",
      "to": "ue",
      "label": "183 Session Progress",
      "params": "SDP: códecs comunes · IP y puerto del IM-MGW",
      "note": "El MGCF comunica progreso y parámetros de medios al UE por la ruta SIP. No significa que el destinatario haya contestado; se omite la cabecera Record-Route contradictoria del póster.",
      "page": 1,
      "protocol": "sip",
      "context": "rtp",
      "via": [
        "s",
        "p"
      ]
    },
    {
      "phase": "gateway",
      "type": "message",
      "from": "mgcf",
      "to": "mgw",
      "label": "H.248: ADD.req",
      "params": "Contexto C1 · terminación TDM1 · reservar circuito",
      "note": "El MGCF pide añadir el extremo de circuitos al mismo contexto C1. Así podrá relacionarse con el extremo RTP ya reservado.",
      "page": 1,
      "protocol": "h248",
      "context": "rtp"
    },
    {
      "phase": "gateway",
      "type": "action",
      "from": "mgw",
      "to": "mgw",
      "label": "Asociar RTP1 y TDM1",
      "params": "Dos terminaciones dentro de C1",
      "note": "El IM-MGW asigna el circuito y lo asocia con RTP1 mediante el contexto común. Compartir contexto permite conectar sus medios según la configuración.",
      "page": 1,
      "protocol": "action",
      "context": "both"
    },
    {
      "phase": "gateway",
      "type": "action",
      "from": "mgw",
      "to": "mgw",
      "label": "Configurar TDM en ambos sentidos",
      "params": "TDM Through Connection = both",
      "note": "El extremo TDM queda configurado como bidireccional. La conversación completa aún necesita los ajustes del lado RTP y la respuesta del destinatario.",
      "page": 1,
      "protocol": "action",
      "context": "both"
    },
    {
      "phase": "gateway",
      "type": "message",
      "from": "mgw",
      "to": "mgcf",
      "label": "H.248: ADD.resp",
      "params": "C1 · TDM1",
      "note": "La pasarela confirma la terminación del lado PSTN. El MGCF puede utilizar la información del circuito al iniciar la señalización telefónica.",
      "page": 1,
      "protocol": "h248",
      "context": "both"
    },
    {
      "phase": "gateway",
      "type": "message",
      "from": "mgcf",
      "to": "pstn",
      "label": "ISUP IAM",
      "params": "Número llamado · circuito seleccionado",
      "note": "IAM inicia el establecimiento en la red PSTN. ISUP transporta señalización; el audio utilizará el circuito reservado.",
      "page": 1,
      "protocol": "isup",
      "context": "both"
    },
    {
      "phase": "resources",
      "type": "action",
      "from": "ue",
      "to": "ue",
      "label": "Concretar el códec",
      "params": "A partir de las capacidades recibidas en 183",
      "note": "El terminal toma parte en la negociación del formato de audio. En este ejemplo se concreta la selección mediante el intercambio que acompaña a PRACK.",
      "page": 2,
      "protocol": "action",
      "context": "both"
    },
    {
      "phase": "resources",
      "type": "message",
      "from": "ue",
      "to": "mgcf",
      "label": "PRACK",
      "params": "Confirmación del 183 fiable · SDP del códec",
      "note": "PRACK confirma una respuesta provisional fiable. También puede llevar una oferta SDP; su función general no es únicamente seleccionar un códec.",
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
      "label": "Comenzar activación PDP",
      "params": "Preparación del acceso de medios",
      "note": "El póster muestra la activación del contexto PDP del acceso en paralelo con la negociación. Este contexto de datos es diferente de C1, que está dentro de la pasarela.",
      "page": 2,
      "protocol": "action",
      "context": "both"
    },
    {
      "phase": "resources",
      "type": "message",
      "from": "mgcf",
      "to": "mgw",
      "label": "H.248: MOD.req",
      "params": "C1 · RTP1 · códec seleccionado",
      "note": "MOD es la abreviatura usada en el póster para MODIFY. El MGCF actualiza las propiedades del extremo RTP con el códec negociado.",
      "page": 2,
      "protocol": "h248",
      "context": "both"
    },
    {
      "phase": "resources",
      "type": "action",
      "from": "mgw",
      "to": "mgw",
      "label": "Configurar recursos IMS",
      "params": "Aplicar parámetros del códec",
      "note": "La pasarela aplica los ajustes al extremo RTP existente. No crea una nueva terminación ni un contexto distinto.",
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
      "params": "C1 · RTP1",
      "note": "La respuesta confirma la modificación de RTP1. Se mantiene su asociación con TDM1 en el contexto C1.",
      "page": 2,
      "protocol": "h248",
      "context": "both"
    },
    {
      "phase": "resources",
      "type": "message",
      "from": "mgcf",
      "to": "ue",
      "label": "200 OK (PRACK)",
      "params": "Respuesta a PRACK · parámetros de medios",
      "note": "Este 200 OK acepta la petición PRACK. No debe confundirse con el 200 OK del INVITE, que llegará cuando se acepte la llamada.",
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
      "type": "action",
      "from": "ue",
      "to": "ue",
      "label": "Completar activación PDP",
      "params": "Acceso de medios preparado",
      "note": "Termina la preparación de recursos del acceso representado en el documento. El terminal puede comunicar ese avance al extremo de señalización.",
      "page": 2,
      "protocol": "action",
      "context": "both"
    },
    {
      "phase": "resources",
      "type": "message",
      "from": "ue",
      "to": "mgcf",
      "label": "UPDATE",
      "params": "Actualización de la preparación de recursos",
      "note": "UPDATE comunica el avance de la preparación del acceso antes de completar el establecimiento. No es una indicación de que el destinatario haya descolgado.",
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
      "type": "message",
      "from": "mgcf",
      "to": "ue",
      "label": "200 OK (UPDATE)",
      "params": "Actualización aceptada",
      "note": "El MGCF confirma la petición UPDATE. Cada respuesta 200 OK debe interpretarse junto con la petición a la que responde.",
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
      "from": "mgcf",
      "to": "pstn",
      "label": "ISUP COT",
      "params": "Solo si procede continuidad del circuito",
      "note": "En el escenario del póster, el MGCF envía COT según el procedimiento de continuidad del canal seleccionado. Este mensaje no es obligatorio en todas las llamadas.",
      "page": 2,
      "protocol": "isup",
      "context": "both"
    },
    {
      "phase": "ringing",
      "type": "message",
      "from": "pstn",
      "to": "mgcf",
      "label": "ISUP ACM",
      "params": "Dirección completa · abonado libre / aviso",
      "note": "En este caso, ACM informa de que se ha alcanzado al abonado y está siendo avisado. El destinatario todavía no ha aceptado la llamada.",
      "page": 2,
      "protocol": "isup",
      "context": "both"
    },
    {
      "phase": "ringing",
      "type": "message",
      "from": "mgcf",
      "to": "ue",
      "label": "180 Ringing",
      "params": "Indicación de aviso de llamada",
      "note": "El MGCF comunica al terminal IMS que el lado PSTN está avisando al destinatario. Es una respuesta provisional de SIP.",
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
      "from": "pstn",
      "to": "ue",
      "label": "RTP: Ring Back Tone",
      "params": "Tono de llamada desde PSTN, adaptado por IM-MGW",
      "note": "En este ejemplo, el tono llega desde PSTN y la pasarela lo convierte al transporte RTP. El audio temprano pasa por IM-MGW, no por los servidores SIP.",
      "page": 2,
      "protocol": "media",
      "context": "both",
      "via": [
        "mgw"
      ]
    },
    {
      "phase": "ringing",
      "type": "message",
      "from": "ue",
      "to": "mgcf",
      "label": "PRACK",
      "params": "Confirmación del 180 fiable",
      "note": "El terminal confirma el 180 Ringing fiable representado en el póster. PRACK se utiliza cuando está activo el mecanismo de respuestas provisionales fiables.",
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
      "to": "ue",
      "label": "200 OK (PRACK)",
      "params": "PRACK aceptado",
      "note": "El MGCF confirma esa petición PRACK. La llamada continúa esperando a que el destinatario responda.",
      "page": 2,
      "protocol": "sip",
      "context": "both",
      "via": [
        "s",
        "p"
      ]
    },
    {
      "phase": "conversation",
      "type": "message",
      "from": "pstn",
      "to": "mgcf",
      "label": "ISUP ANM",
      "params": "El destinatario ha respondido",
      "note": "ANM es Answer Message: comunica que el abonado PSTN ha contestado. El MGCF debe completar los ajustes de medios y la aceptación SIP.",
      "page": 2,
      "protocol": "isup",
      "context": "both"
    },
    {
      "phase": "conversation",
      "type": "message",
      "from": "mgcf",
      "to": "mgw",
      "label": "H.248: MOD.req",
      "params": "C1 · RTP1 · conexión bidireccional",
      "note": "El MGCF solicita habilitar el extremo RTP en ambos sentidos. Es una modificación de la terminación ya existente.",
      "page": 2,
      "protocol": "h248",
      "context": "both"
    },
    {
      "phase": "conversation",
      "type": "action",
      "from": "mgw",
      "to": "mgw",
      "label": "Habilitar RTP en ambos sentidos",
      "params": "IMS Through Connection = both",
      "note": "Se abre el paso bidireccional del lado IMS. El póster muestra a continuación la activación del procesamiento de voz TDM.",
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
      "params": "C1 · RTP1",
      "note": "La pasarela confirma el ajuste del extremo RTP solicitado por el MGCF.",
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
      "params": "C1 · TDM1 · procesamiento de voz",
      "note": "El MGCF solicita activar las funciones de procesamiento de voz del extremo de circuitos.",
      "page": 2,
      "protocol": "h248",
      "context": "both"
    },
    {
      "phase": "conversation",
      "type": "action",
      "from": "mgw",
      "to": "mgw",
      "label": "Activar procesamiento TDM",
      "params": "Función de procesamiento de voz activa",
      "note": "La pasarela termina de preparar el trayecto de medios para la conversación en ambos sentidos.",
      "page": 2,
      "protocol": "action",
      "context": "live"
    },
    {
      "phase": "conversation",
      "type": "message",
      "from": "mgw",
      "to": "mgcf",
      "label": "H.248: MOD.resp",
      "params": "C1 · TDM1",
      "note": "El IM-MGW confirma la activación solicitada. Ambos extremos quedan preparados para transportar la conversación.",
      "page": 2,
      "protocol": "h248",
      "context": "live"
    },
    {
      "phase": "conversation",
      "type": "message",
      "from": "mgcf",
      "to": "ue",
      "label": "200 OK (INVITE)",
      "params": "Respuesta final de aceptación de la llamada",
      "note": "Este 200 OK corresponde al INVITE inicial. En el flujo del póster se envía después de la respuesta del abonado y de los ajustes de la pasarela.",
      "page": 2,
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
      "from": "ue",
      "to": "mgcf",
      "label": "ACK",
      "params": "Confirmación del 200 OK de INVITE",
      "note": "El terminal confirma la aceptación con ACK. A diferencia de PRACK, este intercambio confirma la respuesta final exitosa del INVITE.",
      "page": 2,
      "protocol": "sip",
      "context": "live",
      "via": [
        "p",
        "s"
      ]
    },
    {
      "phase": "conversation",
      "type": "message",
      "from": "ue",
      "to": "pstn",
      "label": "RTP: Voice",
      "params": "Voz bidireccional · RTP / IM-MGW / TDM",
      "note": "La conversación pasa por la pasarela de medios, que adapta el transporte entre paquetes y circuitos. MGCF, BGCF y CSCF intervienen en el control, pero no transportan este audio.",
      "page": 2,
      "protocol": "media",
      "context": "live",
      "via": [
        "mgw"
      ],
      "bidirectional": true
    }
  ],
  "release": {
    "ims": [
      {
        "phase": "release",
        "type": "message",
        "from": "ue",
        "to": "mgcf",
        "label": "BYE",
        "params": "Cuelga el llamante IMS",
        "note": "El usuario IMS termina la conversación. Su terminal envía BYE hacia el MGCF por la ruta de señalización SIP.",
        "page": 2,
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
        "label": "Liberar contexto PDP de medios",
        "params": "Devolver recursos del acceso",
        "note": "El terminal libera el contexto de medios del acceso representado en el póster. Los recursos de C1 en la pasarela se liberarán mediante H.248.",
        "page": 2,
        "protocol": "action",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "ue",
        "label": "200 OK (BYE)",
        "params": "Cierre SIP aceptado",
        "note": "El MGCF confirma el BYE recibido. El cierre del lado PSTN y la devolución de recursos aún deben coordinarse.",
        "page": 2,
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
        "params": "Solicitar liberación en PSTN",
        "note": "El MGCF traduce el cierre hacia la red de circuitos mediante REL.",
        "page": 3,
        "protocol": "isup",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "mgcf",
        "to": "mgcf",
        "label": "Liberar terminación IMS",
        "params": "Retirar RTP1 de C1",
        "note": "El control prepara la liberación del recurso de paquetes utilizado por esta llamada.",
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
        "params": "C1 · RTP1",
        "note": "SUB es la abreviatura del póster para SUBTRACT. El MGCF pide retirar la terminación RTP1 del contexto de esta llamada.",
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
        "params": "RTP1 retirada de C1",
        "note": "Se confirma la liberación del recurso RTP efímero. El contexto todavía conserva la terminación TDM1 hasta que se retire también.",
        "page": 3,
        "protocol": "h248",
        "context": "tdm"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "mgcf",
        "to": "mgcf",
        "label": "Liberar terminación TDM",
        "params": "Retirar TDM1 de C1",
        "note": "Solo queda el extremo de circuitos en el contexto. El MGCF solicita devolverlo también.",
        "page": 3,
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
        "note": "El MGCF pide retirar TDM1 de C1. Liberar su uso en la llamada no destruye el puerto físico del circuito.",
        "page": 3,
        "protocol": "h248",
        "context": "tdm"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgw",
        "to": "mgcf",
        "label": "H.248: SUB.resp",
        "params": "TDM1 liberada · C1 vacío",
        "note": "La terminación física vuelve al contexto nulo y queda disponible para reutilizarse. C1 deja de existir al quedar sin terminaciones.",
        "page": 3,
        "protocol": "h248",
        "context": "released"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "pstn",
        "to": "mgcf",
        "label": "ISUP RLC",
        "params": "Liberación PSTN completada",
        "note": "La red PSTN confirma la liberación con RLC. La sesión SIP y los recursos de la pasarela también han quedado cerrados.",
        "page": 3,
        "protocol": "isup",
        "context": "released"
      }
    ],
    "pstn": [
      {
        "phase": "release",
        "type": "message",
        "from": "pstn",
        "to": "mgcf",
        "label": "ISUP REL",
        "params": "Cuelga el abonado PSTN",
        "note": "La red telefónica inicia la liberación. El MGCF recibe REL y debe comunicar el cierre al extremo IMS.",
        "page": 4,
        "protocol": "isup",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "ue",
        "label": "BYE",
        "params": "Cerrar el tramo IMS",
        "note": "El MGCF envía BYE hacia el terminal del llamante por la ruta SIP.",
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
        "type": "action",
        "from": "mgcf",
        "to": "mgcf",
        "label": "Liberar terminación IMS",
        "params": "Retirar RTP1 de C1",
        "note": "El MGCF prepara la devolución del recurso RTP reservado para la llamada.",
        "page": 4,
        "protocol": "action",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "mgw",
        "label": "H.248: SUB.req",
        "params": "C1 · RTP1",
        "note": "SUB es la abreviatura del póster para SUBTRACT. El MGCF pide retirar la terminación RTP1 del contexto de esta llamada.",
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
        "params": "RTP1 retirada de C1",
        "note": "Se confirma la liberación del recurso RTP efímero. El contexto todavía conserva la terminación TDM1 hasta que se retire también.",
        "page": 4,
        "protocol": "h248",
        "context": "tdm"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "mgcf",
        "to": "mgcf",
        "label": "Liberar terminación TDM",
        "params": "Retirar TDM1 de C1",
        "note": "Se libera también la asociación del circuito PSTN con el contexto de esta llamada.",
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
        "note": "El MGCF pide retirar TDM1 de C1. Liberar su uso en la llamada no destruye el puerto físico del circuito.",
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
        "params": "TDM1 liberada · C1 vacío",
        "note": "La terminación física vuelve al contexto nulo y queda disponible para reutilizarse. C1 deja de existir al quedar sin terminaciones.",
        "page": 4,
        "protocol": "h248",
        "context": "released"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "pstn",
        "label": "ISUP RLC",
        "params": "Confirmar liberación a PSTN",
        "note": "Como PSTN inició REL, el MGCF devuelve RLC en este sentido. El póster lo sitúa después de retirar ambas terminaciones.",
        "page": 4,
        "protocol": "isup",
        "context": "released"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "ue",
        "to": "ue",
        "label": "Liberar contexto PDP de medios",
        "params": "Devolver recursos del acceso",
        "note": "El terminal IMS libera los recursos del acceso asociados al audio de esta sesión.",
        "page": 4,
        "protocol": "action",
        "context": "released"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "ue",
        "to": "mgcf",
        "label": "200 OK (BYE)",
        "params": "Confirmación del BYE recibido",
        "note": "El UE confirma el BYE que originó el MGCF. Quedan terminados los tramos SIP y PSTN.",
        "page": 4,
        "protocol": "sip",
        "context": "released",
        "via": [
          "p",
          "s"
        ]
      }
    ],
    "network": [
      {
        "phase": "release",
        "type": "message",
        "from": "s",
        "to": "ue",
        "label": "BYE",
        "params": "La red IMS inicia el cierre hacia UE",
        "note": "En esta variante del póster, el S-CSCF inicia la liberación. Envía una petición BYE hacia el usuario IMS.",
        "page": 5,
        "protocol": "sip",
        "context": "both",
        "via": [
          "p"
        ]
      },
      {
        "phase": "release",
        "type": "message",
        "from": "s",
        "to": "mgcf",
        "label": "BYE",
        "params": "La red IMS inicia el cierre hacia MGCF",
        "note": "El S-CSCF envía otra petición BYE hacia el MGCF para terminar el otro lado de la sesión.",
        "page": 5,
        "protocol": "sip",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "ue",
        "to": "ue",
        "label": "Liberar contexto PDP de medios",
        "params": "Devolver recursos del acceso",
        "note": "El terminal libera el recurso de medios de su acceso tras el cierre iniciado por la red IMS.",
        "page": 5,
        "protocol": "action",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "ue",
        "to": "s",
        "label": "200 OK (BYE)",
        "params": "El UE confirma su BYE",
        "note": "El usuario IMS responde a la petición de cierre que recibió desde el S-CSCF.",
        "page": 5,
        "protocol": "sip",
        "context": "both",
        "via": [
          "p"
        ]
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "s",
        "label": "200 OK (BYE)",
        "params": "El MGCF confirma su BYE",
        "note": "El MGCF confirma la petición enviada hacia su lado. Son respuestas a dos peticiones BYE distintas.",
        "page": 5,
        "protocol": "sip",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "pstn",
        "label": "ISUP REL",
        "params": "Solicitar liberación del circuito",
        "note": "El MGCF extiende el cierre a PSTN mediante un mensaje REL.",
        "page": 5,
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
        "note": "SUB es la abreviatura del póster para SUBTRACT. El MGCF pide retirar la terminación RTP1 del contexto de esta llamada.",
        "page": 5,
        "protocol": "h248",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgw",
        "to": "mgcf",
        "label": "H.248: SUB.resp",
        "params": "RTP1 retirada de C1",
        "note": "Se confirma la liberación del recurso RTP efímero. El contexto todavía conserva la terminación TDM1 hasta que se retire también.",
        "page": 5,
        "protocol": "h248",
        "context": "tdm"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "mgw",
        "label": "H.248: SUB.req",
        "params": "C1 · TDM1",
        "note": "El MGCF pide retirar TDM1 de C1. Liberar su uso en la llamada no destruye el puerto físico del circuito.",
        "page": 5,
        "protocol": "h248",
        "context": "tdm"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgw",
        "to": "mgcf",
        "label": "H.248: SUB.resp",
        "params": "TDM1 liberada · C1 vacío",
        "note": "La terminación física vuelve al contexto nulo y queda disponible para reutilizarse. C1 deja de existir al quedar sin terminaciones.",
        "page": 5,
        "protocol": "h248",
        "context": "released"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "pstn",
        "to": "mgcf",
        "label": "ISUP RLC",
        "params": "Liberación PSTN completada",
        "note": "PSTN confirma el REL iniciado por el MGCF. El contexto de la pasarela ya ha quedado liberado.",
        "page": 5,
        "protocol": "isup",
        "context": "released"
      }
    ],
    "mgcf": [
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "ue",
        "label": "BYE",
        "params": "El MGCF inicia el cierre IMS",
        "note": "El propio MGCF decide terminar la llamada y comunica el cierre al terminal mediante BYE.",
        "page": 6,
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
        "params": "El MGCF inicia el cierre PSTN",
        "note": "El MGCF solicita la liberación del lado de circuitos mediante ISUP REL.",
        "page": 6,
        "protocol": "isup",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "mgcf",
        "to": "mgcf",
        "label": "Liberar terminación IMS",
        "params": "Retirar RTP1 de C1",
        "note": "El MGCF prepara la devolución del extremo RTP reservado en la pasarela.",
        "page": 6,
        "protocol": "action",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgcf",
        "to": "mgw",
        "label": "H.248: SUB.req",
        "params": "C1 · RTP1",
        "note": "SUB es la abreviatura del póster para SUBTRACT. El MGCF pide retirar la terminación RTP1 del contexto de esta llamada.",
        "page": 6,
        "protocol": "h248",
        "context": "both"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgw",
        "to": "mgcf",
        "label": "H.248: SUB.resp",
        "params": "RTP1 retirada de C1",
        "note": "Se confirma la liberación del recurso RTP efímero. El contexto todavía conserva la terminación TDM1 hasta que se retire también.",
        "page": 6,
        "protocol": "h248",
        "context": "tdm"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "mgcf",
        "to": "mgcf",
        "label": "Liberar terminación TDM",
        "params": "Retirar TDM1 de C1",
        "note": "Después solicita liberar la asociación del extremo de circuitos con esta llamada.",
        "page": 6,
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
        "note": "El MGCF pide retirar TDM1 de C1. Liberar su uso en la llamada no destruye el puerto físico del circuito.",
        "page": 6,
        "protocol": "h248",
        "context": "tdm"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "mgw",
        "to": "mgcf",
        "label": "H.248: SUB.resp",
        "params": "TDM1 liberada · C1 vacío",
        "note": "La terminación física vuelve al contexto nulo y queda disponible para reutilizarse. C1 deja de existir al quedar sin terminaciones.",
        "page": 6,
        "protocol": "h248",
        "context": "released"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "pstn",
        "to": "mgcf",
        "label": "ISUP RLC",
        "params": "PSTN confirma la liberación",
        "note": "La red de circuitos confirma el REL con RLC. Los recursos H.248 ya están disponibles.",
        "page": 6,
        "protocol": "isup",
        "context": "released"
      },
      {
        "phase": "release",
        "type": "action",
        "from": "ue",
        "to": "ue",
        "label": "Liberar contexto PDP de medios",
        "params": "Devolver recursos del acceso",
        "note": "El UE libera los recursos de audio del acceso representado en el documento.",
        "page": 6,
        "protocol": "action",
        "context": "released"
      },
      {
        "phase": "release",
        "type": "message",
        "from": "ue",
        "to": "mgcf",
        "label": "200 OK (BYE)",
        "params": "El UE confirma la liberación",
        "note": "El terminal confirma el BYE recibido del MGCF. El póster sitúa este acuse al final de la variante.",
        "page": 6,
        "protocol": "sip",
        "context": "released",
        "via": [
          "p",
          "s"
        ]
      }
    ]
  }
};
