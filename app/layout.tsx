import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Quest Manager", description: "Dashboard personnel de suivi des quêtes Discord" };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="fr"><body>{children}</body></html>;
}
