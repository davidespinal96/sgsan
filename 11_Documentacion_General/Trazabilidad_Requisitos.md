# Matriz de trazabilidad de requisitos

**Sistema:** SGSAN, Alcaldía Municipal de Macondo.  **Versión:** 1.0 análisis.

La matriz conecta requisitos (RF/RNF), historias, actores, reglas y funcionalidades propuestas. El ID de requisito es la llave estable para diagramas, prototipo y pruebas. No implica que una función marcada como propuesta exista actualmente.

## Trazabilidad requisito a historia, actor, regla y funcionalidad

| Requisito | Historia(s) | Actor(es) | Regla(s) | Funcionalidad prevista | Evidencia / estado |
|---|---|---|---|---|---|
| RF-001 | HU-001 | Ciudadano | RN-01,RN-02,RN-04 | Información y requisitos | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-002 | HU-002 | Ciudadano | RN-03 | Formulario ciudadano | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-003 | HU-002 | Ciudadano | RN-03 | Formulario de predio | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-004 | HU-003 | Ciudadano | RN-03 | Consentimiento y privacidad | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-005 | HU-004 | Ciudadano | RN-01 | Carga documental | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-006 | HU-004 | Ciudadano | RN-01,RN-03 | Validación y subsanación | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-007 | HU-005 | Ciudadano | RN-02,RN-10 | Pago demostrativo | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-008 | HU-006 | Ciudadano / Sistema | RN-01,RN-02,RN-10 | Radicación | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-009 | HU-006 | Ciudadano | RN-04,RN-10 | Confirmación | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-010 | HU-007 | Ciudadano | RN-10 | Consulta de estado | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-011 | HU-008 | Técnico de Planeación | RN-05,RN-10 | Bandeja administrativa | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-012 | HU-008 | Técnico de Planeación | RN-01,RN-05,RN-10 | Revisión documental | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-013 | HU-009 | Técnico de Planeación | RN-05 | Concepto del Técnico | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-014 | HU-009 | Profesional de Planeación | RN-05 | Validación técnica | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-015 | HU-010 | Profesional de Planeación | RN-05,RN-10 | Ruta desfavorable | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-016 | HU-011 | Secretario de Planeación | RN-06,RN-10 | Decisión final | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-017 | HU-012 | Gestión Documental y Archivo | RN-07,RN-10 | Archivo | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-018 | HU-012 | Ciudadano / Técnico / Gestión Documental | RN-07,RN-10 | Entrega y notificación | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-019 | HU-013 | Personal autorizado / Sistema | RN-05,RN-06,RN-10 | Auditoría | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RF-020 | HU-013 | Todos los actores internos | RN-05,RN-06,RN-10 | Autorización | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RNF-001 | HU-003,HU-013 | Ciudadano / Responsable institucional | RN-03,RN-10 | Seguridad y privacidad | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RNF-002 | HU-001,HU-002,HU-007 | Ciudadano / Personal | RN-10 | Usabilidad y accesibilidad | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RNF-003 | HU-012,HU-013 | Gestión Documental / Administrador | RN-07,RN-10 | Integridad/archivo | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RNF-004 | HU-013 | Personal / Administrador | RN-10 | Seguridad técnica | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RNF-005 | HU-013 | Auditor / Personal autorizado | RN-05,RN-06,RN-10 | Auditabilidad | Propuesta SGSAN; prototipo demostrativo cuando aplique. |
| RNF-006 | HU-001,HU-007 | Ciudadano / Personal | RN-10 | Compatibilidad | Propuesta SGSAN; prototipo demostrativo cuando aplique. |

## Historias y requisitos asociados

