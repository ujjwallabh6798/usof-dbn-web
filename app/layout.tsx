import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/i18n.context";
import { FontSizeProvider } from "@/lib/accessibility/FontSizeContext";
import RootLayoutClient from "./RootLayoutClient";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Department of Telecommunications",
  description: "Ministry of Communications, Government of India",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider>
      <FontSizeProvider>
        <RootLayoutClient>{children}</RootLayoutClient>
      </FontSizeProvider>
    </LanguageProvider>
  );
}
