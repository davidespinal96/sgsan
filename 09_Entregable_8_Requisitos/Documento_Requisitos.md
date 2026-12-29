# Documento de requisitos

**Sistema:** Sistema de Gestión de Solicitudes de Asignación de Nomenclatura (SGSAN)  
**Entidad:** Alcaldía Municipal de Macondo  
**Dependencia:** Secretaría de Planeación  
**Versión:** 1.0 de análisis  
**Base primaria:** Prueba técnica Nexura, páginas 1–7.

## 1. Introducción

Este documento define los requisitos verificables para una solución digital que apoye el trámite de Asignación de Nomenclatura desde la preparación y envío de la solicitud hasta la decisión, archivo y entrega del certificado. El proceso actual narrado es presencial y en papel; el portal, el pago electrónico, el radicado digital, las notificaciones y la descarga son propuestas para el SGSAN. El prototipo no representa una integración real de pago, firma ni gestión documental.

## 2. Objetivo

Establecer el comportamiento, actores, reglas y condiciones de calidad que permitan diseñar y evaluar el SGSAN de forma coherente con el trámite descrito, sin convertir vacíos del caso en obligaciones confirmadas.

## 3. Alcance

Incluye: información del trámite; identificación y datos de solicitante y predio; soportes; aceptación informada de datos; validación; simulación de pago; generación de radicado; consulta de estado; revisión por Técnico; verificación por Profesional; decisión del Secretario; archivo por Gestión Documental; y puesta a disposición del certificado aprobado. Incluye las vistas de ciudadano y funcionarios para prototipo navegable.

Excluye: backend y base real en el prototipo; transacción bancaria real; integraciones reales con catastro/registros/servicios; reconocimiento biométrico; determinación normativa de nomenclatura local; firma electrónica real; expediente archivístico productivo; cálculo automático de tiempos con suspensiones no definidas; y decisiones urbanísticas automatizadas.

## 4. Descripción del sistema

El SGSAN se plantea como aplicación web adaptable. El ciudadano informa datos personales y del predio, adjunta copias de licencia y recibo, y completa el envío conforme a requisitos aprobados. El sistema propone pago integrado y radicado digital. La entidad conserva la revisión humana: el Técnico valida soportes y concepto inicial; el Profesional valida ubicación y registros internos; el Secretario decide y firma; Gestión Documental custodia el certificado. El sistema propuesto comunica estados y habilita descarga una vez aprobada.

## 5. Actores y perfiles

| Actor | Responsabilidad del caso | Perfil previsto en SGSAN |
|---|---|---|
| Ciudadano | Diligencia formulario, entrega soportes y recibe certificado. | Crear solicitud, consultar estado y descargar resultado aprobado.
| Técnico de Planeación (Técnico 1) | Orienta, revisa documentación, emite concepto inicial, comunica y entrega certificado. | Bandeja de recepción, validación documental, solicitud de subsanación, concepto y notificación propuesta.
| Profesional de Planeación (Profesional 1) | Verifica ubicación y registros internos; emite concepto técnico. | Registrar verificaciones y concepto técnico.
| Secretario de Planeación, Jesús Pérez | Revisa, aprueba y firma documento final. | Registrar decisión y firmar por mecanismo validado; prototipo solo representa la acción.
| Gestión Documental y Archivo | Recibe y conserva original y copia. | Registrar recepción/archivo y disponibilidad de certificado.

Los permisos descritos para el portal son propuestas de diseño sujetas al esquema institucional de usuarios y delegaciones.

## 6. Reglas de negocio

