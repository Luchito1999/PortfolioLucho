import type { Metadata } from "next";
import {  Urbanist } from "next/font/google";

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import "./globals.css";

import Navbar from "@/components/navbar";
import Header from "@/components/header";



const urbanist = Urbanist({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LuchoDev Landing Page",
  description: "Landing page made by LuchoDev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${urbanist.variable} antialiased`}>
          <Navbar/>
          <Header/>
        {children}
      </body>
    </html>
  );
}
