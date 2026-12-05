"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { siteInfo } from "@/config/site-info";
import { FORM_SECTOR_OPTIONS } from "@/lib/form-sector-options";
import { isSiteInfoFilled } from "@/lib/site-contact";

type DemoRequestProps = {
  locale: string;
};

export function DemoRequest({ locale }: DemoRequestProps) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const recontactDelay = isSiteInfoFilled(siteInfo.delaiReponse)
    ? `sous ${siteInfo.delaiReponse.trim()}`
    : "rapidement";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      company: formData.get("company"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      sector: formData.get("sector"),
      message: formData.get("message"),
      locale,
    };

    try {
      const response = await fetch("/api/demo-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Erreur lors de l'envoi");
      }

      setSent(true);
      form.reset();
    } catch (err) {
      console.error(err);

      setError(
        "Impossible d'envoyer votre demande. Veuillez réessayer dans quelques instants."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative px-5 pb-24 pt-10 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          {/* Partie gauche */}
          <div className="pt-8">
            <div className="mb-5 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-bold tracking-[0.1em] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.3)]">
              DÉMO GRATUITE · SYSTÈME IA
            </div>

            <h1 className="max-w-xl text-4xl font-bold leading-[1.06] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Voyez comment nous relions
              <span className="mt-2 block"><span className="vxp-demo-highlight">
                acquisition, messages, appels et CRM.
              </span></span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-white/90">
              Décrivez votre activité et vos priorités (publicité, réponses
              clients, rendez-vous, suivi commercial). Nous vous montrons un
              parcours adapté — sans engagement.
            </p>

            <div className="mt-10 space-y-5">
              <Feature
                number="01"
                title="Votre parcours client"
                text="Acquisition, messages, appels, rendez-vous et CRM — ce que nous pouvons relier pour vous."
              />

              <Feature
                number="02"
                title="Démo concrète"
                text="Des exemples adaptés à votre secteur et aux outils que vous utilisez déjà."
              />

              <Feature
                number="03"
                title="Devis sur mesure"
                text="Après la démo, vous recevez une proposition chiffrée adaptée à vos besoins. Sans engagement."
              />
            </div>
          </div>

          {/* Formulaire */}
          <div className="vxp-form-card vxp-form-card--on-blue p-6 sm:p-8">
            {!sent ? (
              <>
                <div className="mb-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0026FC]">
                    VOXO AI
                  </p>

                  <h2 className="mt-3 text-3xl font-bold">
                    Réserver ma démo gratuite
                  </h2>

                  <p className="mt-3 text-[#5B6585]">
                    Indiquez vos priorités (publicité, messages, appels, devis,
                    CRM). Nous vous recontactons {recontactDelay} pour fixer le
                    créneau.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Nom et prénom"
                      name="name"
                      placeholder="Jean Dupont"
                    />

                    <Field
                      label="Entreprise"
                      name="company"
                      placeholder="Garage Dupont SA"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Téléphone"
                      name="phone"
                      type="tel"
                      placeholder="+41 79 000 00 00"
                    />

                    <Field
                      label="E-mail"
                      name="email"
                      type="email"
                      placeholder="contact@entreprise.ch"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="sector"
                      className="vxp-label mb-2 block"
                    >
                      Secteur d&apos;activité
                    </label>

                    <select
                      id="sector"
                      name="sector"
                      required
                      defaultValue=""
                      className="vxp-input"
                    >
                      <option value="" disabled>
                        Sélectionnez votre secteur
                      </option>
                      {FORM_SECTOR_OPTIONS.map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="vxp-label mb-2 block"
                    >
                      Que souhaitez-vous automatiser ?
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Ex : répondre aux appels, prendre des rendez-vous, répondre aux questions des clients..."
                      className="vxp-input resize-none"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="vxp-submit"
                  >
                    {loading
                      ? "Envoi en cours..."
                      : "Demander ma démo gratuite"}
                  </button>

                  <p className="text-center text-xs text-[#5B6585]">
                    Démonstration gratuite • Sans engagement
                  </p>
                </form>
              </>
            ) : (
              <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-3xl text-emerald-600">
                  ✓
                </div>

                <h2 className="text-3xl font-bold">
                  Demande reçue !
                </h2>

                <p className="mt-4 max-w-md text-lg leading-8 text-[#5B6585]">
                  Merci. Votre demande a bien été enregistrée. L&apos;équipe
                  VOXO AI vous contactera pour organiser votre démonstration
                  personnalisée en direct.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="vxp-label mb-2 block"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="vxp-input"
      />
    </div>
  );
}

function Feature({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-sm font-bold text-[#0026FC] shadow-[0_5px_0_#8FAAF0]">
        {number}
      </div>

      <div>
        <h3 className="font-semibold text-white">
          {title}
        </h3>

        <p className="mt-1 leading-6 text-white/80">
          {text}
        </p>
      </div>
    </div>
  );
}