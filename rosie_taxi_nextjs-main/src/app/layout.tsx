import { Poppins, Inter, Rubik, Open_Sans } from "next/font/google";
import SiteHeader from "./(client-components)/(Header)/SiteHeader";
import ClientCommons from "./ClientCommons";
import "./globals.css";
import "@/fonts/line-awesome-1.3.0/css/line-awesome.css";
import "@/styles/index.scss";
import "rc-slider/assets/index.css";
import Footer from "@/components/Footer";
import FooterNav from "@/components/FooterNav";
import FloatingCallButton from "@/components/FloatingCallButton";
import schemaData from "@/app/schema";
import React from "react";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});
const rubik = Rubik({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});
const open_sans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "700"],
});

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: any;
}) {
  return (
    <html lang="en" className={open_sans.className}>

      <body className="bg-white text-base dark:bg-neutral-700">
        <ClientCommons />
        <SiteHeader className="hidden lg:block" />
        {children}
        <FloatingCallButton phoneNumber="tel:+1234567890" />
        <FooterNav />
        <Footer />

      </body>
    </html>
  );
}