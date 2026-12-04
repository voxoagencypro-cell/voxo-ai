"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import {
  CHANNEL_CHIP_ICONS,
  EMPLOYEE_CHIP_ICONS,
  PRIORITY_CHIP_ICONS,
} from "@/lib/portail-chip-icons";
import { getSafeNextPath } from "@/lib/safe-next-path";
import {
  CHANNEL_LABELS,
  CHANNEL_OPTIONS,
  EMPLOYEE_RANGES,
  PRIORITY_OPTIONS,
  type ChannelOption,
  type EmployeeRange,
  type PriorityOption,
  type ProspectIntakePayload,
} from "@/lib/prospect-intake-types";

const TOTAL_STEPS = 4;

const PORTAL_PRIORITY_LABELS: Record<PriorityOption, string> = {
  acquisition: "Trouver plus de clients",
  ads: "Rendre ma publicité plus rentable",
  messages: "Répondre plus vite aux messages",
  calls: "Ne plus manquer d'appels",
  appointments: "Remplir mon agenda sans allers-retours",
  followup: "Relancer prospects et devis",
  organization: "Gagner du temps sur l'administratif",
  other: "Autre",
};

const employeeLabels: Record<EmployeeRange, string> = {
  solo: "Indépendant / seul",
  "2-5": "2 à 5",
  "6-10": "6 à 10",
  "11-50": "11 à 50",
  "51-200": "51 à 200",
  "200+": "Plus de 200",
};

function firstNameFromContactName(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "";
  return trimmed.split(/\s+/)[0] ?? trimmed;
}

type FormState = {
  companyName: string;
  employeeRange: EmployeeRange | "";
  contactName: string;
  email: string;
  phone: string;
  priorities: PriorityOption[];
  channels: ChannelOption[];
  topPriority: PriorityOption | "";
  optionalDetail: string;
  marketingConsent: boolean;
};

const initialState: FormState = {
  companyName: "",
  employeeRange: "",
  contactName: "",
  email: "",
  phone: "",
  priorities: [],
  channels: [],
  topPriority: "",
  optionalDetail: "",
  marketingConsent: false,
};

function VxChip({
  label,
  icon: Icon,
  pressed,
  onToggle,
}: {
  label: string;
  icon: LucideIcon;
  pressed: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className={pressed ? "vx-chip vx-chip-on" : "vx-chip"}
      aria-pressed={pressed}
      onClick={onToggle}
    >
      <span className="vx-chip-tile">
        <Icon size={18} strokeWidth={2.25} aria-hidden />
      </span>
      <span className="vx-chip-label">{label}</span>
      {pressed ? <Check className="vx-chip-check" size={18} aria-hidden /> : null}
    </button>
  );
}

