"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { VOXO_BRAND } from "@/lib/brand-assets";
import { DashIcon, type DashIconName } from "./dash-icons";

const menuItems: { label: string; href: string; icon: DashIconName }[] = [
  { label: "Dashboard", href: "/dashboard", icon: "home" },
  { label: "Appels", href: "/dashboard/appels", icon: "phone" },
  { label: "Rendez-vous", href: "/dashboard/rendez-vous", icon: "calendar" },
  { label: "Calendrier", href: "/dashboard/calendrier", icon: "grid" },
  { label: "Clients", href: "/dashboard/clients", icon: "users" },
  { label: "Agents IA", href: "/dashboard/agents", icon: "bot" },
  { label: "Statistiques", href: "/dashboard/statistiques", icon: "chart" },
  { label: "Notifications", href: "/dashboard/notifications", icon: "bell" },
  { label: "Paramètres", href: "/dashboard/parametres", icon: "settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [loggingOut, setLoggingOut] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [demoCount, setDemoCount] = useState(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    async function loadDemoCount() {
      try {
        const response = await fetch(
          `/api/admin-demo-count?t=${Date.now()}`,
          {
            cache: "no-store",
          }
        );

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        setDemoCount(data.count ?? 0);
      } catch (error) {
        console.error(
          "Erreur récupération compteur demandes de démo :",
          error
        );
      }
    }

    async function checkAdmin() {
      const supabase = createClient();

      const {
        data: { user },
      } = await supabase.auth.getUser();

      const adminEmail =
        process.env.NEXT_PUBLIC_VOXO_ADMIN_EMAIL
          ?.trim()
          .toLowerCase();

      const userEmail =
        user?.email
          ?.trim()
          .toLowerCase();

      const admin = Boolean(
        adminEmail &&
          userEmail &&
          adminEmail === userEmail
      );

      setIsAdmin(admin);

      if (admin) {
        await loadDemoCount();

        interval = setInterval(() => {
          loadDemoCount();
        }, 2000);
      } else {
        setDemoCount(0);
      }
    }

    checkAdmin();

    function handleFocus() {
      loadDemoCount();
    }

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);

      if (interval) {
        clearInterval(interval);
      }
    };
  }, [pathname]);

  function isActive(href: string) {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  }

  async function handleLogout() {
    setLoggingOut(true);

    const supabase = createClient();

    const { error } =
      await supabase.auth.signOut();

    if (error) {
      console.error(
        "Erreur de déconnexion :",
        error
      );

      setLoggingOut(false);
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  return (
    <aside className="vxd-sidebar flex min-h-screen w-72 shrink-0 flex-col p-6 text-white">
      <div className="mb-8">
        <Link href="/dashboard" className="block" aria-label="VOXO AI, tableau de bord">
          <Image
            src={VOXO_BRAND.logoFull.src}
            alt={VOXO_BRAND.logoFull.alt}
            width={VOXO_BRAND.logoFull.width}
            height={VOXO_BRAND.logoFull.height}
            className="h-9 w-auto"
            priority
          />

          <p className="mt-3 text-xs font-semibold uppercase tracking-[.16em] text-[#93A5E8]">
            Espace client
          </p>
        </Link>
      </div>

      <nav className="space-y-1.5">
        {menuItems.map((item) => {
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`vxd-nav-item${active ? " vxd-nav-item--active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <DashIcon name={item.icon} />
              <span>{item.label}</span>
            </Link>
          );
        })}

        {isAdmin && (
          <>
            <div className="my-4 border-t border-white/10" />

            <p className="px-4 pb-1 text-xs font-semibold uppercase tracking-[.16em] text-[#7FD0FF]">
              Admin VOXO
            </p>

            <Link
              href="/dashboard/demandes-demo"
              className={`vxd-nav-item${
                isActive("/dashboard/demandes-demo") ? " vxd-nav-item--active" : ""
              }`}
              aria-current={isActive("/dashboard/demandes-demo") ? "page" : undefined}
            >
              <DashIcon name="inbox" />
              <span className="flex-1">Demandes entrantes</span>

              {demoCount > 0 && <span className="vxd-badge">{demoCount}</span>}
            </Link>
          </>
        )}
      </nav>

      <div className="mt-auto pt-10">
        <div className="vxd-agent-card">
          <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#7FD0FF]">
            Agent IA
          </p>

          <div className="mt-3 flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative h-3 w-3 rounded-full bg-emerald-400" />
            </span>

            <div>
              <p className="text-sm font-semibold text-white">
                Emma
              </p>

              <p className="text-xs text-[#93A5E8]">
                En ligne
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="vxd-logout"
        >
          {loggingOut
            ? "Déconnexion..."
            : "Se déconnecter"}
        </button>
      </div>
    </aside>
  );
}