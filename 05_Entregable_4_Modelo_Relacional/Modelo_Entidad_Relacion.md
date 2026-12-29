# Modelo relacional SGSAN

**Alcaldía Municipal de Macondo · Secretaría de Planeación**  
**Versión:** 1.0, diseño lógico de Fase 3.  
**Base:** caracterización (Entregable 1), requisitos y trazabilidad (Entregable 8), coherentes con el PDF.

## Criterios de diseño

- Una persona puede presentar muchas solicitudes y cada solicitud pertenece a una persona solicitante.
- Un predio puede asociarse a muchas solicitudes históricas. Se conserva una entidad PREDIO reutilizable; el número predial se indexa pero no se declara único hasta confirmar cómo identifica unidades, lotes y propiedad horizontal.
- SOLICITUD tiene un radicado nullable único: es nulo mientras sea borrador/no formal; se asigna una sola vez al completar y confirmar el pago.
- HISTORIAL_ESTADO conserva eventos; no se duplica el estado actual en SOLICITUD. El estado actual se obtiene del evento más reciente.
- Se separan catálogos de estados, tipos documentales y roles de los registros transaccionales.
- Pagos son 1:N para conservar rechazos y reintentos; el comprobante se registra como documento ligado al intento correspondiente cuando proceda.
- Funcionario, verificación y decisión se mantienen separados para identificar quién hace cada actuación. Una decisión final por solicitud y un certificado como máximo son el alcance definido; recursos o revisiones posteriores no se presuponen.
- El modelo contempla identidad/cuenta abstracta para autorización por perfil; el proveedor de autenticación no se selecciona y no se almacenan contraseñas.

## Entidades y atributos

Convenciones: **PK** clave primaria; **FK** clave foránea; **UQ** restricción única; **?** permite nulo. Tipos expresados de forma lógica; el diccionario técnico fijará tipos/longitudes.

| Entidad | Atributos principales | Justificación |
|---|---|---|
| PERSONA | PK persona_id; tipo_documento; numero_documento UQ; nombres; apellidos; correo ?; telefono_principal ?; telefono_secundario ? | Identidad común del ciudadano y del funcionario; evita duplicar datos personales. |
| USUARIO_SISTEMA | PK usuario_id; FK persona_id UQ; proveedor_identidad; sujeto_externo ?; estado | Referencia a identidad autenticada, sin guardar secretos; necesario para RF-020 y auditoría. |
| ROL | PK rol_id; codigo UQ; nombre; descripcion ? | Catálogo de perfiles del sistema (ciudadano, técnico, profesional, secretario, gestión documental). |
| USUARIO_ROL | PK/FK usuario_id; PK/FK rol_id; asignado_en; vigente_hasta ? | Resuelve la relación N:M entre cuentas y perfiles, con vigencia de asignación. |
| FUNCIONARIO | PK funcionario_id; FK persona_id UQ; codigo_empleado ?; dependencia; activo | Datos funcionales del personal y vínculo único con PERSONA. |
| PREDIO | PK predio_id; numero_predial (indexado); direccion; barrio; lote ?; manzana ?; urbanizacion ?; piso_apartamento ? | Datos conocidos del predio; opcionales quedan nulos, y se reutiliza en solicitudes posteriores. |
| TRAMITE | PK tramite_id; codigo UQ; nombre; entidad; dependencia; tarifa_referencia ? | Catálogo del trámite; permite más tipos sin duplicar descripción/entidad por solicitud. |
| SOLICITUD | PK solicitud_id; radicado UQ ?; FK ciudadano_persona_id; FK predio_id; FK tramite_id; descripcion ?; fecha_creacion; fecha_radicacion ? | Caso transaccional que vincula solicitante, predio, trámite, radicado y descripción. |
| AUTORIZACION_DATOS | PK autorizacion_id; FK solicitud_id UQ; aceptada; version_politica; fecha_hora | Evidencia de aceptación de tratamiento y versión del aviso, vinculada al envío. |
| ESTADO_SOLICITUD | PK estado_id; codigo UQ; nombre; es_terminal | Catálogo controlado para etapas y resultados. |
| HISTORIAL_ESTADO | PK historial_id; FK solicitud_id; FK estado_id; FK actor_usuario_id ?; origen_evento; fecha_hora; observacion ? | Bitácora de cambios de estado, actor/origen, fecha y observación. |
| TIPO_DOCUMENTO | PK tipo_documento_id; codigo UQ; nombre; obligatorio_configurado | Catálogo para licencia, recibo de pago y otros soportes validados. |
| DOCUMENTO_SOLICITUD | PK documento_id; FK solicitud_id; FK tipo_documento_id; FK cargado_por_usuario_id ?; FK pago_id ?; nombre_archivo; uri_almacenamiento; mime_type; tamano_bytes; sha256 ?; validacion; fecha_subida | Metadatos de copias y subsanaciones; el contenido se conserva en repositorio externo, referenciado por URI. |
| PAGO | PK pago_id; FK solicitud_id; valor; moneda; canal; estado; referencia ?; fecha_hora ? | Cada intento y su resultado, monto, canal y referencia, sin asumir pasarela real. |
| VERIFICACION | PK verificacion_id; FK solicitud_id; FK funcionario_id; tipo; resultado; detalle ?; fecha_hora | Resultados documentales/técnicos asociados a funcionario y solicitud. |
| DECISION_FINAL | PK decision_id; FK solicitud_id UQ; FK secretario_funcionario_id; resultado; motivo ?; fecha_hora; referencia_firma ? | Decisión final motivada del Secretario, aprobada o rechazada; máximo una dentro del alcance. |
| CERTIFICADO | PK certificado_id; FK solicitud_id UQ; FK decision_id UQ; numero_certificado UQ; uri_original; uri_copia ?; estado_firma; fecha_expedicion | Metadatos y localizadores del original/copia emitidos tras decisión aprobatoria. |
| NOTIFICACION | PK notificacion_id; FK solicitud_id; canal; destinatario; tipo_evento; estado_envio; fecha_envio ? | Registro de notificaciones intentadas y sus resultados; canal de producción pendiente. |

