import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/cart/CartProvider";
import CartDrawer from "@/components/cart/CartDrawer";
import { HeroIntroProvider } from "@/components/HeroIntroContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Calero Studio",
  description: "Modern lighting for contemporary homes",
  verification: {
    google: "UUIlGkSeMEKR8f-6zMMig7EIdwl3ytoLA3g5v7wd9uI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${inter.variable} ${geist.variable}`}
      >
        <CartProvider>
          <div className="relative min-h-screen w-full">
            <HeroIntroProvider>
              <Navbar />

              <main className="min-h-screen w-full">{children}</main>
            </HeroIntroProvider>

            <Footer />
          </div>

          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
