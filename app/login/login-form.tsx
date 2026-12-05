"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { VOXO_BRAND } from "@/lib/brand-assets";
import { createClient } from "@/lib/supabase/client";
import {
  logAuthError,
  loginErrorMessage,
  recoveryCallbackUserMessage,
} from "@/lib/auth-login-messages";

type Mode = "login" | "forgot" | "update-password";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialMode = useMemo((): Mode => {
    const mode = searchParams.get("mode");
    if (mode === "update-password") return "update-password";
    if (mode === "forgot") return "forgot";
    return "login";
  }, [searchParams]);

  const [mode, setMode] = useState<Mode>(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const callbackError = recoveryCallbackUserMessage(
      searchParams.get("error"),
    );
    if (callbackError) {
      setErrorMessage(callbackError);
      setMode("login");
    }
  }, [searchParams]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setErrorMessage("");
    setInfoMessage("");

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      logAuthError("signInWithPassword", error);
      setErrorMessage(loginErrorMessage(error));
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  async function handleForgotPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setErrorMessage("");
    setInfoMessage("");

    const response = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim() }),
    });

    if (!response.ok) {
      setErrorMessage(
        "Impossible d'envoyer l'e-mail de réinitialisation. Vérifiez l'adresse ou réessayez plus tard.",
      );
      setLoading(false);
      return;
    }

    setInfoMessage(
      "Si un compte existe pour cette adresse, un e-mail de réinitialisation vient d'être envoyé. Consultez aussi les spams.",
    );
    setLoading(false);
  }

  async function handleUpdatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (newPassword.length < 8) {
      setErrorMessage("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage("Les mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setInfoMessage("");

    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      logAuthError("updateUser password", error);
      setErrorMessage(
        "Impossible de mettre à jour le mot de passe. Recommencez depuis le lien reçu par e-mail.",
      );
      setLoading(false);
      return;
    }

    setInfoMessage("Mot de passe mis à jour. Redirection vers le tableau de bord…");
    router.push("/dashboard");
    router.refresh();
  }

  function switchMode(next: Mode) {
    setMode(next);
    setErrorMessage("");
    setInfoMessage("");
  }

  return (
    <main className="vxd-login flex min-h-screen items-center justify-center px-6 py-12 text-white">
      <div className="vxd-login-orbit" aria-hidden="true" />
      <div className="relative w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <h1 className="sr-only">VOXO AI · Espace client</h1>
          <Image
            src={VOXO_BRAND.logoFull.src}
            alt={VOXO_BRAND.logoFull.alt}
            width={VOXO_BRAND.logoFull.width}
            height={VOXO_BRAND.logoFull.height}
            className="h-11 w-auto drop-shadow-[0_2px_8px_rgba(0,8,70,0.35)]"
            priority
          />

          <p className="mt-4 text-white/85">
            {mode === "forgot"
              ? "Réinitialisation du mot de passe administrateur."
              : mode === "update-password"
                ? "Choisissez un nouveau mot de passe."
                : "Connectez-vous à votre espace administrateur."}
          </p>
        </div>

        <section className="vxd-login-card">
          {mode === "login" && (
            <form onSubmit={handleLogin} className="space-y-6">
              <EmailField email={email} setEmail={setEmail} />

              <label className="block">
                <span className="text-sm font-semibold text-[#0B1440]">
                  Mot de passe
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Votre mot de passe"
                  autoComplete="current-password"
                  required
                  className={inputClass}
                />
              </label>

              <Messages error={errorMessage} info={infoMessage} />

              <button type="submit" disabled={loading} className={buttonClass}>
                {loading ? "Connexion..." : "Se connecter"}
              </button>

              <button
                type="button"
                onClick={() => switchMode("forgot")}
                className="w-full text-center text-sm font-semibold text-[#0026FC] transition hover:text-[#001A9E]"
              >
                Mot de passe oublié
              </button>
            </form>
          )}

          {mode === "forgot" && (
            <form onSubmit={handleForgotPassword} className="space-y-6">
              <EmailField email={email} setEmail={setEmail} />

              <p className="text-sm leading-6 text-[#5B6585]">
                Nous enverrons un lien sécurisé Supabase à l&apos;adresse
                indiquée. Aucun mot de passe n&apos;est modifié sans ce lien.
              </p>

              <Messages error={errorMessage} info={infoMessage} />

              <button type="submit" disabled={loading} className={buttonClass}>
                {loading ? "Envoi..." : "Envoyer le lien de réinitialisation"}
              </button>

              <button
                type="button"
                onClick={() => switchMode("login")}
                className="w-full text-center text-sm font-semibold text-[#5B6585] transition hover:text-[#0B1440]"
              >
                Retour à la connexion
              </button>
            </form>
          )}

          {mode === "update-password" && (
            <form onSubmit={handleUpdatePassword} className="space-y-6">
              <label className="block">
                <span className="text-sm font-semibold text-[#0B1440]">
                  Nouveau mot de passe
                </span>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-[#0B1440]">
                  Confirmer le mot de passe
                </span>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className={inputClass}
                />
              </label>

              <Messages error={errorMessage} info={infoMessage} />

              <button type="submit" disabled={loading} className={buttonClass}>
                {loading ? "Enregistrement..." : "Enregistrer le mot de passe"}
              </button>
            </form>
          )}
        </section>

        <p className="mt-6 text-center text-sm text-white/75">
          Accès réservé aux administrateurs VOXO AI.
        </p>
      </div>
    </main>
  );
}

function EmailField({
  email,
  setEmail,
}: {
  email: string;
  setEmail: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-[#0B1440]">Adresse e-mail</span>
      <input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="vous@entreprise.ch"
        autoComplete="email"
        required
        className={inputClass}
      />
    </label>
  );
}

function Messages({ error, info }: { error: string; info: string }) {
  return (
    <>
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {info && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {info}
        </div>
      )}
    </>
  );
}

const inputClass = "vxd-login-input";

const buttonClass = "vxd-login-button";
