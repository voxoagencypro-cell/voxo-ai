import { Suspense } from "react";
import LoginForm from "./login-form";
import { homeV2Sora } from "@/components/home-v2/sora-font";
import "../dashboard/dashboard-v2.css";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className={`vxd-login flex min-h-screen items-center justify-center text-white ${homeV2Sora.className}`}>
          <p className="text-white/80">Chargement…</p>
        </main>
      }
    >
      <div className={homeV2Sora.className}>
        <LoginForm />
      </div>
    </Suspense>
  );
}
