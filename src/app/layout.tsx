import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "The Vibration | Law of Vibration Tracker",
  description: "Track your frequency and elevate your consciousness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} antialiased min-h-screen bg-background text-white selection:bg-primary selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
