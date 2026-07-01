"use client";

import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/landing/Footer";
import { useLanguage } from "@/lib/i18n/i18n.context";

export default function RootLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const { locale, dir } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  return (
    <html lang={locale} dir={dir}>
      <body>
        <Header />
        <main id="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
