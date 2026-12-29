# Diagrama UML de secuencia SGSAN

## Escenario representado

El ciudadano registra sus datos, corrige errores de validación, acepta el aviso de tratamiento y adjunta los soportes. El pago es demostrativo. Solo la rama con pago confirmado registra el pago y genera radicado; la revisión administrativa no continúa si el pago se rechaza. El Técnico revisa los documentos y puede solicitar subsanación. El Profesional registra la verificación técnica. El Secretario toma la decisión final; si aprueba, se genera el certificado, se marca como firmado en modo demostrativo y Gestión Documental registra su recepción y custodia. El sistema notifica el resultado y el ciudadano puede consultar el estado y la disponibilidad.

## Participantes

Ciudadano; Portal SGSAN; SolicitudService; PagoService; RadicacionService; Técnico de Planeación; RevisionService; Profesional de Planeación; Secretario de Planeación; DecisionService; DecisionFinal; Certificado; Gestión Documental y Archivo; ArchivoService; NotificacionService.

## Alternativas, opcionales y ciclos

- **alt Datos inválidos / válidos:** muestra errores y permite corregir antes de aceptar el consentimiento.
- **loop Documentos requeridos:** adjunta cada archivo; **opt** permite reemplazar un soporte inválido.
- **alt Pago rechazado / confirmado:** el pago rechazado no genera radicado ni habilita revisión; el ciudadano puede reintentar. La rama confirmada registra el pago y formaliza.
- **alt Revisión documental:** el Técnico registra conformidad o solicita subsanación; **loop** representa las correcciones dentro del expediente.
- **alt Decisión final:** rechazo motivado o aprobación y generación del certificado.
- **opt Consulta/descarga:** ocurre tras la decisión aprobatoria y disponibilidad del certificado.

## Correspondencia de mensajes y requisitos

| Mensaje/operación | Requisito |
|---|---|
| Crear borrador, validar datos personales y del predio | RF-002, RF-003 |
| Registrar consentimiento | RF-004 |
| Adjuntar, reemplazar y validar documentos | RF-005, RF-006 |
| Iniciar y confirmar pago | RF-007 |
| Generar radicado y confirmar recepción | RF-008, RF-009 |
| Consultar estado | RF-010 |
| Bandeja y revisión documental | RF-011, RF-012 |
| Concepto inicial del Técnico | RF-013 |
| Verificación y concepto del Profesional | RF-014, RF-015 |
| Decisión final y certificado | RF-016 |
| Recepción y custodia | RF-017 |
| Notificar disponibilidad | RF-018 |
| Registro de eventos y autorización por perfil | RF-019, RF-020 |

El diagrama describe interacciones previstas, no integraciones productivas. Pago, firma, archivo, notificación y certificado son demostrativos o dependen de servicios institucionales aún por definir. El tratamiento del concepto técnico desfavorable debe validarse institucionalmente; el diagrama no lo convierte automáticamente en rechazo.

## Fuentes de coherencia

Modelo relacional: `05_Entregable_4_Modelo_Relacional/Modelo_Entidad_Relacion.md`. Requisitos y actores: `09_Entregable_8_Requisitos/Documento_Requisitos.md`. Responsabilidades y operaciones: `07_Entregable_6_Diagrama_Clases/Diagrama_Clases.puml`.
