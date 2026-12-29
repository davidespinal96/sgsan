# Diseño de casos de prueba — SGSAN

**Proyecto:** Sistema de Gestión de Solicitudes de Asignación de Nomenclatura (SGSAN)
**Entidad:** Alcaldía Municipal de Macondo · **Dependencia:** Secretaría de Planeación
**Versión:** 1.0 · **Estado:** diseño; ningún caso se ha ejecutado

## 1. Alcance y criterios

Se diseñaron 24 casos trazados a RF-001–RF-020 y a los requisitos no funcionales RNF-002, RNF-004, RNF-005 y RNF-006. Los criterios se basan en Documento_Requisitos.md, sus historias de usuario y reglas RN-01–RN-10, el flujograma, el modelo relacional y el comportamiento descrito del prototipo.

El estado inicial de ejecución es **No ejecutado**, salvo los casos bloqueados por reglas pendientes o por requerir un backend. El diseño no implica que se haya probado la interfaz. Cada criterio que añade comportamiento no definido por la fuente se identifica como **propuesta pendiente de validación**.

### Convenciones

- **Alta / Media / Baja:** prioridad de prueba derivada de la prioridad del requisito y el impacto del flujo.
- **Pendiente de definición:** no ejecutar como criterio de aceptación hasta que Planeación apruebe la regla faltante.
- **No ejecutable en prototipo:** requiere identidad, persistencia o servicios de backend ausentes en la demostración.
- Los nombres de personas, documentos, predios y radicados usados son ficticios.

## 2. Resumen de cobertura

| Requisito | Casos asociados | Observación |
|---|---|---|
| RF-001 | CP-001 | Información del trámite y notas de vigencia. |
| RF-002 | CP-002, CP-003, CP-004 | Formato de identificación queda pendiente; correo se valida si se informa. |
| RF-003 | CP-002 | Campos prediales obligatorios y adicionales opcionales. |
| RF-004 | CP-007 | Aceptación previa; en prototipo el aviso solo es demostrativo. |
| RF-005 | CP-005, CP-006, CP-007 | Carga conserva nombres; los formatos de producción se deben aprobar. |
| RF-006 | CP-002, CP-003, CP-005, CP-006, CP-011 | Integridad del formulario, adjuntos y corrección. |
| RF-007 | CP-007, CP-008 | Aprobación/rechazo simulados; sin pasarela bancaria. |
| RF-008 | CP-005, CP-007, CP-008, CP-009 | Radicación y reglas propuestas de idempotencia. |
| RF-009 | CP-007 | Comprobante y plazo indicado con salvedad. |
| RF-010 | CP-018, CP-019 | Consulta de existente/inexistente; verificación de identidad no implementada en demo. |
| RF-011 | CP-010 | Bandeja del Técnico. |
| RF-012 | CP-010, CP-011 | Devolución y respuesta de subsanación. |
| RF-013 | CP-012 | Brecha: prototipo no registra concepto inicial por separado. |
| RF-014 | CP-013 | Brecha: prototipo no tiene campos estructurados para la verificación técnica. |
| RF-015 | CP-014 | Concepto desfavorable se eleva a decisión humana. |
| RF-016 | CP-014, CP-015, CP-016 | Decisión motivada del Secretario, aprobación o rechazo. |
| RF-017 | CP-015, CP-017 | Recepción/archivo en modo demostrativo. |
| RF-018 | CP-016, CP-017, CP-020, CP-021 | Disponibilidad, bloqueo en estados previos y descarga simulada. |
| RF-019 | CP-010, CP-011, CP-012, CP-013, CP-014, CP-015, CP-016, CP-017, CP-018, CP-023 | Historial funcional y requerimiento de integridad productiva. |
| RF-020 | CP-022 | Acceso por rol requiere backend; selector de perfil no prueba autorización. |
| RNF-002 | CP-024 | Prueba manual de teclado y adaptación pendiente. |
| RNF-004 | CP-022 | Seguridad de sesión/transporte requiere ambiente real. |
| RNF-005 | CP-023 | Historial inmutable requiere almacenamiento/control real. |
| RNF-006 | CP-001, CP-024 | Compatibilidad y layout requieren prueba en navegadores objetivo. |

## 3. Casos de prueba

