import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
// Self-hosted fonts (@fontsource): avoids fetching Google Fonts at build time, which fails intermittently on Vercel.
import "@fontsource/plus-jakarta-sans/latin-300.css";
import "@fontsource/plus-jakarta-sans/latin-400.css";
import "@fontsource/plus-jakarta-sans/latin-500.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import "@fontsource/plus-jakarta-sans/latin-800.css";
import "@fontsource/kanit/thai-300.css";
import "@fontsource/kanit/latin-300.css";
import "@fontsource/kanit/thai-400.css";
import "@fontsource/kanit/latin-400.css";
import "@fontsource/kanit/thai-500.css";
import "@fontsource/kanit/latin-500.css";
import "@fontsource/kanit/thai-600.css";
import "@fontsource/kanit/latin-600.css";
import "@fontsource/kanit/thai-700.css";
import "@fontsource/kanit/latin-700.css";
import "@fontsource/kanit/thai-800.css";
import "@fontsource/kanit/latin-800.css";
import "@fontsource/geist-mono/latin-400.css";

export const metadata: Metadata = {
  title: "MAVIXTECH CO., LTD.",
  description:
    "MAVIXTECH CO., LTD. — IT, POS, PBX, Cloud & Network Security solutions for hotels, enterprises, and government organizations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