## Catálogo inicial sugerido

`ESTADO_SOLICITUD` permite parametrizar los estados que aparecen en el flujo: `BORRADOR`, `INCOMPLETA`, `PENDIENTE_PAGO`, `PAGO_RECHAZADO`, `RADICADA`, `EN_REVISION_DOCUMENTAL`, `SUBSANACION_SOLICITADA`, `EN_VERIFICACION_TECNICA`, `CONCEPTO_DESFAVORABLE`, `EN_DECISION`, `RECHAZADA`, `APROBADA`, `EN_GESTION_DOCUMENTAL`, `DISPONIBLE` y `FINALIZADA`. Son valores iniciales de diseño; Planeación debe aprobar transiciones, reaperturas y cuáles son terminales. Los roles iniciales candidatos son ciudadano, Técnico, Profesional, Secretario y Gestión Documental y Archivo, según el alcance funcional.

## Cardinalidades y relaciones

| ID línea | Relación | Cardinalidad | Implementación / restricción |
|---|---|---|---|
| R01 | PERSONA — USUARIO_SISTEMA | 1:0..1 | Una identidad personal puede tener una cuenta; no se almacenan credenciales en el modelo. |
| R02 | PERSONA — FUNCIONARIO | 1:0..1 | Una persona puede tener perfil de funcionario. |
| R03 | USUARIO_SISTEMA — USUARIO_ROL | 1:0..N | Una cuenta puede tener varios roles. |
| R04 | ROL — USUARIO_ROL | 1:0..N | Un rol puede asignarse a varias cuentas. |
| R05 | PERSONA — SOLICITUD | 1:0..N | Una persona puede presentar múltiples solicitudes. |
| R06 | PREDIO — SOLICITUD | 1:0..N | El mismo predio puede reaparecer en solicitudes sucesivas. |
| R07 | TRAMITE — SOLICITUD | 1:0..N | Un tipo de trámite clasifica muchas solicitudes. |
| R08 | SOLICITUD — AUTORIZACION_DATOS | 1:0..1 | La autorización queda versionada por solicitud; requerida para envío según RF-004. |
| R09 | SOLICITUD — HISTORIAL_ESTADO | 1:1..N | Cada cambio de estado se conserva como evento. |
| R10 | ESTADO_SOLICITUD — HISTORIAL_ESTADO | 1:0..N | Un estado puede aparecer en muchos eventos de historial. |
| R11 | SOLICITUD — DOCUMENTO_SOLICITUD | 1:0..N | Licencia, recibo y subsanaciones se adjuntan sin columnas repetidas. |
| R12 | TIPO_DOCUMENTO — DOCUMENTO_SOLICITUD | 1:0..N | Catálogo de tipos de documento evita repetir nombres. |
| R13 | USUARIO_SISTEMA — DOCUMENTO_SOLICITUD | 1:0..N | Cuenta que carga el archivo; nula para archivo generado por sistema. |
| R14 | SOLICITUD — PAGO | 1:0..N | Intentos de pago se conservan; puede haber rechazo y reintento. |
| R15 | PAGO — DOCUMENTO_SOLICITUD | 1:0..N | Un soporte puede asociarse a un intento de pago; pago puede no requerir recibo en demo. |
| R16 | SOLICITUD — VERIFICACION | 1:0..N | Se registran revisión documental y verificaciones técnicas. |
| R17 | FUNCIONARIO — VERIFICACION | 1:0..N | Cada verificación identifica funcionario responsable. |
| R18 | SOLICITUD — DECISION_FINAL | 1:0..1 | Máximo una decisión final por solicitud en este alcance. |
| R19 | FUNCIONARIO — DECISION_FINAL | 1:0..N | Secretario que registra la decisión. |
| R20 | DECISION_FINAL — CERTIFICADO | 1:0..1 | Solo decisión aprobatoria habilita certificado. |
| R21 | SOLICITUD — CERTIFICADO | 1:0..1 | Certificado único por solicitud aprobada. |
| R22 | SOLICITUD — NOTIFICACION | 1:0..N | Puede notificarse recepción, subsanación y disponibilidad. |

