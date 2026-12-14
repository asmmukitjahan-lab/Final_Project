import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { CartProvider } from "./components/cart/cartcontext";
import { WishlistProvider } from "./components/wishlist/wishlistcontext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Exclusive | Online Store",
  description: "Browse products, shop by category, and manage your wishlist.",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <WishlistProvider>
            <Suspense fallback={null}>
              <Navbar />
            </Suspense>
            {children}
            <Footer/>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
