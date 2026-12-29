import type { RequestStatus, SgsanRequest } from "./types";

const STORAGE_KEY = "sgsan.demo.requests.v1";
const created = "2026-12-10T14:00:00.000Z";

function seed(
  id: string,
  radicado: string,
  status: RequestStatus,
  citizenName: string,
  address: string,
  neighborhood: string,
  documentNumber: string,
  note: string,
): SgsanRequest {
  return {
    id,
    radicado,
    createdAt: created,
    status,
    citizen: {
      fullName: citizenName,
      documentType: "Cédula de ciudadanía",
      documentNumber,
      email: "demo@macondo.gov.co",
      phone: "300 555 0100",
      description: "Solicitud de asignación de nomenclatura.",
    },
    property: {
      address,
      neighborhood,
      cadastralId: "050010001000000240001000000000",
      lot: "12",
      block: "4",
      development: "Villa Esperanza",
      unit: "",
    },
    documents: {
      license: "Licencia_construccion_demo.pdf",
      paymentReceipt: "Comprobante_pago_demo.pdf",
    },
    privacyAccepted: true,
    payment: { result: "CONFIRMADO_DEMO", amount: 18442, reference: "PAGO-DEMO-018" },
    verificationNote: note,
    history: [
      {
        at: created,
        actor: "Sistema (demostración)",
        status: "RADICADA",
        note: "Radicación ficticia para recorrer el prototipo.",
      },
      ...(status === "RADICADA"
        ? []
        : [{ at: "2026-12-11T10:30:00.000Z", actor: "Personal de demostración", status, note }]),
    ],
    ...(status === "DISPONIBLE"
      ? {
          certificate: {
            number: "CERT-DEMO-2026-004",
            signature: "DEMO" as const,
            originalReference: "ORIGINAL-DEMO",
            copyReference: "COPIA-DEMO",
          },
        }
      : {}),
  };
}

export const demoRequests: SgsanRequest[] = [
  seed("demo-101", "NOM-2026-000101", "RADICADA", "Valentina Ríos", "Calle 12 # 8-40", "Centro", "100000101", "Radicada; pendiente de revisión documental."),
  seed("demo-102", "NOM-2026-000102", "EN_VERIFICACION_TECNICA", "Mateo Salcedo", "Carrera 6 # 21-15", "La Rivera", "100000102", "Documentación revisada; pendiente de verificación técnica."),
  seed("demo-103", "NOM-2026-000103", "CONCEPTO_DESFAVORABLE", "Lucía Cárdenas", "Diagonal 9 # 18-22", "Los Naranjos", "100000103", "Concepto técnico desfavorable registrado para decisión del Secretario."),
  seed("demo-104", "NOM-2026-000104", "APROBADA", "Simón Arboleda", "Transversal 3 # 10-08", "El Prado", "100000104", "Solicitud aprobada; pendiente de recepción por Gestión Documental."),
  seed("demo-105", "NOM-2026-000105", "DISPONIBLE", "Elena Pardo", "Calle 5 # 15-30", "San Miguel", "100000105", "Certificado de demostración disponible para consulta."),
];

export function loadRequests(): SgsanRequest[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return demoRequests;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SgsanRequest[]) : demoRequests;
  } catch {
    return demoRequests;
  }
}

export function saveRequests(requests: SgsanRequest[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  } catch {
    // Usable during the current session if browser storage is blocked.
  }
}

export function resetRequests(): SgsanRequest[] {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // No action needed in demonstration mode.
  }
  return demoRequests;
}
