import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, Source_Serif_4, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { CookieConsentBanner } from "@/components/cookies/cookie-consent-banner";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif-4",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#002B49",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "Stratum Research Ltd — Market Intelligence, Polling & Commercial Intermediation",
    template: "%s | Stratum Research Ltd",
  },
  description:
    "Independent market intelligence, primary empirical fieldwork, public polling, and bilateral commercial intermediation across East Africa and emerging trade corridors.",
  applicationName: "STRATUM",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "STRATUM",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/images/logo/stratfavicon.png", type: "image/png" },
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/images/logo/stratfavicon.png",
    apple: [
      { url: "/images/logo/stratfavicon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSans.variable} ${sourceSerif4.variable} ${ibmPlexMono.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head />
      <body
        className="min-h-full flex flex-col font-sans bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white"
        suppressHydrationWarning
      >
        {children}
        <CookieConsentBanner />
      </body>
    </html>
  );
}