| ID | Regla | Estado |
|---|---|---|
| RN-01 | La solicitud requiere formulario, copia del recibo de pago y copia de licencia de construcción. | Explícita; formulario y documentos descritos en el caso. |
| RN-02 | La tarifa narrada es $18.442 y el pago corregido se realiza por consignación en Banco de Bogotá. | Explícita en el relato con contradicción inicial; vigencia pendiente. |
| RN-03 | El formulario indica obligatorios dirección, barrio, número predial, tipo/número de documento y aceptación de términos de datos; lote, manzana, urbanización y piso/apartamento son adicionales. | Explícita. La obligatoriedad de datos de contacto queda ambigua. |
| RN-04 | El tiempo indicado para expedición es 10 días hábiles desde que la solicitud está formalmente completa. | Explícita; eventos que suspenden o reinician cómputo pendientes. |
| RN-05 | Técnico 1 revisa integridad y viabilidad inicial; Profesional 1 verifica ubicación/registros y emite concepto técnico. | Explícita. |
| RN-06 | El Secretario Jesús Pérez revisa, aprueba y firma el certificado final. | Explícita; suplencias no descritas. |
| RN-07 | Gestión Documental y Archivo recibe original y copia; Técnico 1 llama y entrega el original presencialmente. | Explícita. |
| RN-08 | No se solicitan escrituras en el formulario descrito. | Explícita por respuesta del Técnico 1. |
| RN-09 | Una persona puede presentar múltiples solicitudes a lo largo del tiempo. | Requisito de modelado expreso en el PDF, pág. 6. |
| RN-10 | Las condiciones para radicación digital y el pago integrado se proponen para el sistema; no describen el procedimiento actual. | Propuesta de diseño. |

## 7. Requisitos funcionales

Todos los RF/RNF siguientes son requisitos propuestos para solución digital, salvo donde se cita una regla explícita del caso. La especificación señala validaciones y excepciones; las dependencias pendientes limitan producción.

