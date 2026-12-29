import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowDownToLine, ArrowLeft, ArrowRight, BadgeCheck, Check, CheckCircle2,
  ChevronRight, CircleAlert, Clock3, FileCheck2, FileText, HardDriveUpload,
  Home, Landmark, LockKeyhole, Menu, MapPin, Search, ShieldCheck, UserRound,
  UsersRound, X,
} from "lucide-react";
import { loadRequests, resetRequests, saveRequests } from "./storage";
import type { RequestStatus, SgsanRequest } from "./types";
import "./styles.css";

type View = "home" | "info" | "apply" | "track" | "admin";
type Role = "Técnico de Planeación" | "Profesional de Planeación" | "Secretario de Planeación" | "Gestión Documental y Archivo";

const roleOptions: Role[] = ["Técnico de Planeación", "Profesional de Planeación", "Secretario de Planeación", "Gestión Documental y Archivo"];
const statusLabels: Record<RequestStatus, string> = {
  RADICADA: "Radicada",
  EN_REVISION_DOCUMENTAL: "En revisión documental",
  SUBSANACION_SOLICITADA: "Subsanación solicitada",
  EN_VERIFICACION_TECNICA: "En verificación técnica",
  CONCEPTO_DESFAVORABLE: "Concepto desfavorable",
  EN_DECISION: "Pendiente de decisión",
  RECHAZADA: "Rechazada",
  APROBADA: "Aprobada",
  EN_GESTION_DOCUMENTAL: "En gestión documental",
  DISPONIBLE: "Certificado disponible",
};

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("es-CO", { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));
}

function statusClass(status: RequestStatus): string {
  if (status === "RECHAZADA" || status === "CONCEPTO_DESFAVORABLE") return "status status--danger";
  if (status === "DISPONIBLE" || status === "APROBADA") return "status status--success";
  if (status === "SUBSANACION_SOLICITADA") return "status status--attention";
  return "status status--neutral";
}

function App() {
  const [view, setView] = useState<View>("home");
  const [requests, setRequests] = useState<SgsanRequest[]>(loadRequests);
  const [lastRadicado, setLastRadicado] = useState("");
  const [toast, setToast] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => saveRequests(requests), [requests]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function addRequest(request: SgsanRequest) {
    setRequests((current) => [request, ...current]);
    setLastRadicado(request.radicado);
    setView("track");
    setToast("Solicitud radicada en modo demostración.");
  }

  function updateRequest(id: string, change: (request: SgsanRequest) => SgsanRequest) {
    setRequests((current) => current.map((item) => (item.id === id ? change(item) : item)));
  }

  function restoreDemo() {
    setRequests(resetRequests());
    setLastRadicado("");
    setToast("Se restauraron los casos ficticios de demostración.");
  }

  function navigate(destination: View) {
    setView(destination);
    setMobileMenu(false);
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <button className="brand" onClick={() => navigate("home")} aria-label="Ir al inicio">
            <span className="brand-mark"><Landmark size={21} strokeWidth={1.8} /></span>
            <span className="brand-copy"><strong>Alcaldía de Macondo</strong><small>Secretaría de Planeación</small></span>
          </button>
          <button className="mobile-menu" onClick={() => setMobileMenu((open) => !open)} aria-label="Abrir navegación">{mobileMenu ? <X size={20} /> : <Menu size={20} />}</button>
          <nav className={mobileMenu ? "main-nav main-nav--open" : "main-nav"} aria-label="Navegación principal">
            <NavButton active={view === "home"} onClick={() => navigate("home")}>Inicio</NavButton>
            <NavButton active={view === "info"} onClick={() => navigate("info")}>El trámite</NavButton>
            <NavButton active={view === "track"} onClick={() => navigate("track")}>Mis solicitudes</NavButton>
            <NavButton active={view === "admin"} onClick={() => navigate("admin")}>Funcionarios</NavButton>
          </nav>
          <div className="header-demo"><span className="demo-dot" /> Entorno de demostración</div>
        </div>
      </header>
      <main>
        {view === "home" && <HomePage goInfo={() => navigate("info")} goApply={() => navigate("apply")} goTrack={() => navigate("track")} />}
        {view === "info" && <InfoPage goApply={() => navigate("apply")} />}
        {view === "apply" && <ApplicationWizard onCreate={addRequest} onCancel={() => navigate("home")} />}
        {view === "track" && <TrackingPage requests={requests} updateRequest={updateRequest} initialRadicado={lastRadicado} />}
        {view === "admin" && <AdminPage requests={requests} updateRequest={updateRequest} resetDemo={restoreDemo} toast={setToast} />}
      </main>
      <footer className="site-footer">
        <div className="footer-inner"><span><Landmark size={17} /> Alcaldía Municipal de Macondo</span><span>SGSAN · Prototipo funcional de demostración</span></div>
        <p>Los datos, pagos, firmas y certificados de esta demostración son ficticios. No se conecta con servicios institucionales reales.</p>
      </footer>
      {toast && <div className="toast" role="status"><CheckCircle2 size={18} />{toast}</div>}
    </div>
  );
}

