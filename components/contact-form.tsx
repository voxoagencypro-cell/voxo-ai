"use client";

import { useState } from "react";
import { FORM_SECTOR_OPTIONS } from "@/lib/form-sector-options";
import type { Locale } from "@/lib/i18n";

export type ContactPrefill = {
  name?: string;
  company?: string;
  phone?: string;
  email?: string;
};

export function ContactForm({
  locale,
  prefill,
}: {
  locale: Locale;
  prefill?: ContactPrefill;
}) {
  const [name, setName] = useState(prefill?.name ?? "");
  const [company, setCompany] = useState(prefill?.company ?? "");
  const [phone, setPhone] = useState(prefill?.phone ?? "");
  const [email, setEmail] = useState(prefill?.email ?? "");
  const [sector, setSector] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (sent) {
    return (
      <div className="vxp-form-card">
        <h2 className="text-2xl font-semibold">Demande enregistrée</h2>
        <p className="mt-3 text-[#5B6585]">
          Nous vous recontacterons prochainement à propos de votre demande.
        </p>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          phone,
          email,
          sector: sector || "Non précisé",
          message,
          locale,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Envoi impossible.");
        setSubmitting(false);
        return;
      }

      setSent(true);
    } catch {
      setError("Erreur réseau. Réessayez dans un instant.");
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="vxp-form-card grid gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom" value={name} onChange={setName} required />
        <Field
          label="Entreprise"
          value={company}
          onChange={setCompany}
          required
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Téléphone"
          type="tel"
          value={phone}
          onChange={setPhone}
          required
        />
        <Field
          label="E-mail"
          type="email"
          value={email}
          onChange={setEmail}
          required
        />
      </div>
      <label className="vxp-label grid gap-2">
        Secteur d&apos;activité
        <select
          value={sector}
          onChange={(e) => setSector(e.target.value)}
          className="vxp-input"
        >
          <option value="">Sélectionnez votre secteur (facultatif)</option>
          {FORM_SECTOR_OPTIONS.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>
      <label className="vxp-label grid gap-2">
        Message
        <textarea
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="vxp-input"
          placeholder="Décrivez votre besoin ou demandez une démo…"
        />
      </label>

      {error && (
        <p className="text-sm font-semibold text-red-600" role="alert">
          {error}
        </p>
      )}

      <button type="submit" disabled={submitting} className="vxp-submit">
        {submitting ? "Envoi…" : "Envoyer ma demande"}
      </button>
    </form>
  );
}

function Field({
  label,
  type = "text",
  value,
  onChange,
  required,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <label className="vxp-label grid gap-2">
      {label}
      <input
        required={required}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="vxp-input h-12"
      />
    </label>
  );
}