| ID | Tipo | Nombre | Especificación verificable | Prioridad | Historia | Actor principal | Reglas | Funcionalidad prevista |
|---|---|---|---|---|---|---|---|---|
| RF-001 | RF | Consultar información del trámite | El portal presentará entidad, propósito, requisitos documentales, campos del formulario, tarifa publicada, canal de pago y plazo indicado, con aviso de que tarifa/cuenta requieren validación institucional antes de producción. | Alta | HU-001 | Ciudadano | RN-01,RN-02,RN-04 | Información y requisitos |
| RF-002 | RF | Registrar datos del solicitante | El formulario capturará nombre completo, tipo y número de documento, correo, teléfonos y breve descripción. La obligatoriedad de correo/teléfono/descripción queda configurable y pendiente de aprobación; el sistema no los declara obligatorios por inferencia. | Alta | HU-002 | Ciudadano | RN-03 | Formulario ciudadano |
| RF-003 | RF | Registrar datos del predio | El formulario exigirá dirección, barrio y número predial; permitirá capturar lote, manzana, urbanización y piso/apartamento como opcionales. | Alta | HU-002 | Ciudadano | RN-03 | Formulario de predio |
| RF-004 | RF | Registrar aceptación de tratamiento de datos | Antes de enviar, el portal mostrará la finalidad y aviso/política institucional aplicable y registrará la decisión y versión presentada. Sin aceptación no se completará el envío; el texto definitivo depende de política aprobada. | Alta | HU-003 | Ciudadano | RN-03 | Consentimiento y privacidad |
| RF-005 | RF | Adjuntar soportes | El ciudadano podrá cargar copia de licencia de construcción y recibo/comprobante de pago; el formulario diligenciado se conserva como parte de la solicitud. Los tipos, tamaños y formatos permitidos serán configurables tras validación. | Alta | HU-004 | Ciudadano | RN-01 | Carga documental |
| RF-006 | RF | Validar integridad de formulario y documentos | El sistema comprobará los campos que la entidad apruebe como obligatorios, aceptación y presencia/legibilidad técnica básica de archivos. Si falta información, indicará los elementos faltantes y mantendrá la solicitud como borrador/incompleta, sin radicado definitivo. | Alta | HU-004 | Ciudadano | RN-01,RN-03 | Validación y subsanación |
| RF-007 | RF | Simular pago electrónico | El modo demostración permitirá simular aprobación o rechazo de pago y mostrará resultado. En el sistema real, la integración con pasarela/banco y conciliación se condiciona a contrato, credenciales y confirmación institucional; el caso solo describe consignación. | Alta | HU-005 | Ciudadano | RN-02,RN-10 | Pago demostrativo |
| RF-008 | RF | Radicar solicitud completa | Tras completar los requisitos digitales aprobados y contar con confirmación de pago válida, el sistema generará identificador único, fecha/hora y estado inicial. No radicará con pago rechazado o datos/documentos requeridos pendientes. | Alta | HU-006 | Ciudadano / Sistema | RN-01,RN-02,RN-10 | Radicación |
| RF-009 | RF | Confirmar radicación | El sistema presentará comprobante con radicado, resumen y fecha; informará el plazo de 10 días hábiles indicado por el caso, sujeto a reglas validadas sobre cómputo y subsanación. | Alta | HU-006 | Ciudadano | RN-04,RN-10 | Confirmación |
| RF-010 | RF | Consultar estado de solicitud | El ciudadano podrá consultar el estado y novedades por radicado mediante mecanismo de verificación de identidad aprobado, sin exponer datos a terceros. | Alta | HU-007 | Ciudadano | RN-10 | Consulta de estado |
| RF-011 | RF | Gestionar bandeja de recepción | El sistema mostrará solicitudes radicadas al personal autorizado para iniciar revisión y asignar/registrar responsable funcional; conservará etapa y fecha. | Alta | HU-008 | Técnico de Planeación | RN-05,RN-10 | Bandeja administrativa |
| RF-012 | RF | Revisar documentos y solicitar subsanación | El Técnico registrará resultado documental. Si faltan/son ilegibles soportes, registrará observaciones concretas y solicitará corrección; la solicitud pasará a estado de subsanación, y la notificación será una propuesta digital. | Alta | HU-008 | Técnico de Planeación | RN-01,RN-05,RN-10 | Revisión documental |
| RF-013 | RF | Registrar concepto inicial del Técnico | El Técnico documentará concepto de viabilidad inicial y fecha, y remitirá la solicitud completa al Profesional; el sistema impedirá avanzar si revisión documental está pendiente o desfavorable. | Alta | HU-009 | Técnico de Planeación | RN-05 | Concepto del Técnico |
| RF-014 | RF | Registrar verificación técnica | El Profesional registrará verificación de ubicación del predio y consultas a registros internos, el resultado y concepto técnico. El sistema no presume visita de campo ni consulta externa. | Alta | HU-009 | Profesional de Planeación | RN-05 | Validación técnica |
| RF-015 | RF | Gestionar concepto técnico desfavorable | Ante concepto desfavorable, el Profesional registrará motivo y observaciones; la solicitud no avanzará a aprobación hasta decisión/acción que la entidad defina. La comunicación al ciudadano y efecto final requieren procedimiento institucional validado. | Alta | HU-010 | Profesional de Planeación | RN-05,RN-10 | Ruta desfavorable |
| RF-016 | RF | Registrar aprobación o rechazo final | El Secretario autorizado revisará el expediente y registrará decisión, fecha y observación. La aprobación habilitará expedición; el rechazo guardará motivación y bloqueará certificado aprobado. Firma electrónica/digital y fundamento del flujo deben validarse jurídicamente. | Alta | HU-011 | Secretario de Planeación | RN-06,RN-10 | Decisión final |
| RF-017 | RF | Archivar certificado y expediente | Tras aprobación y firma válida, Gestión Documental recibirá/registrará documento final y copia con metadatos de archivo. La conservación electrónica del prototipo es simulada; expediente de producción sujeto a instrumentos archivísticos aprobados. | Alta | HU-012 | Gestión Documental y Archivo | RN-07,RN-10 | Archivo |
| RF-018 | RF | Entregar certificado y notificar | El sistema permitirá consultar/descargar certificado aprobado y notificará disponibilidad por canal digital autorizado; en el modo demostración la descarga será simulada. No reemplaza automáticamente la entrega física vigente descrita en el caso. | Alta | HU-012 | Ciudadano / Técnico / Gestión Documental | RN-07,RN-10 | Entrega y notificación |
| RF-019 | RF | Conservar historial de actuaciones | El sistema registrará usuario/rol, fecha/hora, transición de estado, concepto/decisión y referencia documental para trazabilidad, respetando acceso autorizado y conservación definida. | Media | HU-013 | Personal autorizado / Sistema | RN-05,RN-06,RN-10 | Auditoría |
| RF-020 | RF | Controlar acceso por perfiles | El sistema permitirá funciones según perfil: ciudadano, Técnico, Profesional, Secretario y Gestión Documental; impedirá ejecutar decisiones o acciones fuera del perfil. Perfiles deben mapearse a cuentas institucionales. | Alta | HU-013 | Todos los actores internos | RN-05,RN-06,RN-10 | Autorización |
| RNF-001 | RNF | Protección de datos personales | La implementación limitará captura/uso de datos a finalidad informada, protegerá su acceso por rol y permitirá evidenciar autorización/versionado conforme a política institucional y marco de Ley 1581. | Alta | HU-003,HU-013 | Ciudadano / Responsable institucional | RN-03,RN-10 | Seguridad y privacidad |
| RNF-002 | RNF | Accesibilidad y diseño adaptable | Las vistas principales deben poder operarse con teclado, tener etiquetas asociadas a controles, mensajes de error textuales y distribución usable en móvil y escritorio; los criterios se verificarán manualmente y con herramientas de accesibilidad antes de aceptación. | Media | HU-001,HU-002,HU-007 | Ciudadano / Personal | RN-10 | Usabilidad y accesibilidad |
| RNF-003 | RNF | Integridad y disponibilidad documental | La solución productiva conservará autenticidad, integridad, disponibilidad y fechas de documentos electrónicos conforme al régimen administrativo aplicable y a tablas/instrumentos archivísticos de la entidad. | Alta | HU-012,HU-013 | Gestión Documental / Administrador | RN-07,RN-10 | Integridad/archivo |
| RNF-004 | RNF | Seguridad de sesión y transporte | La solución productiva protegerá credenciales y transmisión mediante controles aprobados por la política de seguridad institucional; sesiones administrativas autenticadas y con privilegios mínimos. Parámetros de cifrado y sesiones se fijarán en diseño técnico. | Alta | HU-013 | Personal / Administrador | RN-10 | Seguridad técnica |
| RNF-005 | RNF | Trazabilidad verificable | Las actuaciones críticas (radicación, pagos confirmados, conceptos, decisiones, firma, archivo y entrega) deberán quedar consultables con actor, sello temporal y referencia del objeto, sin permitir edición silenciosa del historial. | Alta | HU-013 | Auditor / Personal autorizado | RN-05,RN-06,RN-10 | Auditabilidad |
| RNF-006 | RNF | Compatibilidad de navegadores y adaptación | El prototipo y solución web deben conservar contenido e interacciones principales en navegadores modernos de escritorio y móvil; las versiones/navegadores soportados se definirán y publicarán en la puesta en producción. | Media | HU-001,HU-007 | Ciudadano / Personal | RN-10 | Compatibilidad |

