import type { Metadata } from "next";
import { Figtree, Jost } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CustomCursor from "../components/CustomCursor";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://xdeveloper.space'),
  title: {
    default: "Imran Ahmad | Full Stack Developer & Odoo ERP Expert",
    template: "%s | Imran Ahmad (xdeveloper)"
  },
  description: "Portfolio of Imran Ahmad (xdeveloper) - a Senior UI/UX Designer, Full-Stack Developer, Odoo ERP Developer, and CS Lecturer. Discover premium web applications and cutting-edge software development.",
  keywords: [
    "imran ahmad", 
    "imranahmad", 
    "full stack developer", 
    "odoo erp developer", 
    "cs lecturer", 
    "imran ahmad developer", 
    "imr developer",
    "xdeveloper", 
    "xdeveloper.space", 
    "senior UI/UX designer", 
    "nextjs portfolio",
    "imran ahmad xdeveloper",
    "imran ahmad odoo",
    "imran ahmad cs lecturer"
  ],
  openGraph: {
    title: "Imran Ahmad | Full Stack Developer & Odoo ERP Expert",
    description: "Portfolio of Imran Ahmad (xdeveloper) - a Senior UI/UX Designer, Full-Stack Developer, Odoo ERP Developer, and CS Lecturer.",
    url: 'https://xdeveloper.space',
    siteName: 'Imran Ahmad (xdeveloper)',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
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
      className={`${figtree.variable} ${jost.variable} h-full antialiased`}
    >
      <head>
      </head>
      <body className="min-h-full flex flex-col">
        <CustomCursor />
        <Toaster position="bottom-right" />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
