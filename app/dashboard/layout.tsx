import { redirect } from "next/navigation";
import { getVerifiedUser } from "@/lib/dashboard-auth";
import { homeV2Sora } from "@/components/home-v2/sora-font";
import "./dashboard-v2.css";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getVerifiedUser();

  if (!user) {
    redirect("/login");
  }

  return <div className={homeV2Sora.className}>{children}</div>;
}