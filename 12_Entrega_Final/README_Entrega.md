# Entrega final y auditoría — Prueba Técnica Nexura / SGSAN

**Entidad:** Alcaldía Municipal de Macondo · **Dependencia:** Secretaría de Planeación  
**Fecha de auditoría:** 16 de diciembre de 2026  
**Base:** PDF original de siete páginas y entregables del proyecto.

## Resultado ejecutivo
Los nueve entregables existen y su contenido fue inspeccionado. La compilación TypeScript/Vite finaliza sin errores. El modelo y el diccionario coinciden en 18 tablas y 117 campos; hay 20 RF, 6 RNF, 13 historias y 24 casos vinculados a identificadores existentes. Las salidas DOCX/PDF/Markdown del documento de requisitos contienen los identificadores principales y el PDF tiene ocho páginas.

**Estado global: consolidado con observaciones; no se certifica como aprobado para producción.** Los casos están diseñados y no ejecutados. No se pudo completar una sesión funcional en navegador: tanto el navegador integrado como Chrome obtuvieron `ERR_CONNECTION_TIMED_OUT` al acceder al Vite local. La compilación y la inspección estática del código sí se completaron. El perfil administrativo es un selector demostrativo, no autenticación/autorización. El soporte de RF-013/RF-014 es parcial en la interfaz: el prototipo no registra de forma diferenciada el concepto inicial del Técnico y la verificación técnica estructurada del Profesional. El ER y la secuencia son densos y conviene ampliarlos al revisar atributos o mensajes; el flujograma separa los finales y distingue actores mediante color. La carpeta `01_Analisis_del_Caso` se completó en esta fase con resúmenes derivados del PDF.

## Inventario y estado de validación

| # | Entregable | Ubicación | Estado auditado |
|---:|---|---|---|
| 1 | Matriz de caracterización | `02_Entregable_1_Caracterizacion/` (`.xlsx`, `.md`) | Inspeccionada; preguntas/campos caracterizados con evidencia, vacíos y propuestas. XLSX con filtro, encabezados y ajuste; celdas vacías de títulos/áreas combinadas son de formato. |
| 2 | Flujograma | `03_Entregable_2_Flujograma/` (`.drawio`, `.png`, `.md`) | Rutas ordenadas, transiciones principales rectas y finales separados para no enviado, abandono y trámite completado. XML y PNG revisados; rutas alternativas distinguibles. |
| 3 | Prototipo web | `04_Entregable_3_Prototipo/` | `npm run build` pasó (TypeScript + Vite). Código de formularios, pago/radicado demo, consulta, perfil y transiciones inspeccionado. Interacción visual/e2e pendiente por timeout del navegador. |
| 4 | Modelo relacional | `05_Entregable_4_Modelo_Relacional/` (`.drawio`, `.png`, `.md`) | 18 entidades y 22 relaciones. Líneas diferenciadas por color, IDs R01–R22 y un índice que nombra las tablas conectadas; multiplicidades coinciden con la tabla del Markdown. |
| 5 | Diccionario de datos | `06_Entregable_5_Diccionario_Datos/` (`.xlsx`, `.md`) | Inspeccionado; coincide con modelo: 18 tablas, 117 campos. Excel tiene filtros, encabezados y ajuste de texto. Tipos físicos/longitudes son propuestas. |
| 6 | Diagrama de clases | `07_Entregable_6_Diagrama_Clases/` (`.puml`, `.png`, `.md`) | Fuente depurado y PNG regenerado desde sus definiciones; responsabilidades y operaciones documentadas. La imagen presenta las clases por capas y un índice de relaciones/multiplicidades; leer ampliada. |
| 7 | Diagrama de secuencia | `08_Entregable_7_Diagrama_Secuencia/` (`.puml`, `.png`, `.md`) | Fuente, imagen y descripción sincronizadas. Las revisiones quedan dentro de la rama de pago confirmado; incluye `alt`, `opt`, `loop`, devolución y decisión final. Imagen extensa, requiere ampliación. |
| 8 | Documento de requisitos | `09_Entregable_8_Requisitos/` (`.docx`, `.pdf`, `.md`) | Inspeccionados; 20 RF, 6 RNF, 13 HU y criterios verificables. DOCX/PDF legibles y con IDs principales. Revisión jurídica de aplicación local pendiente. |
| 9 | Casos de prueba | `10_Entregable_9_Casos_Prueba/` (`.xlsx`, `.md`) | 24 casos inspeccionados; referencias pertenecen a requisitos existentes. Casos no ejecutados; varios marcan expresamente reglas pendientes o límites del prototipo. |

