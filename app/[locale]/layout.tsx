import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { NextIntlClientProvider, useMessages } from "next-intl";
import "@/app/globals.css";
import MainLayout from "@/app/components/MainLayout"; // <-- IMPORT THE NEW COMPONENT

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cormorant",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Peshkovski & Karamelski",
  description: "Law Firm",
};

export default function RootLayout({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  const messages = useMessages();

  return (
    <html lang={locale} className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="bg-brand-background text-secondary">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <MainLayout>{children}</MainLayout>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
