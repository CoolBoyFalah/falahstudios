import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Providers from "../components/Providers";
import { preferencesBootScript } from "../lib/i18n";

// No generated fallback: it would put Arial, which has Arabic letters, ahead of Plex Arabic.
const space = localFont({ src: "./fonts/SpaceGrotesk.woff2", variable: "--font-space", weight: "300 700", adjustFontFallback: false });
const jetbrains = localFont({ src: "./fonts/JetBrainsMono.woff2", variable: "--font-jetbrains", weight: "100 800", adjustFontFallback: false });
const plex = localFont({
  src: [
    { path: "./fonts/PlexArabic-Medium.woff2", weight: "400" },
    { path: "./fonts/PlexArabic-Bold.woff2", weight: "700" },
  ],
  variable: "--font-plex",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: { default: "Falah OS", template: "%s · Falah OS" },
  description: "Your business, simplified. Orders, customers, bookings and your website in one place.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#211611",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesBootScript }} />
      </head>
      <body className={`${space.variable} ${jetbrains.variable} ${plex.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
