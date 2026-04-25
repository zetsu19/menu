"use client";

import Link from "next/link";
import { QrCode } from "lucide-react";
import {
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";

export default function Header() {
  const { isSignedIn } = useUser();

  return (
    <header className="sticky top-0 z-50 border-b border-[#787878]/10 bg-[#FFFAEA]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 text-2xl font-black tracking-tight text-[#00203E]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00203E] text-[#FFBFA0]">
            <QrCode size={22} />
          </div>
          Menu<span className="text-[#787878]">QR</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8 font-bold text-sm tracking-tight text-[#787878]">
          <a href="#features" className="hover:text-[#00203E] transition-colors">
            Боломжууд
          </a>
          <a href="#how" className="hover:text-[#00203E] transition-colors">
            Яаж ажиллах вэ?
          </a>
        </nav>

        {/* Auth */}
        <div className="flex items-center gap-3">
          {!isSignedIn ? (
            <>
              <SignInButton mode="modal">
                <button className="rounded-xl border-2 border-[#00203E] px-6 py-2.5 text-sm font-bold text-[#00203E] hover:bg-[#EAE7CB] transition-all">
                  Нэвтрэх
                </button>
              </SignInButton>

              <SignUpButton mode="modal">
                <button className="rounded-xl bg-[#00203E] px-6 py-2.5 text-sm font-bold text-[#FFFAEA] hover:bg-[#787878] transition-all">
                  Бүртгүүлэх
                </button>
              </SignUpButton>
            </>
          ) : (
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                },
              }}
            />
          )}
        </div>
      </div>
    </header>
  );
}