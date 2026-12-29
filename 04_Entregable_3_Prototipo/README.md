# SGSAN · Prototipo web

Prototipo navegable del Sistema de Gestión de Solicitudes de Asignación de Nomenclatura (SGSAN), para la Alcaldía Municipal de Macondo.

## Ejecutar localmente

Requiere Node.js 20 o posterior y npm.

```powershell
npm install
npm run dev
```

Abra la dirección local que Vite muestra en la terminal (por defecto `http://localhost:5173`). Para validar la compilación de producción:

```powershell
npm run build
npm run preview
```

## Recorrido sugerido

1. En **El trámite**, consulte requisitos y las salvedades sobre plazo, costo y canal de pago.
2. En **Iniciar solicitud**, complete datos personales y del predio; adjunte dos archivos locales de prueba, acepte el aviso de demostración y elija pago aprobado o rechazado.
3. Si el pago simulado es aprobado, se crea un radicado ficticio y se abre su seguimiento. El rechazo no genera radicado.
4. En **Mis solicitudes**, use los casos ficticios para recorrer los estados y descargar un certificado de texto sin validez administrativa.
5. En **Funcionarios**, cambie el selector entre Técnico, Profesional, Secretario y Gestión Documental para probar acciones de cada responsabilidad.

## Datos y límites de la demostración

- No existe backend, API, base de datos, autenticación ni autorización real.
- Las solicitudes y actuaciones se guardan en `localStorage` del navegador. Use **Restaurar casos ficticios** para volver a los casos iniciales. También puede borrar el almacenamiento del sitio.
- La carga conserva solo el nombre del archivo; no sube ni almacena su contenido.
- Los valores personales precargados, predios y radicados de ejemplo son ficticios.
- El pago, las notificaciones, la firma, la custodia documental y el certificado son simulaciones. El archivo descargado es texto plano explícitamente identificado como ficticio.
- Los $18.442, los diez días hábiles y la consignación en Banco de Bogotá se muestran como referencias del caso técnico sujetas a validación institucional, no como información vigente confirmada.

## Estructura

- `src/App.tsx`: navegación, vistas ciudadanas y bandeja administrativa.
- `src/storage.ts`: casos de demostración y persistencia local.
- `src/types.ts`: tipos para solicitudes, estados e historial.
- `src/styles.css`: identidad visual y reglas responsive.
- `src/main.tsx`: punto de entrada React.

## Verificación de Fase 7

La compilación (`npm run build`) fue exitosa. En la auditoría, mi navegador no pudo conectarse a `localhost:5173` (`ERR_CONNECTION_TIMED_OUT`); la persona usuaria confirmó que sí abre localmente. Aún no documenté una ejecución manual de recorridos ni responsive. El código fue inspeccionado y deja explícito que roles, pagos, firma, archivo y certificado son demostrativos. RF-013/RF-014 tienen soporte parcial de interfaz y requieren estructurar por separado el concepto inicial del Técnico y la verificación del Profesional. Ver `../../12_Entrega_Final/README_Entrega.md` para el inventario, límites y evaluación integral.