### CP-001 — Consulta de información del trámite

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-001 |
| Objetivo | Comprobar que la vista informa entidad, dependencia, documentos, costo/canal narrados y plazo con sus salvedades. |
| Prioridad | Media |
| Precondiciones | Aplicación iniciada; sin requisitos de cuenta. |
| Datos de prueba | Entidad: Alcaldía Municipal de Macondo; dependencia: Secretaría de Planeación. |
| Tipo de prueba | Funcional positiva |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | El monto, canal y término son datos del caso técnico; deben validarse antes de producción. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Abrir Inicio. | Se muestran el nombre del trámite, dependencia y aviso de demostración. |
| 2 | Abrir El trámite. | Se visualizan licencia de construcción, comprobante de pago, $18.442, Banco de Bogotá y diez días hábiles con advertencia de validación. |
| 3 | Inspeccionar el texto sobre el pago. | Se aclara que el pago web es simulado y que la tarifa/canal requieren confirmación institucional. |

**Resultado esperado final:** La información necesaria para iniciar se presenta sin afirmar vigencia normativa o bancaria no validada.

### CP-002 — Validación de campos requeridos vacíos

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-002, RF-003, RF-006 |
| Objetivo | Verificar que la solicitud no pase a la siguiente etapa si faltan datos personales o de predio exigidos por las definiciones previas. |
| Prioridad | Alta |
| Precondiciones | Abrir Iniciar solicitud en una sesión nueva. |
| Datos de prueba | Dejar nombre y número de documento vacíos; luego probar dirección, barrio o número predial vacíos. |
| Tipo de prueba | Funcional negativa y positiva |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | El prototipo muestra validación en la interfaz. El borrador no se persiste tras cerrar la página; persistencia de borradores requiere validación del alcance. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Con los campos personales vacíos, pulsar Continuar. | Se muestra mensaje indicando que nombre y número de documento son necesarios; no se avanza. |
| 2 | Completar esos campos y dejar vacía la dirección, barrio o número predial. | El formulario marca el grupo incompleto mediante mensaje comprensible. |
| 3 | Completar los campos requeridos y dejar correo, teléfono, descripción y datos adicionales del predio vacíos. | La validación permite avanzar; no impone como obligatorios los datos cuya obligatoriedad no está definida. |

**Resultado esperado final:** Solo los campos establecidos como requeridos bloquean el avance; no se genera radicado en esta fase.

### CP-003 — Correo opcional con formato inválido

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-002, RF-006 |
| Objetivo | Comprobar la validación de formato si se informa correo, sin convertirlo en obligatorio. |
| Prioridad | Media |
| Precondiciones | Vista de datos del solicitante abierta. |
| Datos de prueba | Nombre: Camila Rojas; documento: 12345678; correo: camila@invalido. |
| Tipo de prueba | Funcional negativa y positiva |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | Validación sintáctica de correo es decisión de diseño del prototipo; validar la regla final con la entidad. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Ingresar los datos y correo inválido. | El campo conserva el valor ingresado. |
| 2 | Pulsar Continuar. | Se muestra mensaje que pide revisar el formato del correo; no se avanza. |
| 3 | Borrar el correo y pulsar Continuar. | La validación permite avanzar porque el correo no está confirmado como obligatorio. |

**Resultado esperado final:** Un correo informado debe tener formato sintáctico aceptable; dejarlo vacío no bloquea mientras su obligatoriedad siga pendiente.

### CP-004 — Formato de identificación no definido

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-002, RF-006 |
| Objetivo | Acordar y verificar reglas de formato para tipo/número de identificación sin rechazar valores por una regla inventada. |
| Prioridad | Media |
| Precondiciones | Regla institucional de formatos pendiente. |
| Datos de prueba | Probar número alfanumérico, caracteres separadores y longitud límite una vez que la entidad defina tipos admitidos. |
| Tipo de prueba | Funcional negativa/positiva · pendiente de regla |
| Estado inicial de ejecución | Pendiente de definición |
| Observaciones | Hueco de especificación: el PDF/requisitos no definen expresiones ni longitudes; el prototipo solo exige que el campo no esté vacío. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Solicitar a Planeación el catálogo de tipos, caracteres y longitudes válidos. | Se obtiene una regla aprobada y versionada; si no existe, el caso queda bloqueado para aceptación. |
| 2 | Ejecutar datos inválidos conforme al catálogo aprobado. | El sistema muestra qué formato es inválido y conserva los datos válidos restantes. |
| 3 | Ejecutar un identificador válido por cada tipo admitido. | El sistema permite continuar y conserva tipo y número sin normalización destructiva. |