| Historia | Actor | Requisitos |
|---|---|---|
| HU-001 | Ciudadano | RF-001; RNF-002; RNF-006 |
| HU-002 | Ciudadano | RF-002; RF-003; RNF-002 |
| HU-003 | Ciudadano | RF-004; RNF-001 |
| HU-004 | Ciudadano | RF-005; RF-006; RF-012 |
| HU-005 | Ciudadano | RF-007 |
| HU-006 | Ciudadano | RF-008; RF-009 |
| HU-007 | Ciudadano | RF-010; RF-018; RNF-002; RNF-006 |
| HU-008 | Técnico de Planeación | RF-011; RF-012 |
| HU-009 | Técnico / Profesional de Planeación | RF-013; RF-014 |
| HU-010 | Profesional de Planeación | RF-015 |
| HU-011 | Secretario de Planeación | RF-016 |
| HU-012 | Gestión Documental y Archivo / Ciudadano | RF-017; RF-018; RNF-003 |
| HU-013 | Personal autorizado | RF-019; RF-020; RNF-001; RNF-004; RNF-005 |

## Reglas de negocio

| Regla | Base | Requisitos relacionados |
|---|---|---|
| RN-01 | Explícita; formulario y documentos descritos en el caso. | RF-001, RF-005, RF-006, RF-008, RF-012 |
| RN-02 | Explícita en el relato con contradicción inicial; vigencia pendiente. | RF-001, RF-007, RF-008 |
| RN-03 | Explícita. La obligatoriedad de datos de contacto queda ambigua. | RF-002, RF-003, RF-004, RF-006, RNF-001 |
| RN-04 | Explícita; eventos que suspenden o reinician cómputo pendientes. | RF-001, RF-009 |
| RN-05 | Explícita. | RF-011, RF-012, RF-013, RF-014, RF-015, RF-019, RF-020, RNF-005 |
| RN-06 | Explícita; suplencias no descritas. | RF-016, RF-019, RF-020, RNF-005 |
| RN-07 | Explícita. | RF-017, RF-018, RNF-003 |
| RN-08 | Explícita por respuesta del Técnico 1. | — |
| RN-09 | Requisito de modelado expreso en el PDF, pág. 6. | — |
| RN-10 | Propuesta de diseño. | RF-007, RF-008, RF-009, RF-010, RF-011, RF-012, RF-015, RF-016, RF-017, RF-018, RF-019, RF-020, RNF-001, RNF-002, RNF-003, RNF-004, RNF-005, RNF-006 |

## Funcionalidades del producto previstas

| Funcionalidad | Requisitos | Naturaleza |
|---|---|---|
| Información del trámite y requisitos | RF-001 | Portal propuesto |
| Formulario del ciudadano y predio | RF-002, RF-003, RF-004, RNF-001, RNF-002 | Portal propuesto |
| Adjuntos, validaciones y subsanación | RF-005, RF-006, RF-012 | Propuesta; flujo actual documental presencial |
| Pago y radicado | RF-007, RF-008, RF-009 | Simulado en prototipo; integración pendiente |
| Consulta de estado y entrega | RF-010, RF-018 | Propuesta; hoy llamada telefónica y entrega presencial |
| Bandeja administrativa y revisión | RF-011, RF-012, RF-013, RF-014, RF-015 | Propuesta que conserva decisión humana |
| Aprobación, firma y archivo | RF-016, RF-017, RNF-003 | Representación demostrativa; validez/expediente productivo pendiente |
| Control de acceso, seguridad e historial | RF-019, RF-020, RNF-004, RNF-005 | Requisito de solución productiva; prototipo con datos ficticios |
| Compatibilidad y accesibilidad | RNF-002, RNF-006 | Requisito de calidad propuesto |

## Cobertura por entregable posterior

| Entregable | Requisitos que deberá representar | Verificación prevista |
|---|---|---|
| Flujograma | RF-001 a RF-018; RN-01 a RN-10 | Realizado: flujo principal, campos/documentos inválidos, pago rechazado, subsanación, concepto desfavorable y decisión final. Fuente: 03_Entregable_2_Flujograma. |
| Prototipo | RF-001 a RF-018, RF-020 (representación); RNF-002, RNF-006 | Implementado como demostración React: información, formulario, adjuntos simulados, consentimiento demo, pago/radicado simulados, seguimiento, corrección, certificado de texto demo y acciones por perfil. `04_Entregable_3_Prototipo/README.md`. RNF-002/RNF-006 representados visualmente; requieren validación formal con usuarios y tecnologías objetivo. |
| Modelo relacional | RF-002 a RF-020; RN-09 | Realizado: persona/predio reutilizable, radicado único, historial, pagos, documentos, verificaciones, decisión, certificado y perfiles. Fuente: 05_Entregable_4_Modelo_Relacional. |
| Diagrama de clases/secuencia | RF-002 a RF-020 | Realizado: dominio/servicios diferenciados, mensajes alineados y fragmentos alt/opt/loop; PNG inspeccionados. Fase 4. |
| Casos de prueba | RF-001 a RF-020; RNF-002, RNF-004, RNF-005, RNF-006 | Fase 6: 24 casos en `10_Entregable_9_Casos_Prueba/Casos_Prueba.md` y `.xlsx`; cubren flujo principal, errores, decisiones, consulta y restricciones. Criterios pendientes y límites del prototipo anotados por caso. |

