import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SkipLink } from "@/components/layout/SkipLink";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OpenGP | Peer to Peer Volunteer Computing for Distributed LLM Inference",
  description:
    "Final year research project by Team OpenGP: fault tolerant, memory bounded distributed LLM batch inference across heterogeneous volunteer consumer GPUs.",
  openGraph: {
    type: "website",
    title: "OpenGP | Distributed LLM Inference on Volunteer GPUs",
    description:
      "Peer to peer volunteer computing system with Reed Solomon crash recovery, Kademlia DHT coordination, and query aware Key Value cache streaming.",
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenGP | Distributed LLM Inference on Volunteer GPUs",
    description:
      "Fault tolerant, memory bounded distributed LLM batch inference across heterogeneous volunteer consumer GPUs.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SkipLink />
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