**Resultado esperado final:** La validación se acepta solo contra formatos aprobados; no se asume que todo documento sea numérico ni una longitud fija.

### CP-005 — Documentos obligatorios faltantes

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-005, RF-006, RF-008 |
| Objetivo | Verificar que no se llegue a pago/radicación cuando falta licencia o comprobante de pago. |
| Prioridad | Alta |
| Precondiciones | Completar datos personales y del predio y aceptar tratamiento; paso Documentos abierto. |
| Datos de prueba | Adjuntar licencia solamente; repetir dejando solo comprobante. |
| Tipo de prueba | Funcional negativa y positiva |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | En el prototipo solo se almacena el nombre del archivo; no se analiza legibilidad real ni se sube el contenido. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Adjuntar licencia y omitir comprobante. | El sistema indica que falta el comprobante y no avanza. |
| 2 | Adjuntar comprobante y omitir licencia. | El sistema indica que falta la licencia y no avanza. |
| 3 | Adjuntar ambos soportes. | El sistema permite avanzar al consentimiento/pago según la secuencia. |

**Resultado esperado final:** Ambos documentos descritos en RN-01 deben estar presentes antes de radicar.

### CP-006 — Carga de documento con extensión no permitida por el prototipo

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-005, RF-006 |
| Objetivo | Probar el rechazo de formato de archivo en la simulación y señalar que formatos oficiales siguen pendientes. |
| Prioridad | Media |
| Precondiciones | Paso de documentos abierto en el prototipo. |
| Datos de prueba | Archivo de texto con extensión .exe; archivo permitido de prueba con extensión .pdf. |
| Tipo de prueba | Funcional negativa y positiva |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | PDF/PNG/JPG y 5 MB son límites de demostración, no reglas institucionales aprobadas. Probar archivo con MIME engañoso queda para backend seguro. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Seleccionar el archivo .exe como licencia. | El prototipo muestra error de tipo y no lo registra como adjunto. |
| 2 | Seleccionar un PDF menor a 5 MB. | El nombre del archivo se muestra como adjunto simulado. |
| 3 | Revisar el aviso del componente. | Se informa que el contenido no sale de la sesión y no se conserva. |

**Resultado esperado final:** La validación demostrativa rechaza extensión no admitida; los MIME, tamaños y formatos oficiales se mantienen configurables y pendientes de aprobación.

### CP-007 — Radicación completa con pago simulado aprobado

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-004, RF-005, RF-007, RF-008, RF-009 |
| Objetivo | Recorrer el flujo ciudadano completo y comprobar creación/confirmación de un radicado ficticio. |
| Prioridad | Alta |
| Precondiciones | Prototipo en Inicio; localStorage habilitado. |
| Datos de prueba | Solicitante ficticio: Ana Demo, CC 90000001; predio Calle 1 # 2-03, Centro, predial DEMO-001; adjuntos licencia.pdf y pago.pdf; aceptar aviso; pago aprobado. |
| Tipo de prueba | Flujo funcional positivo end-to-end |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | El radicado y la confirmación son simulados; vigencia de valor/plazo y mecanismo real de confirmación pendientes. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Ingresar datos personales y del predio. | Los campos obligatorios aceptan los datos y los opcionales pueden quedar vacíos. |
| 2 | Adjuntar licencia y recibo de prueba. | Se ven ambos nombres y se advierte que la carga es simulada. |
| 3 | Aceptar el aviso de tratamiento de demostración. | Se habilita continuar; se indica que no sustituye política oficial. |
| 4 | Elegir pago aprobado y confirmar. | Se presenta radicado NOM-2026-… único, estado Radicada, fecha y datos resumidos. |
| 5 | Consultar la solicitud recién creada. | El estado e historial aparecen en la vista de seguimiento y persisten al recargar el mismo navegador. |