function NavButton(props: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button className={props.active ? "nav-link nav-link--active" : "nav-link"} onClick={props.onClick}>{props.children}</button>;
}

function HomePage(props: { goInfo: () => void; goApply: () => void; goTrack: () => void }) {
  return (
    <>
      <div className="notice-bar"><ShieldCheck size={16} /> Este portal es una demostración. No procesa pagos ni solicitudes oficiales.</div>
      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> TRÁMITES EN LÍNEA · PLANEACIÓN</div>
          <h1>Asignación de<br /><em>nomenclatura</em></h1>
          <p className="hero-lead">Solicite la asignación de nomenclatura para su predio y consulte el avance del trámite desde un solo lugar.</p>
          <div className="hero-actions"><button className="button button--primary" onClick={props.goApply}>Iniciar solicitud <ArrowRight size={17} /></button><button className="button button--quiet" onClick={props.goInfo}>Conocer el trámite <ChevronRight size={17} /></button></div>
          <div className="hero-meta"><span><Clock3 size={16} /> 10 días hábiles*</span><span className="meta-divider" /><span><FileCheck2 size={16} /> Certificado de nomenclatura</span></div>
          <small className="muted">*Plazo indicado en el caso; cómputo sujeto a validación institucional.</small>
        </div>
        <div className="hero-art" aria-label="Ilustración de un predio urbano">
          <div className="art-sky"><span className="art-sun" /></div><div className="art-back-building art-back-building--one" /><div className="art-back-building art-back-building--two" /><div className="art-road" />
          <div className="art-home"><div className="house-roof" /><div className="house-body"><div className="house-window" /><div className="house-door" /><div className="house-number">12–40</div></div></div>
          <div className="art-caption"><MapPin size={15} /> Un predio, una dirección</div>
        </div>
      </section>
      <section className="quick-strip"><div className="container quick-items">
        <div className="quick-item"><span className="quick-icon"><FileText size={20} /></span><div><strong>Antes de empezar</strong><small>Revise requisitos, documentos y costo.</small></div><button onClick={props.goInfo} aria-label="Ver información"><ChevronRight size={18} /></button></div>
        <div className="quick-item"><span className="quick-icon quick-icon--gold"><Search size={20} /></span><div><strong>Ya tiene un radicado</strong><small>Consulte el estado de su solicitud.</small></div><button onClick={props.goTrack} aria-label="Consultar radicado"><ChevronRight size={18} /></button></div>
      </div></section>
      <section className="container process-section">
        <div className="section-heading"><div><div className="eyebrow">CÓMO FUNCIONA</div><h2>Un proceso claro,<br />de principio a fin.</h2></div><p>La revisión y la decisión siguen a cargo de los funcionarios responsables de Planeación.</p></div>
        <div className="process-steps">{[["01", "Diligencie", "Ingrese sus datos y la información del predio."], ["02", "Adjunte", "Cargue la licencia de construcción y el soporte de pago."], ["03", "Consulte", "Siga la revisión y reciba el resultado del trámite."]].map(([n, title, copy]) => <div className="process-step" key={n}><span>{n}</span><strong>{title}</strong><p>{copy}</p></div>)}</div>
      </section>
    </>
  );
}

function InfoPage(props: { goApply: () => void }) {
  return (
    <section className="container page-section info-page">
      <div className="page-kicker"><span>SECRETARÍA DE PLANEACIÓN</span><span>/</span><span>INFORMACIÓN DEL TRÁMITE</span></div>
      <div className="info-layout"><div className="info-main">
        <h1>Asignación de nomenclatura</h1><p className="lead">Trámite para solicitar la identificación oficial de la dirección de un predio en el municipio.</p>
        <div className="fact-row"><div><small>Entidad responsable</small><strong>Alcaldía Municipal de Macondo</strong></div><div><small>Dependencia</small><strong>Secretaría de Planeación</strong></div><div><small>Plazo indicado</small><strong>10 días hábiles*</strong></div></div>
        <h2>Documentos descritos en el caso</h2>
        <ul className="document-list">
          <li><span><FileCheck2 size={19} /></span><div><strong>Copia de la licencia de construcción</strong><small>Adjunte una copia legible del documento.</small></div></li>
          <li><span><FileCheck2 size={19} /></span><div><strong>Comprobante de pago</strong><small>El trámite actual describe consignación; el pago en línea de este prototipo es simulado.</small></div></li>
        </ul>
        <div className="callout"><CircleAlert size={19} /><p>La tarifa, el canal y las reglas de cómputo del plazo deben confirmarse con la Alcaldía antes de habilitar un servicio real.</p></div>
        <button className="button button--primary" onClick={props.goApply}>Comenzar solicitud <ArrowRight size={17} /></button>
      </div>
      <aside className="fee-panel"><div className="fee-label">COSTO INDICADO EN EL CASO</div><div className="fee-value">$18.442</div><p>Valor de referencia de la prueba técnica. Su vigencia debe validarse.</p><div className="fee-rule" /><div className="fee-label">CANAL ACTUAL DESCRITO</div><strong>Consignación bancaria</strong><p>Banco de Bogotá, según el relato del caso.</p><div className="demo-line"><span className="demo-dot" /> Simulación de pago disponible en el prototipo.</div></aside>
      </div>
    </section>
  );
}

