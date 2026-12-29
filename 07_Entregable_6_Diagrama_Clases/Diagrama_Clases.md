# Diagrama UML de clases SGSAN

El diagrama modela responsabilidades de análisis, no una traducción 1:1 de tablas. Las clases de dominio representan reglas y conceptos que participan en el ciclo; los servicios coordinan operaciones. Catálogos y tablas de soporte (ROL, USUARIO_ROL, ESTADO_SOLICITUD, HISTORIAL_ESTADO, TIPO_DOCUMENTO y AUTORIZACION_DATOS) se representan mediante tipos/operaciones o persisten como detalle, sin forzar clases con comportamiento propio.

## Clases y responsabilidades

| Clase | Tipo | Responsabilidad |
|---|---|---|
| Persona | Dominio | Identidad común de ciudadano y funcionario. |
| Predio | Dominio | Identificar y reutilizar información del inmueble entre solicitudes. |
| Solicitud | Dominio, raíz del agregado | Validar completitud, formalizar con radicado y registrar eventos de estado. |
| DocumentoSolicitud | Dominio | Mantener metadatos y validación de adjuntos por solicitud. |
| PagoIntento | Dominio | Conservar cada resultado de pago, incluidos rechazos y reintentos. |
| Verificacion | Dominio | Registrar revisiones documentales o técnicas y responsable. |
| DecisionFinal | Dominio | Registrar decisión motivada del Secretario. |
| Certificado | Dominio | Representar documento aprobado, firma y localizadores del original/copia. |
| Funcionario | Dominio | Identificar al responsable institucional que actúa. |
| CuentaSistema | Identidad | Referencia a identidad autenticada y comprobación de rol. |
| Notificacion | Registro | Conservar tipo de aviso y resultado de envío. |
| SolicitudService | Aplicación | Orquestar creación, validación, consentimiento, pago confirmado, documentos, formalización y consulta del expediente/estado. |
| RadicacionService | Aplicación | Asignar el radicado único al formalizar. |
| ValidacionService, PagoService, RevisionService, DecisionService, ArchivoService y NotificacionService | Aplicación | Coordinar las validaciones y actuaciones del ciclo. |
| ISolicitudRepository | Puerto | Abstraer persistencia y búsqueda por radicado. |
| IPasarelaPago / PasarelaSimulada | Puerto/adaptador | Aislar simulación del proveedor real no definido. |

## Correspondencia con el modelo relacional

Persona corresponde a PERSONA; CuentaSistema a USUARIO_SISTEMA y asignaciones a ROL; Funcionario a FUNCIONARIO; Predio a PREDIO; Solicitud a SOLICITUD junto con TRAMITE, consentimiento e historial persistido; DocumentoSolicitud a DOCUMENTO_SOLICITUD y TIPO_DOCUMENTO; PagoIntento a PAGO; Verificacion a VERIFICACION; DecisionFinal a DECISION_FINAL; Certificado a CERTIFICADO; Notificacion a NOTIFICACION. El historial permanece como eventos de persistencia asociados a Solicitud, sin duplicar una clase de estado vigente.

## Relaciones y multiplicidades

Una persona y un predio pueden aparecer en muchas solicitudes históricas; cada solicitud tiene un solicitante y un predio. Una solicitud agrupa múltiples documentos, intentos de pago, verificaciones y notificaciones. Tiene cero o una decisión final y cero o un certificado; este último solo deriva de decisión aprobatoria. Cuenta y funcionario son perfiles asociados a persona con límite 0..1 en el modelo aprobado. Pago y repositorio se conectan mediante dependencias de servicio. No se heredan roles porque son asignaciones configurables; no existe jerarquía de persona por falta de comportamiento común que justifique herencia.

## Operaciones y trazabilidad

| Operación de análisis | Requisitos relacionados |
|---|---|
| crearBorrador, validarYGuardar, registrarConsentimiento, agregarDocumento | RF-002 a RF-006 |
| iniciarPago, confirmarPago | RF-007 |
| registrarPagoConfirmado, formalizar, generarRadicadoUnico, consultarEstado, obtenerExpediente | RF-007 a RF-010 |
| revisarDocumentos, solicitarSubsanacion | RF-011 a RF-013 |
| verificarTecnica | RF-014, RF-015 |
| registrarDecision, generarCertificado | RF-016 |
| recibir, registrarCustodia | RF-017 |
| notificar y consultar estado | RF-018 |
| autorización e identidad | RF-019, RF-020 |

Las operaciones representan responsabilidades previstas. El pago simulado no constituye integración bancaria; firma y archivo reales requieren definiciones institucionales.

