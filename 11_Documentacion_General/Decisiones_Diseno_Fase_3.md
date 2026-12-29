# Decisiones de diseño · Fase 3

| ID | Decisión | Justificación | Efecto / asunto pendiente |
|---|---|---|---|
| DD-01 | El radicado se genera solo al formalizar y queda único; antes puede ser nulo. | RF-008 impide radicar sin pago confirmado y requisitos completos. | Precisar ámbito de unicidad y formato con la Alcaldía. |
| DD-02 | La solicitud se relaciona con persona y predio reutilizables. | Una persona puede presentar solicitudes repetidas; un predio también reaparece. | No se impone unicidad al número predial hasta validar su significado para lotes/unidades. |
| DD-03 | Estado actual derivado de HISTORIAL_ESTADO. | Evita duplicar el estado en SOLICITUD y los riesgos de inconsistencia. | Consulta eficiente se resolverá con índice/vista/materialización solo si se requiere. |
| DD-04 | Pagos modelados 1:N por solicitud. | Permite conservar pago rechazado y reintento sin sobrescribir transacciones. | La integración real de recaudo y conciliación no está definida; el prototipo simula. |
| DD-05 | Catálogos separados para estado, tipo documental y rol; roles se relacionan N:M con cuenta. | Reduce duplicación y soporta control de acceso por perfiles. | Aprobar catálogo de estados, roles y proveedor de identidad. |
| DD-06 | Documento como metadatos más referencia URI; binario fuera de la base relacional. | Facilita controles de acceso, almacenamiento y conservación; evita blobs/repetición. | Seleccionar repositorio y reglas archivísticas. |
| DD-07 | Verificaciones (Técnico/Profesional) se registran separadas de decisión final (Secretario). | Conserva responsabilidades del caso y actor que ejecuta cada paso. | Definir campos de concepto, motivos y flujo de rechazo/subsanación. |
| DD-08 | La decisión final es 0..1 por solicitud; el certificado también 0..1 y solo tras aprobación. | El caso relata una decisión final del Secretario y un certificado por trámite. | Recursos, revocatorias o reexpediciones no están definidos y no se modelan como decisión múltiple. |
| DD-09 | Consentimiento de datos se versiona por solicitud y fecha. | Soporta RF-004 y evidencia la política aceptada. | Definir política/aviso de datos y retención. |
| DD-10 | Notificaciones son una entidad 1:N pero el canal de producción no se prescribe. | RF-018 puede producir distintos avisos y requiere resultado de envío. | El proceso actual usa llamada telefónica; notificación electrónica es propuesta sujeta a aceptación y canal habilitado. |
| DD-11 | No se agregan entidad de visita, consulta externa, biometría ni escrituras. | La caracterización no las especifica; RF-014 prohíbe presumir visita/consulta. | Solo agregar ante norma, requisito validado y alcance aprobado. |
| DD-12 | El flujo envía un concepto desfavorable al Secretario, sin rechazo automático. | RF-015 registra el concepto y deja la resolución final en rol del Secretario. | Confirmar procedimiento aplicable a conceptos técnicos negativos. |
| DD-13 | El flujo de subsanación conserva el radicado. | Permite corregir una solicitud ya formalizada sin crear duplicado. | Validar si el plazo de 10 días hábiles se suspende y en qué eventos. |
| DD-14 | Diagramas distinguen actividades de ciudadano, funcionarios, sistema y decisiones. | Facilita lectura y mantiene responsables diferenciados. | Paleta azul/verde responde a la instrucción del entregable; sistema/decisiones usan tonos neutros/ámbar. |
