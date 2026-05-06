import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Chunav Mitra AI — Indian Election Guide | चुनाव मित्र",
  description:
    "Your trusted AI-powered guide to understanding Indian elections. Learn about voter registration, EVMs, polling procedures, and more. Har Vote Maayne Rakhta Hai!",
  keywords: "Indian elections, voter guide, EVM, VVPAT, election process, Chunav Mitra, voter registration, NOTA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#000080" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