type FormData = {
  fullName: string; documentType: string; documentNumber: string; email: string; phone: string; description: string;
  address: string; neighborhood: string; cadastralId: string; lot: string; block: string; development: string; unit: string;
};
const emptyForm: FormData = { fullName: "", documentType: "Cédula de ciudadanía", documentNumber: "", email: "", phone: "", description: "", address: "", neighborhood: "", cadastralId: "", lot: "", block: "", development: "", unit: "" };

function ApplicationWizard(props: { onCreate: (request: SgsanRequest) => void; onCancel: () => void }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [docs, setDocs] = useState({ license: "", paymentReceipt: "" });
  const [accepted, setAccepted] = useState(false);
  const [paymentChoice, setPaymentChoice] = useState<"CONFIRMADO" | "RECHAZADO">("CONFIRMADO");
  const [error, setError] = useState("");
  const steps = ["Datos personales", "Predio", "Documentos", "Tratamiento de datos", "Pago de demostración"];

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setError("");
  }

  function validateCurrentStep(): boolean {
    if (step === 0 && (!form.fullName.trim() || !form.documentNumber.trim())) {
      setError("Ingrese su nombre completo y número de documento para continuar.");
      return false;
    }
    if (step === 0 && form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Revise el formato del correo electrónico o déjelo vacío si no desea informarlo.");
      return false;
    }
    if (step === 1 && (!form.address.trim() || !form.neighborhood.trim() || !form.cadastralId.trim())) {
      setError("La dirección, el barrio y el número predial son necesarios para continuar.");
      return false;
    }
    if (step === 2 && (!docs.license || !docs.paymentReceipt)) {
      setError("Adjunte la copia de la licencia de construcción y el comprobante de pago.");
      return false;
    }
    if (step === 3 && !accepted) {
      setError("Para continuar debe aceptar el tratamiento de datos de demostración.");
      return false;
    }
    return true;
  }

  function handleFile(kind: "license" | "paymentReceipt", file?: File) {
    if (!file) return;
    if (!/\.(pdf|png|jpe?g)$/i.test(file.name)) {
      setError("Use un archivo PDF, PNG o JPG. La carga es simulada y no conserva el archivo.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("El archivo supera el límite demostrativo de 5 MB.");
      return;
    }
    setDocs((current) => ({ ...current, [kind]: file.name }));
    setError("");
  }

  function finishPayment() {
    if (paymentChoice === "RECHAZADO") {
      setError("El banco de demostración rechazó el pago. No se generó radicado; puede reintentar.");
      return;
    }
    const now = new Date().toISOString();
    const radicado = "NOM-2026-" + String(Date.now());
    props.onCreate({
      id: "SOL-" + Date.now().toString(36).toUpperCase(),
      radicado,
      createdAt: now,
      status: "RADICADA",
      citizen: { fullName: form.fullName.trim(), documentType: form.documentType, documentNumber: form.documentNumber.trim(), email: form.email.trim(), phone: form.phone.trim(), description: form.description.trim() },
      property: { address: form.address.trim(), neighborhood: form.neighborhood.trim(), cadastralId: form.cadastralId.trim(), lot: form.lot.trim(), block: form.block.trim(), development: form.development.trim(), unit: form.unit.trim() },
      documents: { ...docs },
      privacyAccepted: accepted,
      payment: { result: "CONFIRMADO_DEMO", amount: 18442, reference: "DEMO-" + String(Date.now()).slice(-8) },
      history: [{ at: now, actor: "Ciudadano · simulación", status: "RADICADA", note: "Pago y radicación confirmados en el entorno de demostración." }],
    });
  }

  return (
    <section className="container page-section wizard-page">
      <button className="back-link" onClick={props.onCancel}><ArrowLeft size={16} /> Volver al inicio</button>
      <div className="wizard-heading"><div className="eyebrow">NUEVA SOLICITUD · DEMOSTRACIÓN</div><h1>Asignación de nomenclatura</h1><p>Los datos se guardan únicamente en este navegador para permitir la demostración.</p></div>
      <div className="stepper" aria-label="Pasos de la solicitud">{steps.map((label, index) => <div className={index === step ? "stepper-step stepper-step--active" : index < step ? "stepper-step stepper-step--done" : "stepper-step"} key={label}><span>{index < step ? <Check size={14} /> : index + 1}</span><small>{label}</small></div>)}</div>
      <div className="form-layout"><div className="form-main">
        {step === 0 && <div className="form-panel"><div className="panel-title"><span className="panel-number">01</span><div><h2>Datos del solicitante</h2><p>Los datos de contacto y descripción se mantienen opcionales, pues el caso no confirma su obligatoriedad.</p></div></div><div className="form-grid">
          <Field label="Nombre completo" required value={form.fullName} onChange={(v) => update("fullName", v)} placeholder="Ej. Mariana Gómez" />
          <label className="field"><span>Tipo de documento <b className="required-mark">*</b></span><select value={form.documentType} onChange={(e) => update("documentType", e.target.value)}><option>Cédula de ciudadanía</option><option>Cédula de extranjería</option><option>Pasaporte</option><option>Otro</option></select></label>
          <Field label="Número de documento" required value={form.documentNumber} onChange={(v) => update("documentNumber", v)} placeholder="Número de identificación" />
          <Field label="Correo electrónico" optional type="email" value={form.email} onChange={(v) => update("email", v)} placeholder="nombre@correo.com" />
          <Field label="Teléfono" optional value={form.phone} onChange={(v) => update("phone", v)} placeholder="Número de contacto" />
          <Field label="Descripción" optional value={form.description} onChange={(v) => update("description", v)} placeholder="Información adicional" />
        </div></div>}
        {step === 1 && <div className="form-panel"><div className="panel-title"><span className="panel-number">02</span><div><h2>Información del predio</h2><p>Dirección, barrio y número predial son los datos exigidos por el formulario descrito.</p></div></div><div className="form-grid">
          <Field label="Dirección del predio" required value={form.address} onChange={(v) => update("address", v)} placeholder="Ej. Calle 8 # 14-22" />
          <Field label="Barrio" required value={form.neighborhood} onChange={(v) => update("neighborhood", v)} placeholder="Nombre del barrio" />
          <Field label="Número predial" required value={form.cadastralId} onChange={(v) => update("cadastralId", v)} placeholder="Identificador catastral" />
          <Field label="Lote" optional value={form.lot} onChange={(v) => update("lot", v)} />
          <Field label="Manzana" optional value={form.block} onChange={(v) => update("block", v)} />
          <Field label="Urbanización" optional value={form.development} onChange={(v) => update("development", v)} />
          <Field label="Piso / apartamento" optional value={form.unit} onChange={(v) => update("unit", v)} />
        </div></div>}
        {step === 2 && <div className="form-panel"><div className="panel-title"><span className="panel-number">03</span><div><h2>Documentos de soporte</h2><p>Seleccione archivos ficticios; se conserva el nombre, no el contenido.</p></div></div><div className="upload-list">
          <UploadField label="Licencia de construcción" filename={docs.license} onFile={(file) => handleFile("license", file)} />
          <UploadField label="Comprobante de pago" filename={docs.paymentReceipt} onFile={(file) => handleFile("paymentReceipt", file)} />
        </div><div className="inline-note"><HardDriveUpload size={17} /> Acepta PDF, PNG o JPG hasta 5 MB. Ningún archivo sale de esta sesión de demostración.</div></div>}
        {step === 3 && <div className="form-panel"><div className="panel-title"><span className="panel-number">04</span><div><h2>Tratamiento de datos personales</h2><p>El texto institucional definitivo está pendiente de validación.</p></div></div><div className="privacy-copy"><LockKeyhole size={22} /><div><strong>Aviso de demostración</strong><p>Los datos ingresados se almacenan localmente en este navegador para recorrer las pantallas del prototipo. No se envían a la Alcaldía ni a terceros.</p><small>Este texto no reemplaza la política ni la autorización oficial de tratamiento de datos.</small></div></div><label className="check-row"><input type="checkbox" checked={accepted} onChange={(e) => { setAccepted(e.target.checked); setError(""); }} /><span>He leído y acepto este aviso de tratamiento para la demostración. <b className="required-mark">*</b></span></label></div>}
        {step === 4 && <div className="form-panel"><div className="panel-title"><span className="panel-number">05</span><div><h2>Simulación de pago</h2><p>Este paso no se conecta con banco, pasarela ni recaudo institucional.</p></div></div><div className="payment-summary"><div><small>Valor de referencia del caso</small><strong>$18.442 COP</strong></div><span className="demo-stamp">PAGO DE PRUEBA</span></div><p className="payment-context">El relato describe consignación en Banco de Bogotá. Aquí se simula el resultado para demostrar las rutas de aceptación y rechazo.</p><div className="payment-options">
          <label className={paymentChoice === "CONFIRMADO" ? "payment-choice payment-choice--selected" : "payment-choice"}><input type="radio" checked={paymentChoice === "CONFIRMADO"} onChange={() => { setPaymentChoice("CONFIRMADO"); setError(""); }} /><span><CheckCircle2 size={20} /><strong>Simular pago aprobado</strong><small>Permite generar un radicado ficticio.</small></span></label>
          <label className={paymentChoice === "RECHAZADO" ? "payment-choice payment-choice--selected" : "payment-choice"}><input type="radio" checked={paymentChoice === "RECHAZADO"} onChange={() => { setPaymentChoice("RECHAZADO"); setError(""); }} /><span><CircleAlert size={20} /><strong>Simular pago rechazado</strong><small>No genera radicado; podrá reintentar.</small></span></label>
        </div></div>}
        {error && <div className="form-error" role="alert"><CircleAlert size={17} /> {error}</div>}
        <div className="form-actions">{step > 0 && <button className="button button--quiet" onClick={() => { setStep((current) => current - 1); setError(""); }}><ArrowLeft size={16} /> Anterior</button>}<span />{step < 4 ? <button className="button button--primary" onClick={() => { if (validateCurrentStep()) setStep((current) => Math.min(current + 1, 4)); }}>Continuar <ArrowRight size={16} /></button> : <button className="button button--primary" onClick={finishPayment}><ShieldCheck size={16} /> Confirmar pago de demostración</button>}</div>
      </div>
      <aside className="wizard-aside"><div className="aside-heading"><FileText size={18} /><strong>Resumen del trámite</strong></div><dl><dt>Dependencia</dt><dd>Secretaría de Planeación</dd><dt>Tiempo indicado</dt><dd>10 días hábiles*</dd><dt>Valor de referencia</dt><dd>$18.442 COP*</dd></dl><div className="aside-separator" /><p><ShieldCheck size={15} /> La revisión técnica y la decisión final se mantienen a cargo de funcionarios.</p><small>*Información de la prueba; su vigencia y reglas deben confirmarse.</small></aside>
      </div>
    </section>
  );
}

