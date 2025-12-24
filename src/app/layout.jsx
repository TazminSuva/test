import CartProvider from "@/context/CartProvider";
import {Geist, Geist_Mono, Poppins} from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const poppins = Poppins({
weight:["400", "500", "700"],
  subsets: ["latin"],

});

export const metadata = {
  title: {
default: "Food Zap",
template: "%s | Food Zap"
  },
  description: "Best FastFood",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        {/* Navbar */}
        <header className="px-4 py-2 flex items-center justify-between bg-stone-800">
          {/* Logo */}
          <Link href={"/"}>
 <Image width={120} height={30} src="/favicon.ico" alt="Logo" className="w-[100px]" />

          </Link>
          {/* Centered Buttons */}
          <nav className="flex gap-4">
            <Link prefetch ={false} className="btn" href="/foods">Food</Link>
            <Link className="btn" href="/reviews">Reviews</Link>
        <Link className="btn" href="/feedback">Feedback</Link>

          </nav>
        </header>

        {/* Main Content */}
        <main className="px-5 py-8">
          <CartProvider>
            {children}
          </CartProvider>
        </main>
      </body>
    </html>
  );
}