## Vacíos de trazabilidad por validar

- Acto municipal de competencia, tarifa y procedimiento urbanístico no está disponible; RN-02 y alcance sustantivo dependen de validación local.
- El estándar de campos personales obligatorios, formato documental y subsanación condiciona RF-002/005/006/012.
- La regla de pago y radicación en sistema depende de conciliación bancaria; RF-007/008 son propuesta.
- Firma electrónica/digital, notificación electrónica, archivo y retención condicionan RF-016/017/018 y RNF-003.
- El caso no aporta servicio de autenticación, permisos, sistema de auditoría ni umbrales no funcionales; estos se detallarán con TI.

## Trazabilidad de diseño Fase 3

- RF-002/RF-003 → captura de PERSONA y PREDIO; SOLICITUD los relaciona.
- RF-004/RNF-001 → AUTORIZACION_DATOS, versión de política y sello temporal por solicitud.
- RF-005/RF-006/RF-012 → TIPO_DOCUMENTO, DOCUMENTO_SOLICITUD y ruta de subsanación en flujo.
- RF-007/RF-008/RF-009 → PAGO 1:N, radicado único y estados/historial solo al confirmar envío.
- RF-011 a RF-015 → VERIFICACION ligada a FUNCIONARIO y transiciones del proceso humano.
- RF-016/RF-017/RF-018 → DECISION_FINAL, CERTIFICADO, NOTIFICACION y rutas de aprobado/rechazado.
- RF-019/RNF-005 → HISTORIAL_ESTADO y eventos con actor y fecha.
- RF-020/RNF-004 → USUARIO_SISTEMA, ROL y USUARIO_ROL N:M.

Las cardinalidades, decisiones pendientes y exclusiones justificadas se describen en Modelo_Entidad_Relacion.md y Decisiones_Diseno_Fase_3.md.


## Trazabilidad de diseño Fase 4

- RF-002 a RF-006 → atributos de PERSONA, PREDIO, SOLICITUD, AUTORIZACION_DATOS y DOCUMENTO_SOLICITUD documentados campo a campo.
- RF-007 a RF-010 → operaciones de PagoService y RadicacionService; campos PAGO y radicado; consulta de estado.
- RF-011 a RF-015 → RevisionService y Verificacion; roles humanos conservados en la secuencia.
- RF-016 → DecisionService, DecisionFinal y Certificado; la firma productiva permanece pendiente.
- RF-017 y RF-018 → ArchivoService, NotificacionService y Certificado; servicios productivos no se presuponen.
- RF-019 y RF-020 → CuentaSistema, Funcionario y dependencias de autorización/auditoría descritas en el modelo.
- Diagrama de clases diferencia dominio, aplicación y puertos; diagrama de secuencia usa alt/opt/loop para errores, rechazo, subsanación y operaciones condicionales.

## Trazabilidad de pruebas — Fase 6

Cada caso CP enlaza solo identificadores ya definidos en Documento_Requisitos.md. Estado inicial de la suite: diseño/no ejecutado.