export function ProspectGateForm({ locale }: { locale: Locale }) {
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get("next");
  const formTopRef = useRef<HTMLDivElement>(null);
  const stepTitleRef = useRef<HTMLHeadingElement>(null);

  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [destination, setDestination] = useState(`/${locale}`);

  const progressPct = Math.round((step / TOTAL_STEPS) * 100);

  useEffect(() => {
    formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    stepTitleRef.current?.focus();
  }, [step]);

  useEffect(() => {
    if (form.priorities.length === 1) {
      setForm((f) => ({
        ...f,
        topPriority: form.priorities[0]!,
      }));
    } else if (
      form.topPriority &&
      !form.priorities.includes(form.topPriority as PriorityOption)
    ) {
      setForm((f) => ({ ...f, topPriority: "" }));
    }
  }, [form.priorities, form.topPriority]);

  function togglePriority(p: PriorityOption) {
    setForm((f) => {
      const has = f.priorities.includes(p);
      const priorities = has
        ? f.priorities.filter((x) => x !== p)
        : [...f.priorities, p];
      return { ...f, priorities };
    });
  }

  function toggleChannel(c: ChannelOption) {
    setForm((f) => {
      if (c === "none_yet") {
        return { ...f, channels: ["none_yet"] };
      }
      const withoutNone = f.channels.filter((x) => x !== "none_yet");
      const has = withoutNone.includes(c);
      const channels = has
        ? withoutNone.filter((x) => x !== c)
        : [...withoutNone, c];
      return { ...f, channels };
    });
  }

  function validateStep(s: number): boolean {
    const nextErrors: Record<string, string> = {};

    if (s === 1) {
      if (form.priorities.length === 0) {
        nextErrors.priorities = "Choisissez au moins un objectif.";
      } else if (form.priorities.length > 1 && !form.topPriority) {
        nextErrors.topPriority = "Choisissez votre priorité principale.";
      }
    }

    if (s === 2 && form.channels.length === 0) {
      nextErrors.channels = "Choisissez au moins une option.";
    }

    if (s === 3) {
      if (!form.companyName.trim()) {
        nextErrors.companyName = "Indiquez le nom de l'entreprise.";
      }
      if (!form.employeeRange) {
        nextErrors.employeeRange = "Choisissez une taille.";
      }
    }

    if (s === 4) {
      if (!form.contactName.trim()) {
        nextErrors.contactName = "Indiquez votre nom.";
      }
      if (!form.email.trim()) {
        nextErrors.email = "Indiquez votre e-mail.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = "E-mail invalide.";
      }
      if (!form.phone.trim()) {
        nextErrors.phone = "Indiquez votre téléphone.";
      }
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      const el = document.getElementById(firstKey);
      el?.focus();
      return false;
    }

    return true;
  }

  function goNext() {
    if (!validateStep(step)) return;
    setErrors({});
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  }

  function goBack() {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  }

  async function handleSubmit() {
    if (!validateStep(4)) return;

    setSubmitting(true);
    setSubmitError(null);

    const topPriority =
      form.priorities.length === 1
        ? form.priorities[0]!
        : (form.topPriority as PriorityOption);

    const payload: ProspectIntakePayload = {
      locale,
      companyName: form.companyName,
      contactName: form.contactName,
      email: form.email,
      phone: form.phone,
      employeeRange: form.employeeRange as EmployeeRange,
      priorities: form.priorities,
      topPriority,
      channels: form.channels,
      optionalDetail: form.optionalDetail || undefined,
      marketingConsent: form.marketingConsent,
    };

    try {
      const response = await fetch("/api/prospect-intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setSubmitError(
          data.error ||
            "Envoi impossible. Vérifiez votre connexion et réessayez.",
        );
        setSubmitting(false);
        return;
      }

      const dest = getSafeNextPath(nextUrl, locale);
      setDestination(dest);
      setSuccess(true);
      setSubmitting(false);
      window.setTimeout(() => {
        window.location.assign(dest);
      }, 4000);
    } catch {
      setSubmitError("Erreur réseau. Réessayez dans un instant.");
      setSubmitting(false);
    }
  }

  function navigateAfterSuccess() {
    window.location.assign(destination);
  }

  const stepTitles = [
    "Qu'aimeriez-vous améliorer ?",
    "Où vos clients vous contactent-ils ?",
    "Votre entreprise",
    "Dernière étape : vos coordonnées",
  ];

  const stepSubtitles: Record<number, string | undefined> = {
    1: "Plusieurs choix possibles",
    4: "Uniquement pour vous recontacter au sujet de votre demande.",
  };

  const firstName = firstNameFromContactName(form.contactName);

  if (success) {
    return (
      <div ref={formTopRef} className="vx-success" role="status">
        <div className="vx-success-tile">
          <Check size={44} strokeWidth={2.5} aria-hidden />
        </div>
        <h2 className="vx-success-title">
          Merci {firstName ? `${firstName} ` : ""}!
        </h2>
        <p className="vx-success-lead">
          Votre demande est bien enregistrée. Nous vous recontactons très vite.
        </p>
        <div className="vx-form-card vx-success-card">
          <p className="vx-success-card-text">
            Le site s&apos;ouvre dans quelques secondes
          </p>
          <div className="vx-success-progress" aria-hidden>
            <div className="vx-success-progress-fill" />
          </div>
          <div className="vx-success-actions">
            <button
              type="button"
              className="vx-btn vx-btn--block"
              onClick={navigateAfterSuccess}
            >
              Découvrir le site
              <ArrowRight size={20} aria-hidden />
            </button>
            <Link
              href={`/${locale}/demo`}
              className="vx-btn-secondary"
            >
              Réserver ma démo gratuite
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={formTopRef}>
      <div className="vx-step-meta">
        <p className="vx-step-label">
          Étape {step} sur {TOTAL_STEPS}
        </p>
        <p className="vx-step-pct">{progressPct} %</p>
      </div>
      <div className="vx-progress-track" aria-hidden>
        <div
          className="vx-progress-fill"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="vx-form-card">
        <h2
          ref={stepTitleRef}
          tabIndex={-1}
          className="vx-step-title"
        >
          {stepTitles[step - 1]}
        </h2>
        {stepSubtitles[step] && (
          <p className="vx-step-sub">{stepSubtitles[step]}</p>
        )}

        {step === 1 && (
          <div className="mt-4 space-y-4">
            <div className="vx-chip-grid vx-chip-grid--2">
              {PRIORITY_OPTIONS.map((p) => (
                <VxChip
                  key={p}
                  label={PORTAL_PRIORITY_LABELS[p]}
                  icon={PRIORITY_CHIP_ICONS[p]}
                  pressed={form.priorities.includes(p)}
                  onToggle={() => togglePriority(p)}
                />
              ))}
            </div>
            {errors.priorities && (
              <p className="vx-field-error" role="alert" id="priorities">
                {errors.priorities}
              </p>
            )}

            {form.priorities.length > 1 && (
              <fieldset>
                <hr className="vx-priority-sep" />
                <legend className="vx-priority-legend">
                  Et si vous ne deviez en garder qu&apos;une ?
                </legend>
                <div className="vx-priority-options">
                  {form.priorities.map((p) => {
                    const selected = form.topPriority === p;
                    return (
                      <label
                        key={p}
                        className={
                          selected
                            ? "vx-priority-option vx-priority-option--on"
                            : "vx-priority-option"
                        }
                      >
                        <input
                          type="radio"
                          name="topPriority"
                          id={
                            p === form.priorities[0] ? "topPriority" : undefined
                          }
                          checked={selected}
                          onChange={() =>
                            setForm({ ...form, topPriority: p })
                          }
                        />
                        <span className="vx-priority-dot" aria-hidden />
                        {PORTAL_PRIORITY_LABELS[p]}
                      </label>
                    );
                  })}
                </div>
                {errors.topPriority && (
                  <p className="vx-field-error" role="alert">
                    {errors.topPriority}
                  </p>
                )}
              </fieldset>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="mt-4">
            <div className="vx-chip-grid vx-chip-grid--2">
              {CHANNEL_OPTIONS.map((c) => (
                <VxChip
                  key={c}
                  label={CHANNEL_LABELS[c]}
                  icon={CHANNEL_CHIP_ICONS[c]}
                  pressed={form.channels.includes(c)}
                  onToggle={() => toggleChannel(c)}
                />
              ))}
            </div>
            {errors.channels && (
              <p className="vx-field-error" role="alert">
                {errors.channels}
              </p>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="mt-2">
            <div className="vx-field">
              <label className="vx-label" htmlFor="companyName">
                Nom de l&apos;entreprise
              </label>
              <input
                id="companyName"
                autoComplete="organization"
                value={form.companyName}
                className={
                  errors.companyName ? "vx-input vx-input--invalid" : "vx-input"
                }
                onChange={(e) =>
                  setForm({ ...form, companyName: e.target.value })
                }
              />
              {errors.companyName && (
                <p className="vx-field-error" role="alert">
                  {errors.companyName}
                </p>
              )}
            </div>
            <fieldset className="vx-field">
              <legend className="vx-label">Nombre d&apos;employés</legend>
              <div className="vx-chip-grid vx-chip-grid--2 mt-2">
                {EMPLOYEE_RANGES.map((range) => (
                  <VxChip
                    key={range}
                    label={employeeLabels[range]}
                    icon={EMPLOYEE_CHIP_ICONS[range]}
                    pressed={form.employeeRange === range}
                    onToggle={() =>
                      setForm({ ...form, employeeRange: range })
                    }
                  />
                ))}
              </div>
              {errors.employeeRange && (
                <p className="vx-field-error" role="alert">
                  {errors.employeeRange}
                </p>
              )}
            </fieldset>
          </div>
        )}

        {step === 4 && (
          <div className="mt-2">
            <div className="vx-field">
              <label className="vx-label" htmlFor="contactName">
                Nom et prénom
              </label>
              <input
                id="contactName"
                autoComplete="name"
                value={form.contactName}
                className={
                  errors.contactName ? "vx-input vx-input--invalid" : "vx-input"
                }
                onChange={(e) =>
                  setForm({ ...form, contactName: e.target.value })
                }
              />
              {errors.contactName && (
                <p className="vx-field-error" role="alert">
                  {errors.contactName}
                </p>
              )}
            </div>
            <div className="vx-field">
              <label className="vx-label" htmlFor="email">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={form.email}
                className={errors.email ? "vx-input vx-input--invalid" : "vx-input"}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && (
                <p className="vx-field-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>
            <div className="vx-field">
              <label className="vx-label" htmlFor="phone">
                Téléphone
              </label>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+41 79 000 00 00"
                value={form.phone}
                className={errors.phone ? "vx-input vx-input--invalid" : "vx-input"}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              {errors.phone && (
                <p className="vx-field-error" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="vx-field">
              <label className="vx-label" htmlFor="optionalDetail">
                Un détail à ajouter ? (facultatif)
              </label>
              <textarea
                id="optionalDetail"
                rows={3}
                value={form.optionalDetail}
                onChange={(e) =>
                  setForm({ ...form, optionalDetail: e.target.value })
                }
                className="vx-textarea"
              />
            </div>

            <label className="vx-consent">
              <input
                type="checkbox"
                checked={form.marketingConsent}
                onChange={(e) =>
                  setForm({
                    ...form,
                    marketingConsent: e.target.checked,
                  })
                }
                className="mt-0.5 h-4 w-4 rounded border-zinc-300 text-[#0026FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0026FC]"
              />
              <span>
                J&apos;accepte de recevoir des actualités et offres de VOXO AI.
                Je peux me désinscrire à tout moment.
              </span>
            </label>

            <p className="vx-legal-note">
              Nous utiliserons vos coordonnées pour vous recontacter au sujet de
              votre demande.{" "}
              <Link href={`/${locale}/politique-confidentialite`}>
                Politique de confidentialité
              </Link>
            </p>

            {submitError && (
              <p className="vx-field-error" role="alert">
                {submitError}
              </p>
            )}

            <div className="mt-4 space-y-3">
              <button
                type="button"
                className="vx-btn vx-btn--block"
                disabled={submitting}
                onClick={handleSubmit}
              >
                {submitting ? (
                  <>
                    <Loader2 className="animate-spin" size={20} aria-hidden />
                    Envoi en cours…
                  </>
                ) : (
                  <>
                    Découvrir VOXO AI
                    <ArrowRight size={20} aria-hidden />
                  </>
                )}
              </button>
              <button
                type="button"
                className="vx-btn-back w-full text-center"
                onClick={goBack}
              >
                Retour
              </button>
            </div>
          </div>
        )}

        {step < 4 && (
          <div className="vx-nav-row">
            {step > 1 ? (
              <button type="button" className="vx-btn-back" onClick={goBack}>
                Retour
              </button>
            ) : (
              <span className="w-16 shrink-0" aria-hidden />
            )}
            <button type="button" className="vx-btn" onClick={goNext}>
              Continuer
              <ArrowRight size={20} aria-hidden />
            </button>
          </div>
        )}

      </div>

      <p className="vx-footer-legal">
        <Link href={`/${locale}/mentions-legales`}>Mentions légales</Link>
      </p>
    </div>
  );
}