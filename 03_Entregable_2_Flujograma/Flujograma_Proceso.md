# Flujograma del trámite automatizado

**Sistema:** SGSAN, Alcaldía Municipal de Macondo.  
**Naturaleza:** propuesta de automatización basada en los requisitos RF-001 a RF-018, las reglas RN-01 a RN-10, la caracterización y el caso.

## Convenciones

- Azul: actividad del ciudadano.
- Verde: actividad de funcionarios (Técnico, Profesional, Secretario y Gestión Documental).
- Gris: actividad automática del sistema.
- Rombo ámbar: decisión con rutas Sí/No.
- El flujo conserva la revisión humana; no realiza decisiones técnicas automáticas.
- Los caminos que terminan sin radicar tienen terminales propios para no cruzarse con el cierre del trámite completado.

## Secuencia principal

Antes de iniciar, el ciudadano consulta la información, requisitos, costo y plazo publicados (RF-001).

1. El ciudadano se identifica e ingresa datos personales/contacto y los del predio (RF-002, RF-003).
2. El sistema valida los campos. Si faltan datos requeridos, indica cuáles y el ciudadano corrige el formulario. Los datos cuya obligatoriedad no está definida se mantienen sujetos a aprobación institucional (RF-006).
3. El ciudadano revisa y acepta el tratamiento de datos; sin aceptación no envía la solicitud (RF-004).
4. Adjunta copia de la licencia de construcción y del comprobante de pago; el sistema valida presencia y legibilidad técnica básica (RF-005, RF-006).
5. Si los adjuntos faltan o no pasan validación, el sistema presenta errores; el ciudadano corrige y vuelve a cargarlos.
6. Se simula el pago electrónico. En rechazo o falta de confirmación, no se genera radicado; el ciudadano puede reintentar o dejar el trámite sin radicar (RF-007). La pasarela y conciliación reales no están incluidas.
7. Con campos y documentos completos y pago confirmado, el sistema genera radicado único y confirmación (RF-008, RF-009).
8. El Técnico revisa documentos y registra concepto inicial. Si requiere corrección, devuelve observaciones; el ciudadano subsana y la solicitud conserva su radicado. El cómputo del plazo durante la subsanación queda por definir institucionalmente (RF-011 a RF-013).
9. El Profesional verifica ubicación y registros internos, sin presumir visita de campo ni consulta a una entidad externa (RF-014).
10. Si el concepto es desfavorable, se documenta y remite a decisión del Secretario; no se rechaza automáticamente porque RF-015 deja el efecto sujeto al procedimiento institucional.
11. El Secretario revisa y aprueba o rechaza con motivación. La aprobación habilita firma; el rechazo no produce certificado aprobado (RF-016).
12. Tras aprobación y firma conforme al mecanismo institucional pendiente, Gestión Documental recibe y archiva original y copia (RF-017).
13. El sistema comunica resultado/disponibilidad por el canal que autorice la entidad. El ciudadano consulta estado y solo descarga certificado si la solicitud fue aprobada (RF-010, RF-018). En prototipo, pago, firma, notificación y descarga son simulados.

## Flujos alternativos y resultados

| Condición | Acción / decisión | Resultado y regreso al flujo |
|---|---|---|
| Campos incompletos | Mostrar campos faltantes; ciudadano corrige. | No se radica; vuelve a validar formulario. |
| Documentos inválidos/incompletos | Informar archivo faltante o no aceptado; ciudadano reemplaza. | No se continúa al pago hasta pasar validación automática. |
| Pago rechazado/no confirmado | Mostrar rechazo; permitir reintentar o abandonar. | Sin radicado hasta confirmación. |
| Abandono antes de enviar o radicar | Cerrar el intento en un terminal separado. | No se genera radicado ni se confunde con el cierre de una solicitud aprobada. |
| Revisión documental devuelve | Técnico registra observaciones específicas. | Subsanación ciudadana; mismo radicado propuesto; regresa a revisión. |
| Concepto técnico desfavorable | Profesional registra motivo y remite. | El Secretario mantiene la decisión final; el rechazo no es automático. |
| Rechazo final | Secretario registra decisión motivada. | Notificar resultado; no hay certificado descargable. |
| Aprobación final | Secretario aprueba y firma. | Archivo del original/copia, aviso de disponibilidad y descarga propuesta. |

## Estados de solicitud sugeridos para el modelo

Borrador, incompleta, pendiente de pago, pago rechazado, radicada, en revisión documental, subsanación solicitada, en verificación técnica, concepto desfavorable, en decisión, rechazada, aprobada, en gestión documental, disponible para consulta/descarga y finalizada. La lista es un catálogo propuesto; las transiciones oficiales, estados terminales y reglas de suspensión requieren validación. El historial registra todos los cambios y el estado vigente se determina por su evento más reciente.

## Trazabilidad

| Etapa | Requisitos | Actores principales |
|---|---|---|
| Información, formulario, predio y consentimiento | RF-001 a RF-004, RF-006 | Ciudadano / Sistema |
| Carga y validación de soportes | RF-005, RF-006 | Ciudadano / Sistema |
| Pago y radicado | RF-007 a RF-009 | Ciudadano / Sistema |
| Revisión documental y subsanación | RF-011 a RF-013 | Técnico / Ciudadano |
| Verificación y concepto técnico | RF-014, RF-015 | Profesional / Secretario |
| Decisión, firma, archivo y entrega | RF-016 a RF-018 | Secretario / Gestión Documental / Ciudadano |