**Resultado esperado final:** Se registra localmente una solicitud ficticia con estado inicial RADICADA y radicado, sin conectarse a pasarela ni backend.

### CP-008 — Pago simulado rechazado no genera radicado

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-007, RF-008 |
| Objetivo | Comprobar la ruta de error del pago sin crear solicitud radicada. |
| Prioridad | Alta |
| Precondiciones | Completar datos, adjuntos y aceptación; llegar a la simulación de pago. |
| Datos de prueba | Datos ficticios completos; opción Simular pago rechazado. |
| Tipo de prueba | Funcional negativa y recuperación |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | No hay transacción bancaria real; la prueba verifica solamente lógica demostrativa. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Elegir resultado rechazado. | La opción queda seleccionada y claramente identificada como demostración. |
| 2 | Confirmar el pago de demostración. | Se muestra mensaje de rechazo y se mantiene el usuario en el paso de pago. |
| 3 | Revisar solicitudes de seguimiento. | No aparece un radicado nuevo para el intento rechazado. |
| 4 | Cambiar a aprobado y reintentar. | Se genera un radicado ficticio una sola vez al completar el flujo. |

**Resultado esperado final:** El rechazo no genera radicado; la persona puede reintentar con pago aprobado.

### CP-009 — Doble envío consecutivo de solicitud

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-008, RF-019 |
| Objetivo | Definir y comprobar idempotencia frente a doble clic/reenvío de una confirmación. |
| Prioridad | Alta |
| Precondiciones | Requisitos completos y confirmación de pago disponible en ambiente de integración. |
| Datos de prueba | Mismo borrador y mismo identificador de transacción; dos envíos consecutivos. |
| Tipo de prueba | Integración · robustez · propuesta |
| Estado inicial de ejecución | Pendiente de regla |
| Observaciones | RF-008 pide radicado único, pero no define idempotencia. El prototipo sale de la pantalla tras radicar; no sustituye prueba concurrente backend. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Enviar dos veces la misma solicitud dentro de una ventana breve. | La solución productiva debería aceptar una sola operación lógica o responder con el mismo radicado. |
| 2 | Consultar solicitudes creadas e historial. | Debe existir un único radicado para ese envío y una traza del evento duplicado sin duplicar el expediente. |

**Resultado esperado final:** Un doble envío del mismo intento no crea dos solicitudes; definir clave de idempotencia y ventana antes de aceptar.

### CP-010 — Técnico devuelve solicitud para subsanación

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-011, RF-012, RF-019 |
| Objetivo | Verificar revisión documental, observación, cambio de estado e historial de devolución. |
| Prioridad | Alta |
| Precondiciones | En vista Funcionarios, perfil Técnico; caso ficticio RADICADA seleccionado. |
| Datos de prueba | Observación: La copia de la licencia no permite leer el número del acto; adjunte una copia legible. |
| Tipo de prueba | Funcional positiva de flujo alternativo |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | Conservar radicado en subsanación es decisión de diseño propuesta; debe confirmarse con el procedimiento institucional. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Abrir detalle y comprobar solicitante, predio y adjuntos. | Se presenta expediente ficticio con radicado y metadatos de documentos. |
| 2 | Registrar observación concreta y solicitar subsanación. | La solicitud cambia a SUBSANACION_SOLICITADA y se conserva el mismo radicado. |
| 3 | Consultar historial. | Aparece actor Técnico, fecha, nuevo estado y observación. |
| 4 | Consultar la solicitud como ciudadano. | Se visualiza la observación y el control para adjuntar corrección. |

**Resultado esperado final:** La devolución se registra con motivo y mantiene el radicado, conforme a la ruta propuesta.

### CP-011 — Ciudadano responde a una subsanación

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-006, RF-012, RF-019 |
| Objetivo | Comprobar que se pueda adjuntar corrección y retornar la solicitud al flujo conservando trazabilidad. |
| Prioridad | Alta |
| Precondiciones | Caso en SUBSANACION_SOLICITADA; observación legible; vista de seguimiento. |
| Datos de prueba | correccion_licencia.pdf (nombre ficticio). |
| Tipo de prueba | Funcional positiva y negativa |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | El prototipo vuelve a RADICADA; debe validarse si la etiqueta/retorno correcto es EN_REVISION_DOCUMENTAL u otro estado. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Consultar el radicado devuelto. | Se muestra estado y observación registrada por el Técnico. |
| 2 | Intentar enviar sin archivo. | Se solicita seleccionar un archivo; el estado no cambia. |
| 3 | Seleccionar un archivo de corrección y enviarlo. | Se registra el nombre ficticio, se conserva radicado y se agrega evento al historial. |
| 4 | Volver a la bandeja del Técnico. | El caso vuelve a quedar disponible para nueva revisión documental. |