## 8. Requisitos no funcionales

Los RNF están incluidos en la tabla anterior. RNF-001 a RNF-006 definen criterios verificables de privacidad, accesibilidad, integridad, seguridad, auditabilidad y compatibilidad. Los parámetros técnicos (por ejemplo, perfiles criptográficos, versiones soportadas y retención) deben concretarse en arquitectura y políticas institucionales antes de producción.

## 9. Historias de usuario y criterios de aceptación

Cada historia tiene criterios positivos, alternativos o de error. Los criterios del pago y la descarga corresponden a simulación de prototipo.

| ID | Historia de usuario | Requisitos relacionados | Criterios de aceptación verificables |
|---|---|---|---|
| HU-001 | Como ciudadano, quiero consultar el trámite, requisitos, costo y plazo, para saber qué necesito antes de comenzar. | RF-001; RNF-002; RNF-006 | La página identifica Alcaldía de Macondo y Secretaría de Planeación; muestra copias de licencia y pago, campos conocidos, $18.442 y 10 días hábiles con notas de validación; en móvil el contenido permanece disponible. |
| HU-002 | Como ciudadano, quiero registrar mis datos y los del predio, para identificarme y solicitar nomenclatura para mi propiedad. | RF-002; RF-003; RNF-002 | Campos requeridos confirmados por el caso se validan; campos opcionales quedan claramente marcados; valores opcionales vacíos no bloquean envío; formato inválido muestra mensaje asociado sin borrar datos. |
| HU-003 | Como ciudadano, quiero conocer y aceptar el tratamiento de mis datos, para enviar mi solicitud con información sobre su uso. | RF-004; RNF-001 | Se presenta aviso aprobado; la decisión y versión quedan asociadas; sin aceptación no se envía; el usuario puede abrir la política completa. |
| HU-004 | Como ciudadano, quiero adjuntar la licencia y el comprobante de pago y corregir faltantes, para presentar una solicitud completa. | RF-005; RF-006; RF-012 | Archivos requeridos se adjuntan; formatos/tamaño inválidos generan error legible; al faltar un archivo el sistema conserva borrador y lista el faltante; subsanar permite volver a validar. |
| HU-005 | Como ciudadano, quiero conocer el resultado de la simulación del pago, para saber si puedo continuar con la demostración de radicación. | RF-007 | Resultado aprobado continúa; rechazo no genera radicado, indica causa simulada y permite intentar de nuevo; la interfaz señala que pago real no está integrado. |
| HU-006 | Como ciudadano, quiero recibir un número de radicado y comprobante cuando se complete el envío, para acreditar y consultar mi solicitud. | RF-008; RF-009 | Solicitud completa con confirmación genera identificador único y resumen; pago rechazado o dato/documento obligatorio faltante no genera radicado; la fecha y plazo se muestran. |
| HU-007 | Como ciudadano, quiero consultar el estado y obtener el certificado aprobado, para conocer el avance y recibir el resultado del trámite. | RF-010; RF-018; RNF-002; RNF-006 | Radicado válido con verificación aprobada devuelve estado; radicado desconocido no revela datos; certificado no aprobado no permite descarga; certificado aprobado se presenta como archivo de demostración. |
| HU-008 | Como Técnico de Planeación, quiero recibir solicitudes y validar documentos, para iniciar la revisión de expedientes completos. | RF-011; RF-012 | Solicitud aparece en bandeja autorizada; faltantes/ilegibilidad permiten registrar observación y solicitar subsanación; las solicitudes sin soporte requerido no avanzan. |
| HU-009 | Como funcionario de Planeación, quiero registrar los conceptos de revisión documental y técnica, para dejar evidencia del análisis del predio y del expediente. | RF-013; RF-014 | El Técnico registra concepto inicial y remite; el Profesional registra verificación de ubicación y registros internos; no se marca visita de campo automáticamente; los estados y autores quedan identificados. |
| HU-010 | Como Profesional de Planeación, quiero registrar un concepto técnico desfavorable y sus motivos, para detener el flujo y sustentar la actuación. | RF-015 | Concepto desfavorable exige motivo; impide paso de aprobación hasta resolución; observación queda asociada a solicitud; forma de notificación/resultado final sigue regla institucional pendiente. |
| HU-011 | Como Secretario de Planeación, quiero aprobar o rechazar el expediente y registrar la decisión, para resolver la solicitud según la revisión realizada. | RF-016 | Solo perfil Secretario accede a decidir; aprobación habilita expedición; rechazo requiere motivo y bloquea certificado aprobado; toda decisión registra responsable y fecha; firma real no se simula como firma válida. |
| HU-012 | Como Gestión Documental y Archivo, quiero recibir el certificado aprobado y registrar su archivo, para custodiar el documento y habilitar su entrega. | RF-017; RF-018; RNF-003 | Solo aprobación válida permite archivo; se guardan referencias a original/copia; ciudadano puede descargar únicamente certificado aprobado; el prototipo marca descarga simulada. |
| HU-013 | Como funcionario autorizado, quiero acceder únicamente a las acciones de mi perfil y consultar el historial, para proteger el expediente y mantener trazabilidad. | RF-019; RF-020; RNF-001; RNF-004; RNF-005 | Acción fuera de rol se deniega; actuaciones críticas muestran actor, fecha, estado y referencia; el historial no se modifica silenciosamente; accesos cumplen política de datos. |

