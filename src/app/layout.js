import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], weight: ['400', '600', '700'] });

export const metadata = {
  title: "Time Management for Students",
  description: "Learn how to manage your time effectively using Knowledge Management processes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased pt-28 pb-12`}>
        <Navbar />
        <main className="container mx-auto px-4 max-w-6xl">
          {children}
        </main>
      </body>
    </html>
  );
}
