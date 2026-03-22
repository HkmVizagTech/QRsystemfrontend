import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Prasadam Distribution System",
  description: "Scalable, intelligent Prasadam Distribution System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${inter.variable} font-sans min-h-screen bg-[#FFFDD0] text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