## 10. Prioridades

**Alta:** indispensable para completar el ciclo principal de solicitud, evaluación, decisión y certificado; su ausencia impide el objetivo del trámite. **Media:** necesaria para control, calidad o operación segura, pero el flujo central puede demostrarse sin ella. Las prioridades son de planificación del SGSAN, no son prioridades declaradas por el PDF. No se asignan requisitos de prioridad baja en esta versión porque no se identificaron funciones de alcance menor justificadas.

## 11. Restricciones

- La fuente de verdad del procedimiento actual es el caso del PDF; no incorporar requisitos locales no confirmados.
- El prototipo será frontend demostrativo sin backend, base real, transacción bancaria ni firma válida.
- Los 10 días hábiles y la tarifa $18.442 son datos del caso, no garantías actuales hasta que la entidad valide vigencia y forma de cómputo.
- La revisión técnica y decisión continúan a cargo de funcionarios; no automatizar el juicio técnico.
- No exigir escrituras, huella o foto con la evidencia disponible.
- No asumir visita física ni consulta de terceros.
- No se incluye autenticación, pasarela, almacenamiento o servicio de notificaciones productivos sin selección y contratación institucional.

## 12. Supuestos y dependencias

| ID | Tipo | Descripción | Dependencia / validación requerida |
|---|---|---|---|
| AP-01 | Supuesto | El formulario digital conservará campos obligatorios explícitos del caso y marcará como opcionales los datos adicionales. | Secretaría de Planeación aprueba formulario y obligación de campos personales. |
| AP-02 | Supuesto | Una solicitud digital completa necesitará soportes equivalentes y evidencia de pago antes de radicado definitivo. | Definir si se acepta comprobante electrónico y cómo se concilia pago. |
| AP-03 | Propuesta | Pago web y canal de notificación se simulan en prototipo. | Convenio bancario/pasarela, política de notificación electrónica y aceptación del ciudadano. |
| AP-04 | Propuesta | Firma y archivo electrónicos se representarán en pantallas, no como actos o expediente válidos. | Validación jurídica, política de firma y gestión documental. |
| DEP-01 | Dependencia | Norma municipal/acto administrativo de competencia, requisitos y tarifa. | Alcaldía / Secretaría Jurídica. |
| DEP-02 | Dependencia | Política de tratamiento de datos, aviso, finalidad y autorización. | Responsable institucional de datos personales. |
| DEP-03 | Dependencia | Sistema de cuentas, perfiles, auditoría, hosting y seguridad. | Tecnología y seguridad de la información. |
| DEP-04 | Dependencia | Tabla de retención, expediente electrónico y conservación. | Gestión Documental y Archivo. |
| DEP-05 | Dependencia | Reglas de subsanación, rechazo, recursos, suspensión y notificación. | Secretaría de Planeación / Jurídica. |
| DEP-06 | Dependencia | Integración bancaria, verificación de comprobantes, catastro/registros y canal de salida. | Convenios, disponibilidad y autorizaciones institucionales. |

