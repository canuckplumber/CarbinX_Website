import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://carbinx.com"),
  title: {
    default: "CarbinX — OEM of carbon abatement and energy savings appliances",
    template: "%s · CarbinX",
  },
  description:
    "CarbinX designs and manufactures carbon abatement and energy savings appliances for commercial and residential boilers. We capture flue gas CO₂ at the source and turn it into useful materials.",
  openGraph: {
    title: "CarbinX",
    description:
      "OEM of carbon abatement and energy savings appliances. Capture CO₂ at the source.",
    url: "https://carbinx.com",
    siteName: "CarbinX",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-paper text-ink font-sans">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
