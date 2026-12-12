import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import type { ReactNode } from "react";
import TopBar from "@/components/TopBar";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "700", "800", "900"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://webhosting.coop"),
  authors: [{ name: "The People" }],
  icons: { icon: "/images/favicon.ico" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={raleway.variable}>
      <body className="bg-white font-sans text-body antialiased">
        <TopBar />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