| Requisito | Casos de prueba |
|---|---|
| RF-001 | CP-001 |
| RF-002 | CP-002, CP-003, CP-004 |
| RF-003 | CP-002 |
| RF-004 | CP-007 |
| RF-005 | CP-005, CP-006, CP-007 |
| RF-006 | CP-002, CP-003, CP-005, CP-006, CP-011 |
| RF-007 | CP-007, CP-008 |
| RF-008 | CP-005, CP-007, CP-008, CP-009 |
| RF-009 | CP-007 |
| RF-010 | CP-018, CP-019 |
| RF-011 | CP-010 |
| RF-012 | CP-010, CP-011 |
| RF-013 | CP-012 |
| RF-014 | CP-013 |
| RF-015 | CP-014 |
| RF-016 | CP-014, CP-015, CP-016 |
| RF-017 | CP-015, CP-017 |
| RF-018 | CP-016, CP-017, CP-020, CP-021 |
| RF-019 | CP-010, CP-011, CP-012, CP-013, CP-014, CP-015, CP-016, CP-017, CP-018, CP-023 |
| RF-020 | CP-022 |
| RNF-002 | CP-024 |
| RNF-004 | CP-022 |
| RNF-005 | CP-023 |
| RNF-006 | CP-001, CP-024 |

Los casos CP-004, CP-006, CP-009, CP-011, CP-012, CP-013 y CP-014 declaran supuestos/reglas propuestas o brechas que requieren aprobación institucional. CP-022 y CP-023 requieren backend/autenticación; no son ejecutables contra el prototipo local. CP-024 quedó diseñado, pero sin inspección visual debido al bloqueo de acceso al servidor local observado en Fase 5. El detalle, datos, pasos y resultados esperados se conserva en el entregable 9.



## Auditoría de cierre — Fase 7 (16-12-2026)

### Resultado de inspección
- Los identificadores referenciados por los casos pertenecen a RF/RNF definidos; se inspeccionaron 24 casos (CP-001 a CP-024). No se ejecutaron.
- Modelo relacional y diccionario coinciden: 18 tablas y 117 campos.
- `npm run build` pasó con `tsc --noEmit` y Vite.
- La inspección visual del flujo confirma ramas de incompletitud, documento inválido, pago rechazado, subsanación, concepto desfavorable, rechazo y aprobación; revisar cruces de conectores con zoom.
- El flujograma separa los cierres sin radicar y distingue los actores con leyenda. El ER identifica con R01–R22 cada relación y enlaza los IDs a sus tablas en un índice visible y en `Modelo_Entidad_Relacion.md`. Las imágenes de flujo y ER se regeneran desde sus fuentes Draw.io con `12_Entrega_Final/render_drawio.py`. El ER y la secuencia conservan densidad por la cantidad de entidades y participantes; ampliar para revisar atributos y mensajes.

### Brechas funcionales observadas en prototipo
| Requisito | Hallazgo | Estado |
|---|---|---|
| RF-013 | El flujo del Técnico puede avanzar tras la revisión, pero no captura un concepto inicial diferenciado con evidencia estructurada. | Parcial en UI de demostración; caso CP-012 pendiente. |
| RF-014 | El perfil Profesional recorre la etapa técnica, pero no captura campos separados para ubicación, consulta a registros y resultado estructurado. | Parcial en UI de demostración; caso CP-013 pendiente. |
| RF-020 | El selector de perfil representa permisos de pantalla, no autentica ni impone autorización en servidor. | Solo demostrativo; CP-022 no ejecutable en frontend sin backend. |
| RF-019 / RNF-005 | Historial local de demostración no es bitácora inmutable y auditable. | No satisfecho como control productivo; CP-023 no ejecutable localmente. |

### Validación de navegador
`npm run build` completó correctamente. Se intentó abrir `http://localhost:5173/` desde el navegador de auditoría y recibió `ERR_CONNECTION_TIMED_OUT`; la persona usuaria confirmó después que el prototipo sí abre y funciona en su navegador local. No hice pruebas manuales independientes de interacción ni responsive. Los casos CP conservan su estado definido en el archivo de pruebas.

### Acciones y pendientes
Se completó `01_Analisis_del_Caso` con documentación derivada del PDF y se consolidó `12_Entrega_Final/README_Entrega.md`. No se cambió el proceso ni los estados. Pendiente de regenerar/contrastar PNG de clases y mejorar trazado de diagramas; pendiente de habilitar ambiente de navegador para pruebas manuales. Ver auditoría y decisiones pendientes en el README de entrega final.


