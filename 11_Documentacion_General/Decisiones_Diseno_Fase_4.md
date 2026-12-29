# Decisiones de diseño · Fase 4

| ID | Decisión | Justificación | Pendiente |
|---|---|---|---|
| DD-15 | El diccionario conserva nombres y campos del modelo relacional aprobado, sin agregar tablas. | El usuario requiere coherencia exacta con el modelo de Fase 3. | Confirmar motor y tipos físicos. |
| DD-16 | Tipos y longitudes SQL se señalan como propuestas. | El modelo relacional define tipos lógicos y no selecciona gestor de base de datos. | Acordar UUID/identificadores, tamaños y precisión con TI. |
| DD-17 | Las clases de análisis se agrupan por dominio, servicio y puertos de integración; no se crean clases para cada tabla automáticamente. | Separar reglas del dominio de la orquestación y persistencia. | Ajustar interfaces al diseño técnico futuro. |
| DD-18 | RadicacionService genera el radicado; SolicitudService orquesta validación, pago y actuaciones. | Hace explícita la unicidad y formalización que requiere RF-008 sin acoplarla a una tabla. | Definir algoritmo y alcance de unicidad del radicado. |
| DD-19 | Pago, identidad, firma, archivo y notificaciones se expresan como interfaces, referencias o simulaciones. | No existe especificación de proveedor productivo en el caso. | Decidir integraciones, firma y repositorio. |
| DD-20 | El diagrama de secuencia usa alt, opt y loop para errores, subsanación, rechazo y reintentos. | Representa RF-006, RF-007, RF-012 y RF-015 con sus alternativas. | Confirmar efectos temporales de subsanación y procedimiento de rechazo. |
