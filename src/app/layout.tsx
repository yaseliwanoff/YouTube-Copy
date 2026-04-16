import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs"
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "YouTube Copy",
  description: "Create youtube copy website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${inter.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">{children}
          
        </body>
      </html>
    </ClerkProvider>
  );
}
