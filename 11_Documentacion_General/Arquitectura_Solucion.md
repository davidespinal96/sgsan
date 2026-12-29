# Arquitectura lógica y diseño de proceso/datos · SGSAN

**Proyecto:** Prueba Técnica Nexura · Alcaldía Municipal de Macondo  
**Fase:** 3, diseño de proceso y modelo de datos.

## Enfoque

Arquitectura lógica web con portal del ciudadano y consola de funcionarios sobre un servicio de gestión de solicitudes. El servicio orquesta validaciones, estados e historial; persiste entidades relacionales y referencias a documentos en un repositorio documental institucional. Los límites de backend, pasarela, identidad, notificación, firma y repositorio real están fuera del prototipo y requieren decisiones técnicas y jurídicas.

## Proceso propuesto

El ciudadano captura datos, acepta tratamiento, adjunta documentos y simula pago; el sistema valida y genera radicado solo tras completar condiciones de envío. La Secretaría conserva el análisis humano: Técnico revisa documentos y puede pedir subsanación; Profesional verifica ubicación y registros internos y emite concepto; Secretario resuelve y firma. Gestión Documental recibe el certificado y el sistema habilita consulta/descarga propuesta. El flujo de subsanación conserva el radicado como decisión de diseño; la pausa de plazo se deja pendiente.

## Modelo lógico

El núcleo transaccional es SOLICITUD con FKs a PERSONA solicitante, PREDIO y TRAMITE. Entidades de apoyo representan cuenta y roles, aceptación de datos, documentos y tipos, pagos e intentos, verificaciones, estado e historial, decisión final, certificado y notificaciones. La relación persona–solicitud y predio–solicitud es 1:N; cuenta–rol es N:M; autorización/decisión/certificado son 0..1 por solicitud bajo restricciones únicas.

## Integridad y trazabilidad

El radicado es único y se asigna al formalizar. El estado vigente se deriva del evento más reciente del historial. Las actuaciones identifican actor y fecha, y el contenido documental vive en repositorio autorizado con URI, metadatos y controles de integridad. Una decisión aprobatoria es requisito para el certificado; una decisión de rechazo no admite descarga del certificado.

## Artefactos de fase

- [Flujograma y descripción](../03_Entregable_2_Flujograma/Flujograma_Proceso.md)
- [Modelo relacional y cardinalidades](../05_Entregable_4_Modelo_Relacional/Modelo_Entidad_Relacion.md)
- [Decisiones de diseño](Decisiones_Diseno_Fase_3.md)
- [Trazabilidad de requisitos](Trazabilidad_Requisitos.md)
