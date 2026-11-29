"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, MessageCircle, X } from "lucide-react";
import { createWhatsAppUrl, whatsappMessages } from "@/app/_lib/site";
import styles from "./WhatsAppQuickQuestions.module.css";

const questions = [
  {
    question: "Quels services proposez-vous ?",
    answer: "LIDA vous accompagne en digitalisation et automatisation, organisation et gestion, préparation à la certification ISO et formation des équipes.",
  },
  {
    question: "Le Diagnostic 180° est-il offert ?",
    answer: "Oui. Un premier échange permet de comprendre votre situation et vos priorités. Le périmètre d’un accompagnement est ensuite défini avec vous.",
  },
  {
    question: "Combien coûte un accompagnement ?",
    answer: "Le tarif dépend du besoin, du périmètre et des livrables. Présentez votre projet pour demander une proposition adaptée.",
  },
  {
    question: "Quelles certifications ISO accompagnez-vous ?",
    answer: "Nous préparons les entreprises à ISO 9001 et ISO 45001, du diagnostic à la préparation de l’audit. La certification est délivrée par un organisme indépendant.",
  },
  {
    question: "Quelles formations proposez-vous ?",
    answer: "Nos formations portent sur Excel et l’analyse des données, l’IA appliquée à l’entreprise, la gestion administrative et comptable, ainsi que les systèmes ISO.",
  },
  {
    question: "Comment démarrer mon projet ?",
    answer: "Présentez votre entreprise, votre besoin et vos priorités. Nous pourrons ensuite cadrer les prochaines étapes avec vous sur WhatsApp.",
  },
];

export function WhatsAppQuickQuestions() {
  const [open, setOpen] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState("");
  const widgetRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function closePanel() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus({ preventScroll: true });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !widgetRef.current?.contains(event.target)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const message = selectedQuestion
    ? `Bonjour LIDA Solutions & Consulting,\n\nMa question : ${selectedQuestion}\n\nMon besoin : `
    : whatsappMessages.general;

  return (
    <div ref={widgetRef}>
      {open ? (
        <div ref={panelRef} className={styles.panel} id="whatsapp-questions" role="dialog" aria-labelledby="whatsapp-questions-title" tabIndex={-1}>
          <div className={styles.header}>
            <div><h2 id="whatsapp-questions-title">Questions rapides</h2><p>Une réponse avant de nous écrire.</p></div>
            <button type="button" onClick={closePanel} aria-label="Fermer les questions" className={styles.close}><X size={21} aria-hidden="true" /></button>
          </div>
          <div className={styles.questions}>
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary onClick={() => setSelectedQuestion(question)}>{question}<ChevronDown size={17} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <div className={styles.footer}>
            <p>Vous souhaitez parler de votre besoin ?</p>
            <a className={styles.continueLink} href={createWhatsAppUrl(message)} target="_blank" rel="noreferrer"><MessageCircle size={19} aria-hidden="true" />Continuer sur WhatsApp</a>
          </div>
        </div>
      ) : null}
      <button ref={triggerRef} type="button" className="whatsapp-float" aria-label="Questions rapides avant WhatsApp" aria-expanded={open} aria-controls="whatsapp-questions" onClick={() => setOpen((current) => !current)}>
        <MessageCircle size={22} aria-hidden="true" /><span>WhatsApp</span>
      </button>
    </div>
  );
}