function Field(props: { label: string; value: string; onChange: (value: string) => void; required?: boolean; optional?: boolean; placeholder?: string; type?: string }) {
  return <label className="field"><span>{props.label} {props.required && <b className="required-mark">*</b>} {props.optional && <small className="optional-mark">Opcional</small>}</span><input type={props.type || "text"} value={props.value} onChange={(e) => props.onChange(e.target.value)} placeholder={props.placeholder} /></label>;
}

function UploadField(props: { label: string; filename: string; onFile: (file?: File) => void }) {
  return <label className="upload-field"><span className="upload-icon"><HardDriveUpload size={20} /></span><span className="upload-copy"><strong>{props.label} <b className="required-mark">*</b></strong><small>{props.filename || "Seleccione un archivo PDF, PNG o JPG"}</small></span><input type="file" accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg" onChange={(e) => props.onFile(e.currentTarget.files?.[0])} /><span className="button button--outline button--small">{props.filename ? "Cambiar" : "Seleccionar"}</span></label>;
}

function TrackingPage(props: { requests: SgsanRequest[]; updateRequest: (id: string, change: (request: SgsanRequest) => SgsanRequest) => void; initialRadicado: string }) {
  const [query, setQuery] = useState(props.initialRadicado);
  const [searched, setSearched] = useState(Boolean(props.initialRadicado));
  const [correctionFile, setCorrectionFile] = useState("");
  const [searchError, setSearchError] = useState("");
  const result = useMemo(() => props.requests.find((request) => request.radicado.toLowerCase() === query.trim().toLowerCase()), [props.requests, query]);

  function search(value = query) {
    const cleaned = value.trim();
    setQuery(cleaned);
    setSearched(true);
    setCorrectionFile("");
    setSearchError(cleaned ? "" : "Escriba el número de radicado para consultar.");
  }

  function applyCorrection(request: SgsanRequest) {
    if (!correctionFile) { setSearchError("Seleccione un archivo de corrección antes de enviarlo."); return; }
    props.updateRequest(request.id, (current) => {
      const now = new Date().toISOString();
      return { ...current, status: "RADICADA", documents: { ...current.documents, correction: correctionFile }, history: [...current.history, { at: now, actor: "Ciudadano · simulación", status: "RADICADA", note: "Archivo de subsanación recibido; radicado conservado." }] };
    });
    setSearchError("");
    setSearched(false);
    setCorrectionFile("");
  }

  function downloadCertificate(request: SgsanRequest) {
    const text = ["ALCALDÍA MUNICIPAL DE MACONDO", "SECRETARÍA DE PLANEACIÓN", "CERTIFICADO FICTICIO DE ASIGNACIÓN DE NOMENCLATURA", "", "Documento de demostración sin validez administrativa.", "Número: " + (request.certificate?.number || "CERTIFICADO DEMO"), "Radicado: " + request.radicado, "Ciudadano: " + request.citizen.fullName, "Predio: " + request.property.address + ", " + request.property.neighborhood, "Firma: simulada"].join("\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "certificado-demo-" + request.radicado + ".txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="container page-section tracking-page">
      <div className="page-kicker"><span>CIUDADANOS</span><span>/</span><span>SEGUIMIENTO</span></div>
      <div className="tracking-heading"><div><h1>Consulte su solicitud</h1><p>Ingrese el radicado generado por la demostración. Los datos son locales y ficticios.</p></div><div className="track-icon"><Search size={24} /></div></div>
      <form className="search-box" onSubmit={(e) => { e.preventDefault(); search(); }}><label htmlFor="tracking-radicado">Número de radicado</label><div className="search-controls"><input id="tracking-radicado" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ej. NOM-2026-000105" /><button className="button button--primary" type="submit"><Search size={17} /> Consultar</button></div>{searchError && <div className="field-error">{searchError}</div>}</form>
      {searched && result && <div className="request-result">
        <div className="result-top"><div><small>RADICADO</small><strong className="radicado-value">{result.radicado}</strong></div><span className={statusClass(result.status)}>{statusLabels[result.status]}</span></div>
        <div className="result-details"><div><small>Solicitante</small><strong>{result.citizen.fullName}</strong></div><div><small>Predio</small><strong>{result.property.address}, {result.property.neighborhood}</strong></div><div><small>Fecha de radicación</small><strong>{formatDate(result.createdAt)}</strong></div></div>
        {result.status === "SUBSANACION_SOLICITADA" && <div className="correction-panel"><h3>Se requiere corregir información</h3><p>{result.verificationNote || "Revise las observaciones y adjunte la corrección solicitada."}</p><label className="field"><span>Archivo de subsanación</span><input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => setCorrectionFile(e.currentTarget.files?.[0]?.name || "")} /></label><button className="button button--primary button--small" onClick={() => applyCorrection(result)}>Enviar corrección de demostración</button></div>}
        {result.status === "RECHAZADA" && <div className="callout callout--error"><CircleAlert size={18} /><p>Decisión final: rechazada. {result.rejectionReason}</p></div>}
        {result.status === "DISPONIBLE" && <div className="certificate-panel"><div><BadgeCheck size={23} /><div><strong>Certificado de demostración disponible</strong><small>{result.certificate?.number} · Firma simulada</small></div></div><button className="button button--outline" onClick={() => downloadCertificate(result)}><ArrowDownToLine size={17} /> Descargar archivo demo</button></div>}
        <div className="history-block"><h3>Historial de actuaciones</h3><ol className="timeline">{result.history.slice().reverse().map((entry, index) => <li key={entry.at + index}><span className="timeline-dot" /><div><strong>{statusLabels[entry.status]}</strong><small>{formatDate(entry.at)} · {entry.actor}</small><p>{entry.note}</p></div></li>)}</ol></div>
      </div>}
      {searched && !result && query && <div className="empty-result"><Search size={20} /><div><strong>No encontramos ese radicado en la demostración.</strong><p>Verifique el número o pruebe con uno de los casos ficticios disponibles.</p></div></div>}
      <div className="demo-radicados"><div className="demo-radicados-heading"><strong>Casos ficticios disponibles</strong><small>Seleccione uno para probar las distintas etapas.</small></div><div className="radicado-chips">{props.requests.map((request) => <button key={request.id} onClick={() => { setQuery(request.radicado); search(request.radicado); }}>{request.radicado}<small>{statusLabels[request.status]}</small></button>)}</div></div>
    </section>
  );
}

