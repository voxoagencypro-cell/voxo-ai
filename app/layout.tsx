import type { Metadata } from "next";
import { VOXO_BRAND } from "@/lib/brand-assets";
import { voxoSans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.voxo-ai.ch"),
  icons: {
    icon: [{ url: VOXO_BRAND.symbolV.src, type: "image/png" }],
    apple: [{ url: VOXO_BRAND.symbolV.src, type: "image/png" }],
  },
  title: "VOXO AI",
  description:
    "VOXO AI conçoit des systèmes qui relient acquisition, messages, appels, rendez-vous et suivi client.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={voxoSans.variable}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}