## Archivos de apoyo
- Fuente: `00_Fuente/Prueba_Tecnica_Original.pdf` (7 páginas; inspección de texto por página).
- Análisis consolidado: `01_Analisis_del_Caso/` (cuatro Markdown creados al cierre: análisis funcional, actores, reglas, vacíos/supuestos).
- Arquitectura/decisiones/trazabilidad: `11_Documentacion_General/`.
- Esta auditoría e inventario: `12_Entrega_Final/README_Entrega.md`.

## Correcciones y consolidación de Fase 7
1. Se completó `01_Analisis_del_Caso`, que estaba vacío, con resúmenes trazables al PDF.
2. Se comprobó igualdad de campos entre modelo y diccionario (18 tablas / 117 campos) y se verificaron referencias de requisitos de los 24 casos.
3. Se actualizó la trazabilidad con resultados, límites de la inspección y estado de pruebas; se actualizaron los README general y del prototipo para no afirmar ejecución funcional de navegador.
4. Se sincronizaron el fuente, la imagen y las descripciones de clases y secuencia. La secuencia ahora limita radicación y revisión a la rama de pago confirmado y alinea sus mensajes con métodos de las clases.
5. Se reorganizaron las rutas del flujograma y se separaron las salidas sin radicado. En el ER se identificaron por color e ID las 22 relaciones y se agregó un índice explícito de tablas conectadas; las cardinalidades se sincronizaron con el Markdown.

## Trazabilidad de coherencia
Actores consistentes: Ciudadano, Técnico de Planeación, Profesional de Planeación, Secretario de Planeación (Jesús Pérez) y Gestión Documental y Archivo. El estado actual presencial se diferencia de la propuesta digital. Campos personales y del predio se reflejan en `PERSONA`, `PREDIO` y `SOLICITUD`; soportes, pago, estado/historial, verificación, decisión, certificado y notificación tienen entidades relacionadas. El modelo normalizado reutiliza personas y predios y vincula solicitudes repetidas.

La matriz maestra de RF/RNF → HU, actor, regla y funcionalidad/casos está en `11_Documentacion_General/Trazabilidad_Requisitos.md`. La verificación de nombres de campo entre modelo y diccionario fue automatizada por lectura de sus tablas. Los PNG de Draw.io se regeneraron mediante `12_Entrega_Final/render_drawio.py`; clases y secuencia, mediante `12_Entrega_Final/render_uml.py`. Los fuentes Draw.io son XML editables. No se ejecutó un validador PlantUML oficial; conviene abrir los `.puml` en un renderer compatible antes de publicación formal.

## Cómo visualizar los diagramas
- **Draw.io:** abrir los archivos `.drawio` desde diagrams.net (Archivo → Abrir desde → Dispositivo) o desde una instalación de Draw.io. Las líneas del ER llevan IDs R01–R22; el índice al pie permite identificar sus extremos y cardinalidades.
- **PlantUML:** abrir `.puml` con un renderer PlantUML compatible. Los PNG de clases/secuencia son imágenes de consulta generadas por el script local `12_Entrega_Final/render_uml.py`; si cambia el fuente, volver a ejecutar ese script. La representación conserva el contenido principal, no sustituye la validación con PlantUML oficial.

## Cómo ejecutar el prototipo
Requiere Node.js 20+ y npm. En PowerShell:

```powershell
cd .\04_Entregable_3_Prototipo
npm install
npm run dev
```

