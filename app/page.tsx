"use client";

import { motion } from "framer-motion";
import {
  QrCode,
  Smartphone,
  Zap,
  ShieldCheck,
  Globe,
  BarChart3,
  ChevronRight,
  Layout,
} from "lucide-react";
import { SignInButton } from "@clerk/nextjs";
export default function HomePage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  return (
    <main className="min-h-screen bg-[#FFFAEA] text-[#00203E] selection:bg-[#FFBFA0]/30">
      <div className="fixed inset-0 -z-10 opacity-[0.4] pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#787878_1px,transparent_1px),linear-gradient(to_bottom,#787878_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-2 lg:items-center">
        <motion.div {...fadeIn}>
          <span className="inline-block rounded-md bg-[#EAE7CB] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#00203E] mb-6">
            Digital Solution 2026
          </span>
          <h1 className="text-6xl font-black leading-[0.9] tracking-tighter md:text-8xl text-[#00203E]">
            Цэсээ <br />
            <span className="text-[#787878]">дижитал</span> болго.
          </h1>

          <p className="mt-8 text-xl leading-relaxed text-[#787878] max-w-md">
            Цаасан цэснээс татгалзаж, илүү ухаалаг, илүү хурдан туршлагыг
            зочдодоо санал болго.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
<SignInButton mode="modal">
  <button className="group flex items-center gap-3 rounded-xl bg-[#00203E] px-8 py-4 text-lg font-bold text-[#FFFAEA] transition-all hover:shadow-[0_20px_40px_-10px_rgba(0,32,62,0.3)]">
    Үнэгүй эхлэх
    <ChevronRight className="group-hover:translate-x-1 transition-transform" />
  </button>
</SignInButton>
            <button className="rounded-xl border-2 border-[#00203E] px-8 py-4 text-lg font-bold text-[#00203E] hover:bg-[#EAE7CB] transition-all">
              Демо үзэх
            </button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-[3rem] bg-[#EAE7CB]/50 blur-2xl -z-10" />
          <div className="mx-auto w-full max-w-[340px] rounded-[2.5rem] border-[10px] border-[#00203E] bg-[#FFFAEA] p-2 shadow-2xl">
            <div className="h-[600px] rounded-[1.8rem] bg-[#EAE7CB]/20 overflow-hidden border border-[#787878]/10">
              <div className="bg-[#00203E] p-6 text-[#FFFAEA]">
                <div className="h-1 w-12 bg-[#787878] rounded-full mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-bold">The Grand Lounge</h3>
              </div>

              <div className="p-4 space-y-4">
                <div className="h-32 rounded-xl bg-[#787878]/10 animate-pulse" />
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3 rounded-lg bg-[#FFFAEA] border border-[#787878]/5 shadow-sm"
                  >
                    <div className="space-y-1">
                      <div className="h-3 w-24 bg-[#00203E]/80 rounded" />
                      <div className="h-2 w-16 bg-[#787878]/40 rounded" />
                    </div>
                    <div className="h-4 w-12 bg-[#FFBFA0] rounded" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>
      <section id="features" className="bg-[#00203E] py-32 text-[#FFFAEA]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-20 grid lg:grid-cols-2 items-end gap-8">
            <h2 className="text-4xl font-black md:text-6xl tracking-tighter">
              Бизнесээ өөрчлөх <br />{" "}
              <span className="text-[#FFBFA0]">6 хүчирхэг</span> зэвсэг.
            </h2>
            <p className="text-[#787878] text-lg max-w-sm ml-auto">
              Бид зөвхөн QR код биш, таны бизнесийн өсөлтийг дэмжих датаг өгнө.
            </p>
          </div>

          <div className="grid gap-1 md:grid-cols-3 bg-[#787878]/20 border border-[#787878]/20 rounded-3xl overflow-hidden">
            {[
              {
                icon: <Zap />,
                title: "Real-time Update",
                desc: "Цэсээ хэдхэн секундэд шинэчил.",
              },
              {
                icon: <BarChart3 />,
                title: "Analytics",
                desc: "Хэрэглэгчийн зан төлөвийг хяна.",
              },
              {
                icon: <Globe />,
                title: "Multi-language",
                desc: "Олон хэлний сонголттой.",
              },
              {
                icon: <ShieldCheck />,
                title: "Safe & Secure",
                desc: "Найдвартай дата төв.",
              },
              {
                icon: <Smartphone />,
                title: "PWA Support",
                desc: "Апп шиг ажиллах цэс.",
              },
              {
                icon: <Layout />,
                title: "Custom Design",
                desc: "Өөрийн брендийн өнгө төрх.",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="group bg-[#00203E] p-10 hover:bg-[#002a4e] transition-all"
              >
                <div className="mb-6 text-[#FFBFA0] transition-transform group-hover:scale-110">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                <p className="text-[#787878]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#EAE7CB] py-32 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-5xl font-black text-[#00203E] tracking-tighter">
            Цаасаа хэмнэж, <br /> орлогоо нэм.
          </h2>
          <p className="mt-6 text-[#787878] text-lg">
            Ямар нэгэн нууц хураамж байхгүй. Туршилтын хугацаа 14 хоног.
          </p>
<SignInButton mode="modal">
  <button className="mt-10 rounded-full bg-[#00203E] px-12 py-5 text-xl font-bold text-[#FFFAEA] hover:scale-105 transition-transform shadow-xl">
    Одоо эхлэх
  </button>
</SignInButton>
        </div>
      </section>
      <footer className="bg-[#FFFAEA] py-12 border-t border-[#787878]/10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[#00203E] font-black text-xl italic">
            MenuQR.
          </div>
          <p className="text-[#787878] text-xs font-medium tracking-widest uppercase">
            © 2026 Digital Menu Solutions — Ulaanbaatar
          </p>
          <div className="flex gap-6 text-[#787878] text-sm font-bold">
            <a href="#" className="hover:text-[#00203E]">
              Нөхцөл
            </a>
            <a href="#" className="hover:text-[#00203E]">
              Нууцлал
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
