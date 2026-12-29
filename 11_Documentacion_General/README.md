# Prueba Técnica Nexura · SGSAN

Diseño de solución para el trámite de Asignación de Nomenclatura de la Alcaldía Municipal de Macondo, Secretaría de Planeación.

## Estado

- Fase 1: análisis de PDF y plan.
- Fase 2: caracterización y requisitos desarrollados.
- Fase 3: flujograma automatizado y modelo relacional desarrollados.
- Fase 4: diccionario de datos y diagramas UML de clases y secuencia desarrollados.
- Fase 5: prototipo web React + Vite + TypeScript implementado como demostración local, sin backend.
- Fase 6: diseño de casos de prueba trazado a RF/RNF existentes; 24 casos, estado inicial no ejecutado.

## Entregables de Fase 3

- Entregable 2: `03_Entregable_2_Flujograma/Flujograma_Proceso.drawio`, `.png`, `.md`.
- Entregable 4: `05_Entregable_4_Modelo_Relacional/Modelo_Entidad_Relacion.drawio`, `.png`, `.md`.
- Documentación: `Arquitectura_Solucion.md`, `Decisiones_Diseno_Fase_3.md` y trazabilidad actualizada.

El pago, firma, notificación, almacenamiento y descarga digitales se representan como propuestas/simulaciones; no hay integración de producción.

## Entregables de Fase 4

- Entregable 5: 06_Entregable_5_Diccionario_Datos (XLSX y Markdown, 18 tablas y 117 campos).
- Entregable 6: 07_Entregable_6_Diagrama_Clases (PlantUML, PNG y documentación).
- Entregable 7: 08_Entregable_7_Diagrama_Secuencia (PlantUML, PNG y documentación).

## Entregable de Fase 5

- Entregable 3: `04_Entregable_3_Prototipo/` (código fuente, instrucciones y prototipo React navegable).
- Incluye recorrido ciudadano, consulta de estado, descarga de certificado de texto ficticio y bandejas por perfil. Pago, carga documental, actuaciones, firma y certificado son simulaciones locales.
- Ejecución: `cd 04_Entregable_3_Prototipo`, `npm install`, `npm run dev`. Ver el README del prototipo para los escenarios y límites.
- Validación ejecutada: `npm install` completado; `npm run build` completado.

## Entregable de Fase 6

- Entregable 9: `10_Entregable_9_Casos_Prueba/Casos_Prueba.xlsx` y `Casos_Prueba.md`.
- Incluye positivos, negativos y escenarios alternativos: validación de campos/documentos, pago, radicación, doble envío propuesto, subsanación, concepto desfavorable, aprobación/rechazo, consulta, disponibilidad del certificado, acceso por perfil e historial.
- La relación requisito-caso se detalla en `Trazabilidad_Requisitos.md`. Los casos están diseñados, no ejecutados; los pendientes de definición o de backend se identifican en cada caso.


## Auditoría de cierre — Fase 7

- Se inspeccionaron los nueve entregables, sus formatos fuente y las imágenes de diagramas. El inventario, evaluación y pendientes detallados están en `12_Entrega_Final/README_Entrega.md`.
- Modelo y diccionario coinciden en 18 tablas/117 campos; 24 casos referencian requisitos existentes y siguen no ejecutados.
- Compilación vigente: `npm run build` completado con éxito.
- Chrome y navegador integrado no alcanzaron el servidor local (`ERR_CONNECTION_TIMED_OUT`); no se certifican navegación funcional ni responsive desde navegador.
- Quedan brechas conocidas de UI para RF-013/RF-014, controles no productivos de RF-019/RF-020, alta densidad de diagramas y duplicación `generarCertificado` eliminada del fuente PlantUML; PNG no regenerado/contrastado.
- Análisis funcional, actores, reglas y supuestos derivados del PDF se consolidaron en `01_Analisis_del_Caso/`.

