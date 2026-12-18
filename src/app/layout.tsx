import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
export const metadata: Metadata = { title: "SEFO Digital Academy | Build Skills for the Digital Workplace", description: "Practical digital skills training in virtual assistance, customer support and digital workplace tools." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}<Analytics /></body></html>; }
