import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KreaCreatives | Cinematic Digital Universe",
  description: "Ultra-premium futuristic creative agency.",
};

import SmoothScroll from "@/components/layout/SmoothScroll";
import CustomCursor from "@/components/layout/CustomCursor";
import AudioProvider from "@/components/layout/AudioProvider";
import Background from "@/components/canvas/Background";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased bg-black text-white">
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@100,200,300,400,500,700,800,900&f[]=satoshi@300,400,500,700,900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-black text-white overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-50">
        <AudioProvider>
          <Background />
          <SmoothScroll>
            <CustomCursor />
            {children}
          </SmoothScroll>
        </AudioProvider>
      </body>
    </html>
  );
}