**Convención de cardinalidad:** `1 : 0..N` significa un padre y cero o muchos registros asociados. El PNG muestra el identificador (R01–R22) y la cardinalidad sobre cada línea; el índice inferior identifica las dos tablas conectadas. Los mismos IDs se usan en esta tabla para facilitar el seguimiento entre dibujo y documentación.

## Restricciones de integridad

1. `PERSONA` tiene unicidad por tipo y número de documento; la forma de normalizar ceros, guiones y documentos extranjeros debe definirse antes de migración.
2. `USUARIO_SISTEMA.persona_id` y `FUNCIONARIO.persona_id` son únicos: máximo una cuenta y un perfil funcionario por persona. Las credenciales pertenecen a un proveedor de identidad no seleccionado.
3. `USUARIO_ROL` usa PK compuesta `(usuario_id, rol_id)`; roles repetidos no se duplican. Si se necesita conservar historial de asignaciones, la clave de asignación puede ampliarse con `asignado_en` y reglas de vigencia.
4. `SOLICITUD.radicado` es nullable y UNIQUE; solo se asigna al formalizar. La unicidad debe ser global o compuesta con vigencia/año según política de radicación que defina la Alcaldía.
5. FKs de solicitante, predio y trámite son obligatorias al crear solicitud formal; los borradores podrían posponer la creación de SOLICITUD o permitir FK predio nullable hasta completar, decisión física pendiente.
6. `AUTORIZACION_DATOS.solicitud_id`, `DECISION_FINAL.solicitud_id` y `CERTIFICADO.solicitud_id` son UQ para limitar a cero/uno. `CERTIFICADO.decision_id` también es UQ; CHECK requiere decisión aprobatoria para emitir certificado.
7. CHECK sobre `PAGO.valor >= 0`; código de moneda y estados por catálogo o enumeración validada. La tarifa se conserva como valor del intento, para no alterar pagos históricos si cambia la tarifa vigente.
8. `DOCUMENTO_SOLICITUD.tamano_bytes >= 0`; SHA-256 opcional hasta definir repositorio. No guardar el binario dentro de la base; aplicar control de acceso al URI y política archivística.
9. `HISTORIAL_ESTADO.fecha_hora` es obligatoria. Los eventos deben ser de solo adición; la última fecha determina el estado vigente. Debe validarse coherencia entre `origen_evento` y `actor_usuario_id`.
10. Una `VERIFICACION` identifica funcionario, tipo, resultado y fecha. Reglas de transición impiden avanzar si falta revisión requerida; estas restricciones operativas requieren transacción/aplicación además de FKs.
11. `DECISION_FINAL.resultado` CHECK `APROBADA | RECHAZADA`; rechazo exige motivo; aprobación habilita firma/certificado según validación legal.
12. No se define UNIQUE para `PREDIO.numero_predial`: evitar consolidar predios/unidades distintos por supuesto no verificado. Se recomienda índice y control de posible duplicado por aplicación/revisión humana.