**Resultado esperado final:** La corrección no crea nuevo radicado y puede ser re-revisada; estado/transición exactos requieren regla institucional aprobada.

### CP-012 — Registro de concepto inicial del Técnico

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-013, RF-019 |
| Objetivo | Verificar que se registre por separado concepto inicial antes de remitir al Profesional. |
| Prioridad | Alta |
| Precondiciones | Solicitud completa en bandeja del Técnico y revisión documental conforme. |
| Datos de prueba | Concepto inicial: viable para revisión técnica; observación: soportes completos. |
| Tipo de prueba | Funcional positiva |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | Brecha del prototipo: el botón Documentos conformes avanza de estado, pero no tiene campo separado para concepto inicial ni fecha propia; corregir antes de declarar RF-013 cubierto. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Abrir una solicitud completa. | El Técnico puede revisar documentos y predio. |
| 2 | Registrar concepto inicial y fecha. | La solución conserva el concepto, responsable y sello temporal como actuación. |
| 3 | Remitir al Profesional. | La solicitud pasa a EN_VERIFICACION_TECNICA y queda en la bandeja de ese perfil. |

**Resultado esperado final:** No se permite avanzar sin revisión documental y concepto inicial trazable.

### CP-013 — Profesional registra verificación técnica favorable

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-014, RF-019 |
| Objetivo | Verificar verificación de ubicación/registros y registro de resultado por Profesional. |
| Prioridad | Alta |
| Precondiciones | Caso en EN_VERIFICACION_TECNICA; perfil Profesional seleccionado. |
| Datos de prueba | Detalle de consulta interna ficticia; resultado favorable; sin visita de campo. |
| Tipo de prueba | Funcional positiva |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | El prototipo solo captura observación y cambia estado; no tiene campos estructurados de verificación/resultado. Cobertura parcial de RF-014. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Abrir el caso asignado al Profesional. | La bandeja muestra solicitudes en verificación técnica. |
| 2 | Registrar comprobación de ubicación/registros, resultado y observación. | Quedan tipo, resultado, responsable y fecha en el expediente. |
| 3 | Registrar concepto favorable. | El estado cambia a EN_DECISION y pasa a bandeja del Secretario. |

**Resultado esperado final:** La verificación queda trazada y habilita decisión humana; no se presume visita ni consulta externa.

### CP-014 — Concepto técnico desfavorable llega a decisión del Secretario

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-015, RF-016, RF-019 |
| Objetivo | Verificar que un concepto desfavorable quede motivado y no rechace automáticamente la solicitud. |
| Prioridad | Alta |
| Precondiciones | Caso en CONCEPTO_DESFAVORABLE; perfil Secretario disponible. |
| Datos de prueba | Motivo ficticio: inconsistencia por validar entre dirección y registro interno. |
| Tipo de prueba | Funcional positiva de alternativa |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | En el prototipo el Secretario puede aprobar o rechazar; la política de resolución de concepto desfavorable debe definirse institucionalmente. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Abrir caso desfavorable desde la bandeja del Secretario. | El Secretario ve el estado y la observación técnica. |
| 2 | Confirmar que no se haya creado certificado ni rechazo automático. | El caso permanece pendiente de decisión final. |
| 3 | Registrar motivación y seleccionar decisión final. | El sistema conserva la decisión explícita del Secretario, sin inferir resultado del concepto técnico. |

**Resultado esperado final:** El concepto desfavorable detiene aprobación automática y se eleva al Secretario para resolver conforme a procedimiento pendiente.

