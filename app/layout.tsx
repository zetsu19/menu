import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "MenuQR",
  description: "QR menu system for cafes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
<ClerkProvider
  signInFallbackRedirectUrl="/afterLogIn"
  signUpFallbackRedirectUrl="/afterLogIn"
>
      <html lang="en">
        <body className="min-h-screen flex flex-col bg-[#FFF8F0] text-[#2D1B12]">
          <Header />
          <main className="flex-1">{children}</main>
        </body>
      </html>
    </ClerkProvider>
  );
}