## 13. Trazabilidad

La tabla maestra de [Trazabilidad_Requisitos.md](../11_Documentacion_General/Trazabilidad_Requisitos.md) relaciona cada RF/RNF con historias, actores, reglas y funcionalidades previstas. La trazabilidad se mantendrá como referencia para los diagramas, modelo de datos, prototipo y casos de prueba de fases posteriores.

## 14. Referencias normativas verificadas

## Referencias normativas verificadas

- [Ley 1437 de 2011 (CPACA), Gestor Normativo de Función Pública](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=41249), texto consultado con modificaciones: artículos 53A y 56–58 son relevantes para medios electrónicos, aceptación de notificación electrónica, actos administrativos electrónicos y archivo. La norma no resuelve por sí sola el procedimiento de nomenclatura local.
- [Ley 527 de 1999, Gestor Normativo de Función Pública](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=4276): reconocimiento jurídico de mensajes de datos y reglas de firmas; la solución no presupone que ciudadano deba aportar firma digital.
- [Ley 1581 de 2012, Gestor Normativo de Función Pública](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981): datos personales, autorización, finalidades y principios de tratamiento.
- [Ley 2052 de 2020, Gestor Normativo de Función Pública](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=140250), y [Decreto 088 de 2022](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=175866): marco de racionalización, digitalización y automatización de trámites territoriales y lineamientos relacionados.

Estas fuentes justifican requisitos de manejo digital general; no se atribuyen a Macondo normas urbanísticas, tarifa, obligatoriedad de firma/huella ni términos distintos a los expresos del caso. Referencia legal sustantiva municipal y acto de tarifa: pendientes de la entidad.