### CP-015 — Aprobación y emisión demostrativa de certificado

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-016, RF-017, RF-019 |
| Objetivo | Comprobar aprobación del Secretario y habilitación de la gestión documental/certificado. |
| Prioridad | Alta |
| Precondiciones | Caso ficticio en EN_DECISION; perfil Secretario. |
| Datos de prueba | Observación: solicitud aprobada; firma representada en demostración. |
| Tipo de prueba | Funcional positiva |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | RF-017 requiere firma válida antes de archivo real; la UI solo crea referencias DEMO. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Abrir expediente pendiente de decisión. | Solo el rol Secretario ve acciones de decisión en el modelo de permisos esperado. |
| 2 | Aprobar y firmar en modo demostración. | El estado pasa a APROBADA; se identifica a Jesús Pérez y la firma como DEMO. |
| 3 | Revisar datos del certificado. | Se crea referencia ficticia de certificado, sin presentarla como firma válida. |
| 4 | Abrir perfil Gestión Documental. | La solicitud aprobada aparece para recepción y archivo. |

**Resultado esperado final:** Aprobación explícita permite gestión del certificado de demostración; la firma no tiene validez legal.

### CP-016 — Rechazo final motivado bloquea certificado

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-016, RF-018, RF-019 |
| Objetivo | Comprobar que el Secretario puede rechazar con motivo y que no se ofrece certificado aprobado. |
| Prioridad | Alta |
| Precondiciones | Caso en EN_DECISION o CONCEPTO_DESFAVORABLE; perfil Secretario. |
| Datos de prueba | Motivo: causal de rechazo ficticia, pendiente de sustento normativo. |
| Tipo de prueba | Funcional negativa y positiva |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | El catálogo de causales y motivación legal no lo aporta el caso; el motivo de prueba es ficticio. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Intentar rechazar sin observación. | La interfaz exige registrar observación antes de guardar. |
| 2 | Ingresar motivo y confirmar rechazo. | Estado pasa a RECHAZADA; actor y fecha se agregan al historial. |
| 3 | Consultar el resultado como ciudadano. | Se muestra decisión motivada y no aparece acción de descarga del certificado. |

**Resultado esperado final:** El rechazo queda motivado y bloquea la emisión/descarga del certificado aprobado.

### CP-017 — Gestión documental recibe, archiva y publica certificado

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-017, RF-018, RF-019 |
| Objetivo | Verificar las dos actuaciones de Gestión Documental antes de hacer disponible la descarga. |
| Prioridad | Alta |
| Precondiciones | Solicitud APROBADA con metadatos de certificado DEMO. |
| Datos de prueba | Referencias ORIG-DEMO y COPIA-DEMO; observación ficticia de recepción. |
| Tipo de prueba | Funcional positiva |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | Custodia y referencias son ficticias; no se almacenan original/copia ni metadatos archivísticos productivos. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Seleccionar Gestión Documental en perfil. | Aparece la solicitud APROBADA. |
| 2 | Registrar recepción del certificado. | El estado pasa a EN_GESTION_DOCUMENTAL y el evento queda en historial. |
| 3 | Registrar archivo/publicación. | El estado pasa a DISPONIBLE y el historial registra actuación. |
| 4 | Consultar como ciudadano. | Se muestra disponibilidad del certificado con etiqueta simulada. |

**Resultado esperado final:** La descarga se habilita solo luego de la ruta aprobada y la actuación documental representada.

### CP-018 — Consulta de radicado existente

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-010, RF-019 |
| Objetivo | Verificar que una búsqueda válida presenta estado actual e historial. |
| Prioridad | Alta |
| Precondiciones | Al menos un radicado de demostración cargado. |
| Datos de prueba | NOM-2026-000105. |
| Tipo de prueba | Funcional positiva |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | No se implementa mecanismo de identidad/propiedad del expediente; datos de fixtures son públicos dentro de la demo. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Abrir Mis solicitudes y buscar el radicado válido. | Se muestra la solicitud ficticia correspondiente. |
| 2 | Revisar estado y datos resumidos. | Se ve estado DISPONIBLE, ciudadano/predio demo y fecha de creación. |
| 3 | Revisar historial. | Se listan eventos ordenados y sus actores/observaciones disponibles. |

**Resultado esperado final:** El ciudadano puede consultar estado y novedades del radicado conocido.

