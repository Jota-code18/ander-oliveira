import type { Metadata } from "next";
import { mono, sans, serif } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ander & Oliveira — Vinhos de altitude do Cerrado",
  description:
    "Vinícola Ander & Oliveira, Goiás. Vinhos de altitude do Cerrado. Primeira safra em março de 2027.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${serif.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
