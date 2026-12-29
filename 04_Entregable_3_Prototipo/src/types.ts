export type RequestStatus =
  | "RADICADA"
  | "EN_REVISION_DOCUMENTAL"
  | "SUBSANACION_SOLICITADA"
  | "EN_VERIFICACION_TECNICA"
  | "CONCEPTO_DESFAVORABLE"
  | "EN_DECISION"
  | "RECHAZADA"
  | "APROBADA"
  | "EN_GESTION_DOCUMENTAL"
  | "DISPONIBLE";

export type HistoryEntry = {
  at: string;
  actor: string;
  status: RequestStatus;
  note: string;
};

export type SgsanRequest = {
  id: string;
  radicado: string;
  createdAt: string;
  status: RequestStatus;
  citizen: {
    fullName: string;
    documentType: string;
    documentNumber: string;
    email: string;
    phone: string;
    description: string;
  };
  property: {
    address: string;
    neighborhood: string;
    cadastralId: string;
    lot: string;
    block: string;
    development: string;
    unit: string;
  };
  documents: { license: string; paymentReceipt: string; correction?: string };
  privacyAccepted: boolean;
  payment: { result: "CONFIRMADO_DEMO"; amount: number; reference: string };
  verificationNote?: string;
  rejectionReason?: string;
  certificate?: {
    number: string;
    signature: "DEMO";
    originalReference: string;
    copyReference: string;
  };
  history: HistoryEntry[];
};
