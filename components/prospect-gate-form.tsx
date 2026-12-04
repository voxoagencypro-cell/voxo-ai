"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Clock, Lock, Smile } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FieldError, Label } from "@/components/ui/label";
import { VoxoContainer } from "@/components/voxo/container";
import { WorkflowMockup } from "@/components/workflow-mockup";
import type { Locale } from "@/lib/i18n";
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

/** Libellés portail uniquement — valeurs API inchangées. */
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

const VALUE_BULLETS = [
  "Répond à vos messages et à vos appels, même quand vous êtes occupé",
  "Remplit votre agenda et relance vos prospects",
  "Suit vos devis et vos factures",
] as const;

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

function PortalValueBullets({ className }: { className?: string }) {
  return (
    <ul className={className}>
      {VALUE_BULLETS.map((text) => (
        <li
          key={text}
          className="flex gap-2.5 text-sm leading-relaxed text-zinc-300"
        >
          <span
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400"
            aria-hidden
          />
          {text}
        </li>
      ))}
    </ul>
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

  const navButtonClass =
    "h-12 flex-1 text-base sm:h-11 sm:text-sm min-h-[3rem] sm:min-h-0";

  return (
    <main className="hero-noise relative min-h-screen bg-[#02050b] py-5 sm:py-8">
      <VoxoContainer size="wide" className="relative">
        <div ref={formTopRef}>
          <div className="flex justify-center">
            <Logo locale={locale} />
          </div>

          <h1 className="mx-auto mt-4 max-w-2xl text-center text-lg font-semibold tracking-tight sm:text-2xl">
            Voyons ce que l&apos;IA peut faire pour votre entreprise
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm leading-relaxed text-zinc-400 sm:text-base">
            4 étapes, moins d&apos;une minute. Ensuite, le site s&apos;ouvre et vous
            découvrez comment VOXO AI peut vous aider.
          </p>

          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-zinc-400 sm:text-sm">
            <li className="flex items-center gap-1.5">
              <Clock size={14} className="shrink-0 text-brand-300" aria-hidden />
              Moins d&apos;une minute
            </li>
            <li className="hidden text-zinc-600 sm:inline" aria-hidden>
              ·
            </li>
            <li className="flex items-center gap-1.5">
              <Lock size={14} className="shrink-0 text-brand-300" aria-hidden />
              Réponses confidentielles
            </li>
            <li className="hidden text-zinc-600 sm:inline" aria-hidden>
              ·
            </li>
            <li className="flex items-center gap-1.5">
              <Smile size={14} className="shrink-0 text-brand-300" aria-hidden />
              Sans engagement
            </li>
          </ul>

          <div className="mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-10 xl:gap-14">
            <div className="lg:max-w-xl lg:justify-self-end lg:w-full">
              {success ? (
                <div
                  className="rounded-2xl border border-brand-400/30 bg-brand-500/10 p-6 text-center sm:p-8"
                  role="status"
                >
                  <p className="text-lg font-semibold">
                    {firstName
                      ? `Merci ${firstName} ! Votre demande est bien enregistrée.`
                      : "Merci ! Votre demande est bien enregistrée."}
                  </p>
                  <p className="mt-2 text-sm text-zinc-300">
                    Le site s&apos;ouvre dans quelques secondes.
                  </p>
                  <div className="mt-6 flex flex-col gap-3">
                    <Button
                      type="button"
                      onClick={navigateAfterSuccess}
                      className="h-12 w-full text-base"
                    >
                      Découvrir le site
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="h-12 w-full text-base"
                      href={`/${locale}/demo`}
                    >
                      Réserver ma démo gratuite
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-center text-xs font-medium text-brand-300 lg:text-left">
                    Étape {step} sur {TOTAL_STEPS}
                  </p>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-brand-500 transition-all duration-300"
                      style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
                    />
                  </div>

                  <div className="voxo-card mt-5 p-5 sm:p-6">
                    <h2
                      ref={stepTitleRef}
                      tabIndex={-1}
                      className="text-lg font-semibold outline-none"
                    >
                      {stepTitles[step - 1]}
                    </h2>
                    {stepSubtitles[step] && (
                      <p className="mt-1 text-sm text-zinc-400">
                        {stepSubtitles[step]}
                      </p>
                    )}

                    {step === 1 && (
                      <div className="mt-4 space-y-4">
                        <div className="grid gap-2">
                          {PRIORITY_OPTIONS.map((p) => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => togglePriority(p)}
                              className={`marketing-choice ${
                                form.priorities.includes(p)
                                  ? "marketing-choice-selected"
                                  : "marketing-choice-default"
                              }`}
                            >
                              {PORTAL_PRIORITY_LABELS[p]}
                            </button>
                          ))}
                        </div>
                        {errors.priorities && (
                          <FieldError id="priorities">
                            {errors.priorities}
                          </FieldError>
                        )}

                        {form.priorities.length > 1 && (
                          <fieldset className="border-t border-white/10 pt-4">
                            <legend className="text-sm font-medium text-zinc-200">
                              Et si vous ne deviez en garder qu&apos;une ?
                            </legend>
                            <div className="mt-3 grid gap-2">
                              {form.priorities.map((p) => (
                                <label
                                  key={p}
                                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-sm ${
                                    form.topPriority === p
                                      ? "border-brand-400/60 bg-brand-500/15"
                                      : "border-white/10 bg-[#0b111d]"
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name="topPriority"
                                    id={
                                      p === form.priorities[0]
                                        ? "topPriority"
                                        : undefined
                                    }
                                    checked={form.topPriority === p}
                                    onChange={() =>
                                      setForm({ ...form, topPriority: p })
                                    }
                                    className="text-brand-500"
                                  />
                                  {PORTAL_PRIORITY_LABELS[p]}
                                </label>
                              ))}
                            </div>
                            {errors.topPriority && (
                              <FieldError>{errors.topPriority}</FieldError>
                            )}
                          </fieldset>
                        )}
                      </div>
                    )}

                    {step === 2 && (
                      <div className="mt-4">
                        <div className="grid gap-2 sm:grid-cols-2">
                          {CHANNEL_OPTIONS.map((c) => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => toggleChannel(c)}
                              className={`marketing-choice ${
                                form.channels.includes(c)
                                  ? "marketing-choice-selected"
                                  : "marketing-choice-default"
                              }`}
                            >
                              {CHANNEL_LABELS[c]}
                            </button>
                          ))}
                        </div>
                        {errors.channels && (
                          <FieldError>{errors.channels}</FieldError>
                        )}
                      </div>
                    )}

                    {step === 3 && (
                      <div className="mt-4 space-y-4">
                        <div>
                          <Label htmlFor="companyName">
                            Nom de l&apos;entreprise
                          </Label>
                          <Input
                            id="companyName"
                            autoComplete="organization"
                            value={form.companyName}
                            invalid={Boolean(errors.companyName)}
                            onChange={(e) =>
                              setForm({ ...form, companyName: e.target.value })
                            }
                            className="mt-1.5"
                          />
                          {errors.companyName && (
                            <FieldError>{errors.companyName}</FieldError>
                          )}
                        </div>
                        <fieldset>
                          <legend className="text-sm text-zinc-300">
                            Nombre d&apos;employés
                          </legend>
                          <div className="mt-2 grid grid-cols-2 gap-2">
                            {EMPLOYEE_RANGES.map((range) => (
                              <button
                                key={range}
                                type="button"
                                onClick={() =>
                                  setForm({ ...form, employeeRange: range })
                                }
                                className={`marketing-choice ${
                                  form.employeeRange === range
                                    ? "marketing-choice-selected"
                                    : "marketing-choice-default"
                                }`}
                              >
                                {employeeLabels[range]}
                              </button>
                            ))}
                          </div>
                          {errors.employeeRange && (
                            <FieldError>{errors.employeeRange}</FieldError>
                          )}
                        </fieldset>
                      </div>
                    )}

                    {step === 4 && (
                      <div className="mt-4 space-y-4">
                        <div>
                          <Label htmlFor="contactName">Nom et prénom</Label>
                          <Input
                            id="contactName"
                            autoComplete="name"
                            value={form.contactName}
                            invalid={Boolean(errors.contactName)}
                            onChange={(e) =>
                              setForm({ ...form, contactName: e.target.value })
                            }
                            className="mt-1.5"
                          />
                          {errors.contactName && (
                            <FieldError>{errors.contactName}</FieldError>
                          )}
                        </div>
                        <div>
                          <Label htmlFor="email">E-mail</Label>
                          <Input
                            id="email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            value={form.email}
                            invalid={Boolean(errors.email)}
                            onChange={(e) =>
                              setForm({ ...form, email: e.target.value })
                            }
                            className="mt-1.5"
                          />
                          {errors.email && (
                            <FieldError>{errors.email}</FieldError>
                          )}
                        </div>
                        <div>
                          <Label htmlFor="phone">Téléphone</Label>
                          <Input
                            id="phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            placeholder="+41 79 000 00 00"
                            value={form.phone}
                            invalid={Boolean(errors.phone)}
                            onChange={(e) =>
                              setForm({ ...form, phone: e.target.value })
                            }
                            className="mt-1.5"
                          />
                          {errors.phone && (
                            <FieldError>{errors.phone}</FieldError>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="optionalDetail"
                            className="text-sm text-zinc-300"
                          >
                            Un détail à ajouter ? (facultatif)
                          </label>
                          <textarea
                            id="optionalDetail"
                            rows={2}
                            value={form.optionalDetail}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                optionalDetail: e.target.value,
                              })
                            }
                            className="marketing-input mt-1"
                          />
                        </div>

                        <label className="flex items-start gap-2 text-xs text-zinc-400">
                          <input
                            type="checkbox"
                            checked={form.marketingConsent}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                marketingConsent: e.target.checked,
                              })
                            }
                            className="mt-0.5 h-4 w-4 rounded border-white/20 text-brand-500"
                          />
                          <span>
                            J&apos;accepte de recevoir des actualités et offres de
                            VOXO AI. Je peux me désinscrire à tout moment.
                          </span>
                        </label>

                        <p className="text-xs leading-5 text-zinc-500">
                          Nous utiliserons vos coordonnées pour vous recontacter
                          au sujet de votre demande.{" "}
                          <Link
                            href={`/${locale}/politique-confidentialite`}
                            className="text-brand-300 underline underline-offset-2"
                          >
                            Politique de confidentialité
                          </Link>
                        </p>

                        {submitError && (
                          <p className="text-sm text-red-400" role="alert">
                            {submitError}
                          </p>
                        )}

                        <Button
                          type="button"
                          loading={submitting}
                          disabled={submitting}
                          onClick={handleSubmit}
                          className="h-12 w-full text-base sm:text-sm"
                        >
                          {submitting
                            ? "Envoi en cours…"
                            : "Découvrir VOXO AI"}
                        </Button>
                      </div>
                    )}

                    {step < 4 && (
                      <div className="mt-6 flex gap-3">
                        {step > 1 ? (
                          <Button
                            type="button"
                            variant="outline"
                            onClick={goBack}
                            className={navButtonClass}
                          >
                            Retour
                          </Button>
                        ) : (
                          <span className="flex-1" />
                        )}
                        <Button
                          type="button"
                          onClick={goNext}
                          className={navButtonClass}
                        >
                          Continuer
                        </Button>
                      </div>
                    )}

                    {step === 4 && (
                      <div className="mt-4">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={goBack}
                          className="h-12 w-full text-base sm:h-11 sm:text-sm"
                        >
                          Retour
                        </Button>
                      </div>
                    )}
                  </div>

                  <p className="mt-4 text-center text-xs text-zinc-500 lg:text-left">
                    <Link
                      href={`/${locale}/mentions-legales`}
                      className="underline underline-offset-2 hover:text-zinc-300"
                    >
                      Mentions légales
                    </Link>
                  </p>

                  <div className="mt-8 lg:hidden">
                    <PortalValueBullets className="space-y-3" />
                  </div>
                </>
              )}
            </div>

            <aside className="mt-10 hidden lg:mt-2 lg:block">
              <p className="text-lg font-semibold text-zinc-100">
                Ce que VOXO AI fait pour vous
              </p>
              <PortalValueBullets className="mt-4 space-y-3" />
              <div className="mt-6">
                <WorkflowMockup />
              </div>
            </aside>
          </div>
        </div>
      </VoxoContainer>
    </main>
  );
}