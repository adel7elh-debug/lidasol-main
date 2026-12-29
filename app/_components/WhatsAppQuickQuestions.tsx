"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { createWhatsAppUrl, whatsappMessages } from "@/app/_lib/site";
import styles from "./WhatsAppQuickQuestions.module.css";

const questions = [
  {
    question: "Quels services proposez-vous ?",
    answer: "Nos trois pôles sont Conseil & Performance, Digitalisation & Technologie et Développement & Formation. Un diagnostic offert de 30 minutes vous aide à identifier votre priorité.",
  },
  {
    question: "Le Diagnostic 180° est-il offert ?",
    answer: "Oui, les 30 premières minutes sont offertes et sans engagement. Nous identifions une priorité et une première action. Toute étude approfondie fait ensuite l’objet d’un devis.",
  },
  {
    question: "Combien coûte un accompagnement ?",
    answer: "La page Tarifs indique les prix en DH HT et leur unité. Pour un devis précis, indiquez le résultat souhaité, le nombre de personnes concernées et votre échéance.",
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
  const [typedAnswer, setTypedAnswer] = useState("");
  const [typing, setTyping] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function closePanel() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function askQuestion(question: string) {
    setSelectedQuestion(question);
    setTypedAnswer("");
    setTyping(true);
    panelRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }

  useEffect(() => {
    if (!selectedQuestion) return;
    const answer = questions.find((item) => item.question === selectedQuestion)?.answer;
    if (!answer) return;
    let interval: ReturnType<typeof setInterval> | undefined;
    let position = 0;
    const delay = setTimeout(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setTypedAnswer(answer);
        setTyping(false);
        return;
      }
      interval = setInterval(() => {
        position = Math.min(position + 2, answer.length);
        setTypedAnswer(answer.slice(0, position));
        if (position === answer.length) {
          clearInterval(interval);
          setTyping(false);
        }
      }, 22);
    }, 450);
    return () => {
      clearTimeout(delay);
      clearInterval(interval);
    };
  }, [selectedQuestion]);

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
    ? `Bonjour NOVALIDA Conseil & Management,\n\nMa question : ${selectedQuestion}\n\nMon besoin : `
    : whatsappMessages.general;

  return (
    <div ref={widgetRef}>
      {open ? (
        <div ref={panelRef} className={styles.panel} id="whatsapp-questions" role="dialog" aria-labelledby="whatsapp-questions-title" tabIndex={-1}>
          <div className={styles.header}>
            <div><h2 id="whatsapp-questions-title">Questions rapides</h2><p>Une réponse avant de nous écrire.</p></div>
            <button type="button" onClick={closePanel} aria-label="Fermer les questions" className={styles.close}><X size={21} aria-hidden="true" /></button>
          </div>
          {selectedQuestion ? (
            <div className={styles.conversation}>
              <div className={styles.userMessage}><span>Vous</span><p>{selectedQuestion}</p></div>
              <div className={styles.answerMessage}>
                <span>NOVALIDA</span>
                <p aria-hidden="true">{typedAnswer || <span className={styles.typing}>…</span>}{typing && typedAnswer ? <span className={styles.typing}> ▍</span> : null}</p>
                <p className={styles.screenReaderOnly} role="status" aria-live="polite">{typing ? "NOVALIDA prépare la réponse." : typedAnswer}</p>
              </div>
            </div>
          ) : null}
          <div className={styles.questions}>
            <p className={styles.prompt}>{selectedQuestion ? "Une autre question ?" : "Choisissez votre question :"}</p>
            {questions.map(({ question }) => (
              <button type="button" key={question} disabled={typing || selectedQuestion === question} aria-pressed={selectedQuestion === question} onClick={() => askQuestion(question)}>{question}</button>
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
