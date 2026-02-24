import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/nav";

export const metadata: Metadata = {
  title: "Mission Control | Riot Digital",
  description: "Command center for autonomous AI agent operations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#030712] antialiased">
        <div className="fixed inset-0 grid-pattern opacity-50 pointer-events-none" />
        <div className="relative z-10">
          <Nav />
          <main className="min-h-screen">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
