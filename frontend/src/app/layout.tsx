import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ResilCode AI — Automated Security Scanning for AI-Generated Code",
  description:
    "Scan JavaScript, TypeScript, React, Express, and Python projects with custom Semgrep rules. Findings include CWE and OWASP categories. AI-assisted patching is in development.",
  applicationName: "ResilCode AI",
  keywords: [
    "application security",
    "OWASP",
    "AI code security",
    "static analysis",
    "vulnerability remediation",
    "developer security",
  ],
  openGraph: {
    title: "ResilCode AI — Security for AI-Generated Code",
    description:
      "Automated security scanning for .zip uploads and GitHub branches. OWASP and CWE mapping with AI-assisted patching in development.",
    type: "website",
    siteName: "ResilCode AI",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0e17",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint to avoid a flash of the wrong palette. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{var t=localStorage.getItem("aegis-theme");var d=document.documentElement;if(t==="light"){d.classList.remove("dark");d.classList.add("light");}}catch(e){}})();',
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- App Router loads these once globally */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- App Router loads these once globally */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface-container-lowest font-body-md text-body-md text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}