function AdminPage(props: { requests: SgsanRequest[]; updateRequest: (id: string, change: (request: SgsanRequest) => SgsanRequest) => void; resetDemo: () => void; toast: (message: string) => void }) {
  const [role, setRole] = useState<Role>("Técnico de Planeación");
  const [selectedId, setSelectedId] = useState("");
  const [observation, setObservation] = useState("");
  const [actionError, setActionError] = useState("");
  const filterStatuses: Record<Role, RequestStatus[]> = {
    "Técnico de Planeación": ["RADICADA", "EN_REVISION_DOCUMENTAL", "SUBSANACION_SOLICITADA"],
    "Profesional de Planeación": ["EN_VERIFICACION_TECNICA"],
    "Secretario de Planeación": ["EN_DECISION", "CONCEPTO_DESFAVORABLE"],
    "Gestión Documental y Archivo": ["APROBADA", "EN_GESTION_DOCUMENTAL"],
  };
  const queue = props.requests.filter((request) => filterStatuses[role].includes(request.status));
  const selected = queue.find((request) => request.id === selectedId) || queue[0] || null;

  useEffect(() => {
    if (!queue.some((item) => item.id === selectedId)) setSelectedId(queue[0]?.id || "");
    setObservation("");
    setActionError("");
  }, [role, props.requests.length, queue.map((item) => item.id).join("|")]);

  function transition(request: SgsanRequest, status: RequestStatus, note: string, createCertificate = false) {
    if (!note.trim()) { setActionError("Registre una observación antes de guardar la actuación."); return; }
    props.updateRequest(request.id, (current) => {
      const at = new Date().toISOString();
      const certificate = createCertificate ? {
        number: "CERT-DEMO-" + current.radicado.slice(-6),
        signature: "DEMO" as const,
        originalReference: "ORIGINAL-DEMO-" + current.radicado.slice(-6),
        copyReference: "COPIA-DEMO-" + current.radicado.slice(-6),
      } : current.certificate;
      return {
        ...current,
        status,
        verificationNote: role === "Profesional de Planeación" || role === "Técnico de Planeación" ? note : current.verificationNote,
        rejectionReason: status === "RECHAZADA" ? note : current.rejectionReason,
        ...(certificate ? { certificate } : {}),
        history: [...current.history, { at, actor: role + (role === "Secretario de Planeación" ? " · Jesús Pérez (demo)" : ""), status, note }],
      };
    });
    setObservation("");
    setActionError("");
    props.toast("Actuación guardada en el historial local.");
  }

  function submitAction(request: SgsanRequest, action: "return" | "advance" | "unfavorable" | "favorable" | "approve" | "reject" | "receive" | "archive") {
    if (action === "return") return transition(request, "SUBSANACION_SOLICITADA", observation);
    if (action === "advance") return transition(request, "EN_VERIFICACION_TECNICA", observation || "Revisión documental conforme; se remite a verificación técnica.");
    if (action === "unfavorable") return transition(request, "CONCEPTO_DESFAVORABLE", observation);
    if (action === "favorable") return transition(request, "EN_DECISION", observation || "Concepto técnico favorable; se remite a decisión final.");
    if (action === "approve") return transition(request, "APROBADA", observation || "Solicitud aprobada; firma representada de forma demostrativa.", true);
    if (action === "reject") return transition(request, "RECHAZADA", observation);
    if (action === "receive") return transition(request, "EN_GESTION_DOCUMENTAL", observation || "Gestión Documental recibe el certificado de demostración.");
    if (action === "archive") return transition(request, "DISPONIBLE", observation || "Recepción y archivo demostrativos registrados; certificado disponible.");
  }

  return (
    <section className="container page-section admin-page">
      <div className="page-kicker"><span>SECRETARÍA DE PLANEACIÓN</span><span>/</span><span>VISTA DE FUNCIONARIOS</span></div>
      <div className="admin-title-row"><div><h1>Bandeja de solicitudes</h1><p>Recorrido de responsabilidades por perfil. Los datos y actuaciones son locales y ficticios.</p></div><button className="button button--outline button--small" onClick={props.resetDemo}>Restaurar casos ficticios</button></div>
      <div className="admin-demo-alert"><UsersRound size={17} /><span>Acceso de demostración: el selector de perfil no autentica ni autoriza usuarios reales.</span></div>
      <div className="role-bar"><label htmlFor="role-select"><UserRound size={17} /> Perfil de demostración</label><select id="role-select" value={role} onChange={(e) => setRole(e.target.value as Role)}>{roleOptions.map((option) => <option key={option}>{option}</option>)}</select><span className="queue-count">{queue.length} {queue.length === 1 ? "solicitud" : "solicitudes"} en esta bandeja</span></div>
      <div className="admin-workspace">
        <aside className="queue-panel"><div className="queue-heading"><strong>Por atender</strong><small>Ordenadas por estado</small></div>
          {queue.length === 0 && <div className="queue-empty"><CheckCircle2 size={22} /><p>No hay casos ficticios para este perfil.</p></div>}
          {queue.map((request) => <button className={selected?.id === request.id ? "queue-item queue-item--active" : "queue-item"} key={request.id} onClick={() => { setSelectedId(request.id); setObservation(""); setActionError(""); }}>
            <span className="queue-item-top"><strong>{request.radicado}</strong><span className={statusClass(request.status)}>{statusLabels[request.status]}</span></span><span>{request.citizen.fullName}</span><small>{request.property.address}</small>
          </button>)}
        </aside>
        <section className="admin-detail">
          {!selected && <div className="detail-empty"><FileCheck2 size={28} /><h2>La bandeja está al día</h2><p>Elija otro perfil o restaure los casos ficticios para recorrer el flujo.</p></div>}
          {selected && <>
            <div className="detail-heading"><div><small>RADICADO</small><h2>{selected.radicado}</h2></div><span className={statusClass(selected.status)}>{statusLabels[selected.status]}</span></div>
            <div className="detail-columns">
              <InfoGroup icon={<UserRound size={17} />} title="Ciudadano" rows={[["Nombre", selected.citizen.fullName], ["Documento", selected.citizen.documentType + " " + selected.citizen.documentNumber], ["Correo", selected.citizen.email || "No informado"], ["Teléfono", selected.citizen.phone || "No informado"]]} />
              <InfoGroup icon={<Home size={17} />} title="Predio" rows={[["Dirección", selected.property.address], ["Barrio", selected.property.neighborhood], ["Número predial", selected.property.cadastralId], ["Lote / manzana", [selected.property.lot, selected.property.block].filter(Boolean).join(" / ") || "No informados"]]} />
            </div>
            <div className="detail-section"><h3><FileText size={17} /> Documentos adjuntos (demo)</h3><div className="attached-files"><span><FileCheck2 size={16} />{selected.documents.license}</span><span><FileCheck2 size={16} />{selected.documents.paymentReceipt}</span>{selected.documents.correction && <span><FileCheck2 size={16} />{selected.documents.correction}</span>}</div></div>
            <div className="detail-section history-compact"><h3><Clock3 size={17} /> Historial</h3><ul>{selected.history.slice().reverse().slice(0, 4).map((entry, index) => <li key={entry.at + index}><span>{statusLabels[entry.status]}</span><small>{formatDate(entry.at)} · {entry.actor}</small><p>{entry.note}</p></li>)}</ul></div>
            <div className="admin-action"><label className="field"><span>Observación de la actuación</span><textarea value={observation} onChange={(e) => { setObservation(e.target.value); setActionError(""); }} placeholder="Registre una observación clara para el expediente..." rows={3} /></label>
              {actionError && <div className="field-error">{actionError}</div>}
              <div className="action-buttons">
                {role === "Técnico de Planeación" && <><button className="button button--outline" onClick={() => submitAction(selected, "return")}>Solicitar subsanación</button><button className="button button--primary" onClick={() => submitAction(selected, "advance")}>Documentos conformes <ArrowRight size={16} /></button></>}
                {role === "Profesional de Planeación" && <><button className="button button--outline button--danger" onClick={() => submitAction(selected, "unfavorable")}>Registrar concepto desfavorable</button><button className="button button--primary" onClick={() => submitAction(selected, "favorable")}>Concepto favorable <ArrowRight size={16} /></button></>}
                {role === "Secretario de Planeación" && <><button className="button button--outline button--danger" onClick={() => submitAction(selected, "reject")}>Rechazar solicitud</button><button className="button button--primary" onClick={() => submitAction(selected, "approve")}>Aprobar y firmar (demo) <Check size={16} /></button></>}
                {role === "Gestión Documental y Archivo" && selected.status === "APROBADA" && <button className="button button--primary" onClick={() => submitAction(selected, "receive")}>Registrar recepción del certificado <ArrowRight size={16} /></button>}
                {role === "Gestión Documental y Archivo" && selected.status === "EN_GESTION_DOCUMENTAL" && <button className="button button--primary" onClick={() => submitAction(selected, "archive")}>Registrar archivo y publicar certificado <ArrowRight size={16} /></button>}
              </div>
              {role === "Secretario de Planeación" && <small className="signature-note"><ShieldCheck size={14} /> La firma representada no es una firma electrónica válida.</small>}
              {role === "Gestión Documental y Archivo" && <small className="signature-note"><HardDriveUpload size={14} /> Archivo y custodia se representan con referencias ficticias; no se almacenan documentos.</small>}
            </div>
          </>}
        </section>
      </div>
    </section>
  );
}

function InfoGroup(props: { icon: React.ReactNode; title: string; rows: [string, string][] }) {
  return <div className="info-group"><h3>{props.icon}{props.title}</h3><dl>{props.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>;
}

export default App;
