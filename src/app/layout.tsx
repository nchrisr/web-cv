import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Inter, JetBrains_Mono } from "next/font/google";

import "./globals.css";
import { RouteTransitions } from "@/components/site/transitions";
import React from "react";

export const metadata: Metadata = {
  title: { default: "Rodney N-Chris", template: "%s · Rodney N-Chris" },
  description: "Backend engineer: resume, projects and open source work",
};

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

// Code font: the hero animation and the tagline.
const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

const THEME_SCRIPT = `try{var d=document.documentElement,t=localStorage.getItem("theme"),p=localStorage.getItem("palette");if(t==="light"||t==="dark")d.dataset.theme=t;if(p==="blue"||p==="charcoal")d.dataset.palette=p}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-palette="charcoal"
      // the theme script below may change these before React loads
      suppressHydrationWarning
      className={`${inter.className} ${mono.variable}`}
    >
      <head>
        {/* Apply the saved theme before the first paint, so the page never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <RouteTransitions />
        {children}
      </body>
      <Analytics />
    </html>
  );
}
