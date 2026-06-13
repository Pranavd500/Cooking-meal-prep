import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MealMind AI - Smart Meal Planning Assistant",
  description: "AI-powered daily meal planning with personalized recipes, grocery lists, and budget optimization. Generate breakfast, lunch, and dinner plans tailored to your preferences.",
  keywords: ["meal planning", "AI", "recipes", "grocery list", "budget", "nutrition"],
  authors: [{ name: "MealMind AI" }],
  openGraph: {
    title: "MealMind AI - Smart Meal Planning Assistant",
    description: "AI-powered meal planning in seconds",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