### CP-019 — Consulta de radicado inexistente

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-010 |
| Objetivo | Comprobar respuesta sin revelar información cuando el radicado no existe. |
| Prioridad | Media |
| Precondiciones | Vista Mis solicitudes abierta. |
| Datos de prueba | NOM-2099-999999. |
| Tipo de prueba | Funcional negativa |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | El prototipo compara radicados locales; no implementa autenticación ni respuesta de servicio real. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Buscar el radicado inexistente. | Se presenta aviso de que no se encontró en la demostración. |
| 2 | Revisar el resultado. | No aparecen datos de ciudadanos ni predios de otros expedientes. |

**Resultado esperado final:** La búsqueda inexistente termina con mensaje claro sin exponer datos ajenos.

### CP-020 — Descarga bloqueada antes de disponibilidad

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-018 |
| Objetivo | Asegurar que solicitudes rechazadas, en trámite o aprobadas sin archivo no muestren descarga de certificado disponible. |
| Prioridad | Alta |
| Precondiciones | Fixtures con estados RADICADA, EN_DECISION, RECHAZADA y APROBADA. |
| Datos de prueba | Radicados NOM-2026-000101, 000103 y 000104. |
| Tipo de prueba | Funcional negativa |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | Regla prevista en RF-018/HU-007; no reemplaza control de acceso de descarga productiva. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Consultar un caso RADICADA o EN_DECISION. | No se muestra opción de descargar certificado. |
| 2 | Consultar caso RECHAZADA. | Se muestra decisión; no se ofrece certificado aprobado. |
| 3 | Consultar caso APROBADA pendiente de Gestión Documental. | Se indica que aún no está disponible; no aparece acción de descarga ciudadana. |

**Resultado esperado final:** Solo estado DISPONIBLE habilita descarga simulada.

### CP-021 — Descarga simulada de certificado disponible

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-018 |
| Objetivo | Verificar descarga de archivo de texto claramente ficticio tras disponibilidad. |
| Prioridad | Media |
| Precondiciones | Radicado demo NOM-2026-000105 en estado DISPONIBLE. |
| Datos de prueba | Certificado CERT-DEMO-2026-004. |
| Tipo de prueba | Funcional positiva |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | No es PDF certificado, firma electrónica, expediente ni descarga desde repositorio institucional. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Consultar el radicado disponible. | La pantalla identifica certificado de demostración y firma simulada. |
| 2 | Seleccionar Descargar archivo demo. | El navegador descarga un .txt con número, radicado y leyenda de falta de validez administrativa. |
| 3 | Abrir el archivo descargado. | El contenido coincide con el caso y no se presenta como certificado oficial. |

**Resultado esperado final:** Se genera archivo de texto de demostración solo para solicitud DISPONIBLE.

### CP-022 — Intento de acción sin perfil autorizado

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-020, RNF-004 |
| Objetivo | Verificar denegación de acciones por rol en el producto objetivo. |
| Prioridad | Alta |
| Precondiciones | Ambiente integrado con autenticación, usuarios y perfiles de prueba configurados. |
| Datos de prueba | Ciudadano intenta decidir; Técnico intenta firmar; Profesional intenta archivar; sesión anónima intenta abrir bandeja. |
| Tipo de prueba | Seguridad / autorización |
| Estado inicial de ejecución | No ejecutable en prototipo |
| Observaciones | El prototipo usa selector de perfil sin autenticación/autorización real. Este caso requiere ambiente backend; no se aprueba con evidencia visual. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Iniciar sesión con cada perfil y solicitar la ruta/acción ajena. | La autorización del servidor deniega la operación y no cambia el estado. |
| 2 | Consultar historial y estado después del intento. | No se registra una decisión/actuación como si hubiera sido válida; el intento se audita según política. |
| 3 | Repetir desde interfaz directa y petición alterada. | La misma denegación ocurre en backend, no solo ocultando botones. |

**Resultado esperado final:** Ningún usuario ejecuta una acción fuera de permisos efectivos; acceso debe protegerse en servidor.

