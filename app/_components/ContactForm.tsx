"use client";
import { moroccoMinute, validSlot, slotLabel } from "../_lib/appointment";
import { track } from "./Audience";

import { validPhone } from "@/app/_lib/phone";
import { FormEvent, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { WhatsAppButton } from "@/app/_components/WhatsAppButton";
import { poles } from "@/app/_data/poles";
import { SERVICE_CATEGORIES, whatsappMessages } from "@/app/_lib/site";

type FormValues = {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  slot: string;
};

type FieldName = keyof FormValues;
type FormStatus = "idle" | "loading" | "success" | "error";

const initialValues: FormValues = {
  name: "",
  company: "",
  phone: "",
  email: "",
  service: "Diagnostic 180° offert",
  message: "",
  slot: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({selected,appointment=false}:{selected?:string;appointment?:boolean}) {
  const [minimum,setMinimum]=useState("");
  const quote=selected?.startsWith("Devis – ");
  const [values, setValues] = useState<FormValues>({...initialValues,service:selected || initialValues.service});
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [submissionError, setSubmissionError] = useState("");

  function update(key: FieldName, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
    if (status === "error") {
      setStatus("idle");
      setSubmissionError("");
    }
  }

  function validate() {
    const nextErrors: Partial<Record<FieldName, string>> = {};
    if (!values.name.trim()) nextErrors.name = "Indiquez votre nom et prénom.";
    if (values.slot && !validSlot(values.slot)) nextErrors.slot = "Choisissez une date et une heure à venir au Maroc, ou laissez le créneau vide.";
    if (!validPhone(values.phone.trim())) nextErrors.phone = "Indiquez un numéro de téléphone valide.";
    if (values.email.trim() && !emailPattern.test(values.email.trim())) nextErrors.email = "Indiquez un email professionnel valide.";
    if (!values.service.trim()) nextErrors.service = "Sélectionnez le service recherché.";
    return nextErrors;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmissionError("");

    if (Object.keys(nextErrors).length) {
      if(nextErrors.email) event.currentTarget.querySelector("details")?.setAttribute("open","");
      document.getElementById("diagnostic-"+Object.keys(nextErrors)[0])?.focus();
      setStatus("error");
      setSubmissionError("Vérifiez les champs signalés avant d’envoyer votre demande.");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(quote && values.service!==selected ? {...values,service:selected+" / "+values.service}:values),
      });
      const result = await response.json().catch(() => null) as { ok?: boolean; error?: string; fields?: Partial<Record<FieldName, string>> } | null;

      if (!response.ok || result?.ok !== true) {
        if (result?.fields) setErrors(result.fields);
        throw new Error(result?.error || "L’envoi n’a pas pu aboutir. Réessayez dans quelques instants.");
      }

      track("generate_lead",quote?"devis":"diagnostic");

      setStatus("success");
      requestAnimationFrame(()=>document.getElementById("diagnostic-form")?.scrollIntoView({block:"center",behavior:"instant"}));
    } catch (error) {
      setStatus("error");
      setSubmissionError(error instanceof Error ? error.message : "L’envoi n’a pas pu aboutir. Réessayez dans quelques instants.");
    }
  }

  if (status === "success") {
    return (
      <div className="lead-form diagnostic-success" id="diagnostic-form" role="status" aria-live="polite">
        <CheckCircle2 aria-hidden="true" size={34} />
        <h2>Demande bien reçue</h2>
        {values.slot?<p>Créneau proposé pour le {slotLabel(values.slot)}. Nous vous recontacterons pour confirmer ce rendez-vous.</p>:quote?<p>Merci ! Nous vous recontacterons pour préciser votre demande de devis.</p>:<p>Merci ! Nous vous recontacterons pour convenir d’un créneau de 30 minutes. Vous pouvez déjà préparer un exemple de la situation que vous souhaitez améliorer.</p>}
        <WhatsAppButton message={whatsappMessages.diagnostic} label="Échanger maintenant sur WhatsApp" className="button button-whatsapp" />
      </div>
    );
  }

  return (
    <form className="lead-form" id="diagnostic-form" onSubmit={submit} noValidate aria-busy={status === "loading"}>
      <div className="nv-form-intro">{quote?<><h2>Votre demande de devis</h2><p>{selected} · Nous vous rappellerons pour préciser votre projet.</p></>:<><h2>{appointment?"Rendez-vous avec Adil":"Votre diagnostic offert"}</h2><p>30 minutes offertes, sans engagement.</p></>}</div>
      <div className="form-grid">
        <label className="field"><span>Nom et prénom *</span><input id="diagnostic-name" value={values.name} onChange={(event) => update("name", event.target.value)} autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "diagnostic-name-error" : undefined} />{errors.name ? <small className="field-error" id="diagnostic-name-error">{errors.name}</small> : null}</label>
        <label className="field"><span>Téléphone / WhatsApp *</span><input id="diagnostic-phone" type="tel" value={values.phone} onChange={(event) => update("phone", event.target.value)} inputMode="tel" autoComplete="tel" required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "diagnostic-phone-error" : undefined} />{errors.phone ? <small className="field-error" id="diagnostic-phone-error">{errors.phone}</small> : null}</label>
        <label className="field wide"><span>Service recherché / besoin *</span><select id="diagnostic-service" value={values.service} onChange={(event) => update("service", event.target.value)} required aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? "diagnostic-service-error" : undefined}>{quote?<option>{selected}</option>:<option>Diagnostic 180° offert</option>}{SERVICE_CATEGORIES.map(({ title, href }) => <option key={href} value={title}>{title}</option>)}{poles.map(p=><optgroup key={p.id} label={p.title}>{p.menu.map(name=><option key={name}>{name}</option>)}</optgroup>)}<option>Préparation à la certification ISO</option><option>Autre besoin</option></select>{errors.service ? <small className="field-error" id="diagnostic-service-error">{errors.service}</small> : null}</label>
        <label className="field wide nv-slot"><span>Créneau souhaité (facultatif)</span>
          <input id="diagnostic-slot" type="datetime-local" value={values.slot} min={minimum||undefined}
            onFocus={()=>setMinimum(moroccoMinute(new Date(Date.now()+60000)))}
            onChange={e=>update("slot",e.target.value)} aria-describedby="slot-note" aria-invalid={Boolean(errors.slot)}/>
          <small id="slot-note">{errors.slot || "Heure du Maroc. Sous réserve de confirmation."}</small>
        </label>
        <label className="field wide"><span>Message ou précision (optionnel)</span><textarea id="diagnostic-message" rows={2} placeholder="Quelle difficulté souhaitez-vous résoudre ?" value={values.message} onChange={(event) => update("message", event.target.value)} /></label>
        <details className="nv-extra"><summary>Ajouter mon entreprise ou mon email</summary><div className="form-grid">
        <label className="field"><span>Entreprise (facultatif)</span><input id="diagnostic-company" value={values.company} onChange={(event) => update("company", event.target.value)} autoComplete="organization" aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? "diagnostic-company-error" : undefined} />{errors.company ? <small className="field-error" id="diagnostic-company-error">{errors.company}</small> : null}</label>
        <label className="field"><span>Email (facultatif)</span><input id="diagnostic-email" type="email" value={values.email} onChange={(event) => update("email", event.target.value)} autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "diagnostic-email-error" : undefined} />{errors.email ? <small className="field-error" id="diagnostic-email-error">{errors.email}</small> : null}</label>
        </div></details>
      </div>
      <div className="form-submit diagnostic-form-submit"><button className="button button-gold diagnostic-submit" type="submit" disabled={status === "loading"}>{status === "loading" ? <><span className="button-spinner" aria-hidden="true" /> Envoi en cours…</> : quote ? "Envoyer ma demande de devis" : appointment ? "Envoyer ma demande de rendez-vous" : "Demander mon Diagnostic 180° offert"}</button><small>NOVALIDA utilise ces informations pour répondre à votre demande. Évitez de communiquer des données confidentielles.</small></div>
      {status === "error" ? <p className="form-message error" role="alert">{submissionError}</p> : null}
    </form>
  );
}