## Normalización y entidades descartadas

El diseño busca 3FN: los atributos describen la entidad de su clave; catálogos eliminan textos repetidos; las asociaciones N:M usan `USUARIO_ROL`; historial, pagos, documentos y verificaciones son registros repetibles, no columnas numeradas. `PERSONA` es común a ciudadano y funcionario para no duplicar identidad. `CIUDADANO` no se crea como tabla separada porque es el rol de solicitante que referencia a PERSONA.

No se crean tablas para **visita**, **entidad externa**, **huella/fotografía** o **escritura**, porque la caracterización no las especifica y no se incorporan al alcance (RN-08; RF-014). No se modela un pago bancario real, sesión de pasarela, mensaje de firma ni almacenamiento documental productivo; son dependencias o propuestas simuladas. El estado actual no se duplica en SOLICITUD para evitar desincronización con HISTORIAL_ESTADO. Una tabla `DIRECCION` aparte no se justifica con los campos actuales y podría fragmentar datos no reutilizados.

## Cobertura respecto a requisitos funcionales

| Requisitos | Entidades que soportan la necesidad |
|---|---|
| RF-002, RF-003 | PERSONA, SOLICITUD, PREDIO |
| RF-004, RNF-001 | AUTORIZACION_DATOS, PERSONA, USUARIO_SISTEMA |
| RF-005, RF-006, RF-012 | DOCUMENTO_SOLICITUD, TIPO_DOCUMENTO, SOLICITUD, VERIFICACION |
| RF-007, RF-008, RF-009 | PAGO, SOLICITUD, HISTORIAL_ESTADO, ESTADO_SOLICITUD |
| RF-010, RF-018 | SOLICITUD, CERTIFICADO, NOTIFICACION, PERSONA/USUARIO_SISTEMA |
| RF-011, RF-013, RF-014, RF-015 | FUNCIONARIO, ROL, USUARIO_ROL, VERIFICACION |
| RF-016 | DECISION_FINAL, FUNCIONARIO, SOLICITUD |
| RF-017, RNF-003 | CERTIFICADO, DOCUMENTO_SOLICITUD |
| RF-019, RNF-005 | HISTORIAL_ESTADO, VERIFICACION, DECISION_FINAL, NOTIFICACION, USUARIO_SISTEMA |
| RF-020, RNF-004 | USUARIO_SISTEMA, ROL, USUARIO_ROL, FUNCIONARIO |
| RN-09 | PERSONA 1:N SOLICITUD; PREDIO 1:N SOLICITUD |

## Decisiones pendientes de diseño físico

- Gestor de base de datos, UUID/secuencias, tamaños de columnas y política de borrado/retención.
- Algoritmo de radicado, unicidad temporal y generación transaccional.
- Identificación de predio y política de deduplicación del número predial.
- Estados oficiales, transiciones permitidas, pausa/reinicio de plazo ante subsanación.
- Catálogo de documentos, MIME/tamaño, integridad y retención de binarios.
- Identidad del funcionario autenticado, delegaciones, perfiles y autenticación institucional.
- Forma de firma aceptada, archivo electrónico, notificación y firma vinculada al certificado.
- Política de datos y tiempo de conservación de consentimientos, historial y comunicaciones.
