import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
export const metadata: Metadata = { title: "SEFO Digital Academy | Build Skills for the Digital Workplace", description: "Practical digital skills training in virtual assistance, customer support and digital workplace tools." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><head><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5598822646819794"
     crossOrigin="anonymous"></script></head><body>{children}<Analytics /></body></html>; }