Abrir la dirección que Vite muestre, normalmente `http://localhost:5173`. Para compilar: `npm run build`; para servir el bundle: `npm run preview`. Los casos semilla son ficticios. El selector de perfiles no autentica; `localStorage` guarda datos locales y se puede usar **Restaurar casos ficticios** para reiniciar. La carga solo conserva nombres de archivo. Pago, firma, archivo, notificaciones y certificado son simulaciones; el certificado descargado es texto sin validez administrativa.

## Supuestos y decisiones pendientes de validación humana
- Confirmar tarifa/cuenta/canal bancario y plazo de diez días hábiles, incluyendo inicio, suspensiones y subsanaciones.
- Aprobar campos obligatorios, formatos y límites de adjuntos, reglas de pago/radicación y tratamiento de documentos.
- Definir rechazo, subsanación, recursos, estados oficiales y efecto de un concepto desfavorable.
- Validar autenticación/autorización institucional, firma electrónica/digital aplicable, identidad, notificación, canal de consulta y privacidad.
- Definir repositorio, expediente electrónico, conservación y controles archivísticos.
- Confirmar si las operaciones del prototipo deben mostrar por separado concepto inicial del Técnico y verificación/concepto del Profesional; hoy son brechas conocidas de RF-013/RF-014.
- Abrir los dos archivos Draw.io en diagrams.net para confirmar visualmente en la instalación de entrega que el ruteo editable se conserva como se ve en los PNG; los XML se comprobaron y no tienen conexiones huérfanas.
- Ejecutar pruebas manuales de todos los recorridos, roles, validación responsive/teclado y descargas en navegador habilitado; ejecutar los 24 casos contra una versión de prueba cuando haya backend.

## Limitaciones conocidas
No hay backend, API, base de datos, proveedor de identidad, pasarela, firma válida, notificación productiva, repositorio documental ni integración externa. El navegador de auditoría aislado no pudo conectarse al puerto local, aunque la persona usuaria confirmó que el prototipo sí funciona en su navegador. La ejecución manual detallada y responsive aún queda pendiente. Las capturas PNG de los diagramas se inspeccionaron a nivel visual; la legibilidad de detalle depende del zoom. No se certifica validez jurídica local, vigencia de tarifa ni cumplimiento de producción.

## Evaluación crítica estilo evaluador Nexura

| Criterio | Nota / 5 | Justificación |
|---|---:|---|
| Análisis funcional | 4 | Distingue procedimiento actual y propuesta; identifica vacíos. Falta validación del dueño del trámite. |
| Ingeniería de requisitos | 4 | 20 RF, 6 RNF y 13 HU con criterios, prioridades y trazabilidad. Algunos criterios dependen de reglas todavía no acordadas. |
| Diseño de procesos | 4 | Flujo principal, decisiones, rechazo, subsanación y pago fallido están representados; rutas principales y terminaciones ahora son distinguibles. |
| Modelado de datos | 4 | Normalización, reuso de persona/predio e historial; diccionario coincide y las 22 relaciones tienen índice visible con cardinalidad. Reglas físicas y catálogos requieren definición institucional. |
| Modelado UML | 4 | Clases, operaciones y secuencia están alineadas y sus PNG se regeneraron; siguen siendo diagramas densos y falta contraste con un renderer PlantUML oficial. |
| Prototipado | 3 | Build limpio y funciones centrales en código; recorrido UI no se pudo probar en navegador y RF-013/RF-014 son parciales. Roles solo demostrativos. |
| Aseguramiento de calidad | 3 | 24 casos positivos/negativos y trazabilidad; todos no ejecutados. No se pudo correr E2E ni accesibilidad responsive. |
| Coherencia general | 4 | Actores, IDs, modelo/diccionario y casos son coherentes en general; quedan brechas UML/prototipo identificadas. |
| Presentación documental | 4 | Formatos editables e imágenes entregados, documentación profesional y enlaces; algunas imágenes requieren zoom y falta sincronizar UML. |

**Criterio global:** buena solución de análisis y diseño para una prueba técnica, con calidad suficiente para evaluación documental y demostración local después de validación funcional. No está lista para producción ni para declarar pruebas aprobadas.



