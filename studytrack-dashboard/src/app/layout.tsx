import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/custom_components/Navbar";

export const metadata: Metadata = {
  title: "StudyTrack BD Dashboard",
  description: "University and program management dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
        <Suspense fallback={null}>
          <Navbar></Navbar>
        </Suspense>
        <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}