### CP-023 — Integridad del historial de actuaciones

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RF-019, RNF-005 |
| Objetivo | Comprobar que las actuaciones críticas quedan atribuidas y que el historial no se edita silenciosamente. |
| Prioridad | Alta |
| Precondiciones | Ambiente de prueba con eventos de radicación, revisión, decisión y archivo. |
| Datos de prueba | Usuario por rol; eventos asociados a un mismo radicado. |
| Tipo de prueba | Seguridad / auditoría |
| Estado inicial de ejecución | No ejecutable en prototipo |
| Observaciones | El prototipo mantiene historial en localStorage y puede manipularse desde navegador; no satisface persistencia inmutable de RF-019/RNF-005. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Ejecutar las cuatro actuaciones con usuarios identificados. | Cada evento registra actor, rol, fecha/hora, estado y observación/referencia pertinente. |
| 2 | Intentar editar o eliminar un evento ya guardado con una cuenta operativa. | La modificación directa es denegada; correcciones se agregan como nuevos eventos según política. |
| 3 | Comparar historial de consulta con registro persistido. | No hay eventos omitidos ni alterados y el estado vigente coincide con el evento más reciente. |

**Resultado esperado final:** Trazabilidad íntegra, atribuible y no modificable silenciosamente.

### CP-024 — Navegación adaptable y acceso por teclado

| Campo | Definición |
|---|---|
| Requisito(s) asociado(s) | RNF-002, RNF-006 |
| Objetivo | Revisar disponibilidad de contenido e interacción principal en móvil y escritorio con teclado. |
| Prioridad | Media |
| Precondiciones | Aplicación compilada; navegadores/viewport objetivo definidos para prueba. |
| Datos de prueba | Escritorio 1366x768; móvil 390x844; teclado Tab, Shift+Tab, Enter y Espacio. |
| Tipo de prueba | Usabilidad / responsive / accesibilidad |
| Estado inicial de ejecución | No ejecutado |
| Observaciones | El prototipo contiene estilos responsive y foco visible; no se hizo validación visual ni auditoría automática/manual por bloqueo de acceso local al navegador en la Fase 5. |

| Paso | Acción | Resultado esperado por paso |
|---:|---|---|
| 1 | Abrir Inicio e información en escritorio y móvil. | Contenido legible, sin pérdida de acciones; navegación se adapta al ancho. |
| 2 | Completar recorrido principal solo con teclado. | Foco visible y orden lógico alcanzan navegación, campos, errores y botones. |
| 3 | Probar bandeja administrativa en móvil. | Lista y detalle se reorganizan sin desbordamiento horizontal que impida operar. |

**Resultado esperado final:** Vistas principales utilizables en anchuras objetivo y mediante teclado; registrar evidencias/capturas y defectos.

## 4. Reglas y decisiones pendientes

- **Formato de identificación (CP-004):** documento de requisitos no define longitud, caracteres ni catálogo validado. Acordar política por tipo documental; no rechazar números alfanuméricos por suposición.
- **Formatos/tamaño de adjuntos (CP-006):** PDF/PNG/JPG y 5 MB pertenecen a la simulación del prototipo, no a una regla institucional aprobada. Definir además validación MIME/contenido y análisis antimalware en la arquitectura productiva.
- **Doble envío (CP-009):** RF-008 exige radicado único, pero no define idempotencia de la operación. Acordar token de envío/ventana y respuesta para reintentos.
- **Subsanación (CP-010/CP-011):** conservar radicado y volver a revisión son propuestas de flujo; aprobar estado de retorno y efecto en plazo.
- **Concepto técnico (CP-012/CP-013/CP-014):** el prototipo requiere campos y evidencia estructurada para cubrir completamente RF-013/RF-014; el efecto del concepto desfavorable necesita procedimiento validado.
- **Permisos e historial (CP-022/CP-023):** el prototipo sin autenticación/localStorage no puede demostrar controles reales ni inmutabilidad; ejecutar en integración/backend antes de aceptación productiva.
- **Accesibilidad y compatibilidad (CP-024):** acordar dispositivos, versiones soportadas y herramienta/criterios de accesibilidad; realizar evidencia visual y teclado.
- **Datos de prueba:** mantener ciudadanos, predios, números, documentos y motivos sintéticos; nunca cargar expedientes reales en la demostración.

## 5. Trazabilidad

La asociación caso→requisito se lista en la cabecera de cada caso y en el resumen de cobertura. Se usan exclusivamente los identificadores ya definidos en Documento_Requisitos.md; no se crean RF/RNF nuevos.
