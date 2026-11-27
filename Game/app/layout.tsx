import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spielclub",
  description: "Dein Vereinsalltag, klar organisiert.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
