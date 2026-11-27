import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Spatial Profile Studio", description: "Strumento didattico per il profilo delle competenze spaziali" };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="it"><body>{children}</body></html>; }
