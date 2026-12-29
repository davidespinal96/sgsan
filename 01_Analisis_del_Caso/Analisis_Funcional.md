# Análisis funcional del caso SGSAN

## Fuente y contexto
La fuente primaria es `00_Fuente/Prueba_Tecnica_Original.pdf` (7 páginas). El caso describe la asignación de nomenclatura atendida presencialmente en la Alcaldía Municipal de Macondo, Secretaría de Planeación.

## Necesidad
El ciudadano necesita solicitar el certificado de nomenclatura de un predio. La atención narrada exige formulario, copia del comprobante de pago y copia de licencia de construcción; la entidad revisa documentos y ubicación/registros antes de que el Secretario decida, firme y remita el original y copia a Gestión Documental. El ciudadano recibe aviso telefónico y recoge el original.

## Hallazgos expresos
- Tarifa narrada: $18.442; el diálogo corrige la instrucción inicial de ventanilla 2 a consignación en Banco de Bogotá, cuenta corriente indicada en el PDF. No debe publicarse en producción sin confirmación.
- Plazo narrado: diez días hábiles desde que la solicitud está formalmente completa.
- Datos explícitos: dirección, barrio, número predial, tipo y número de identificación; campos adicionales lote, manzana, urbanización y piso/apartamento; aceptación del uso de datos personales.
- No se piden escrituras; no se especifican huellas, fotografías, visitas ni integraciones externas.
- Una persona puede tramitar múltiples solicitudes.

## Propuesta digital
Portal, radicación en línea, pago electrónico, consulta y notificaciones digitales, archivo electrónico y descarga son decisiones de diseño para SGSAN. La revisión técnica y la decisión permanecen humanas. El prototipo simula esos actos y no ejecuta servicios productivos.

## Artefactos relacionados
Ver [Matriz de caracterización](../02_Entregable_1_Caracterizacion/Matriz_Caracterizacion.md), [Documento de requisitos](../09_Entregable_8_Requisitos/Documento_Requisitos.md) y [Trazabilidad](../11_Documentacion_General/Trazabilidad_Requisitos.md).
