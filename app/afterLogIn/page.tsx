"use client";

import React, { useState } from "react";
import { 
  LayoutDashboard, 
  UtensilsCrossed, 
  QrCode, 
  BarChart3, 
  Settings, 
  Plus, 
  Search, 
  MoreVertical,
  TrendingUp,
  Users,
  Eye,
  LogOut
} from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const stats = [
    { label: "Нийт үзэлт", value: "12,405", icon: <Eye size={20} />, trend: "+12%" },
    { label: "Идэвхтэй зочид", value: "42", icon: <Users size={20} />, trend: "+5%" },
    { label: "Дундаж хугацаа", value: "4.2м", icon: <TrendingUp size={20} />, trend: "-2%" },
  ];

  const menuItems = [
    { id: 1, name: "Latte", category: "Кофе", price: "6,500₮", status: "Бэлэн" },
    { id: 2, name: "Cheesecake", category: "Амттан", price: "8,000₮", status: "Дууссан" },
    { id: 3, name: "Americano", category: "Кофе", price: "5,000₮", status: "Бэлэн" },
  ];

  return (
    <div className="flex min-h-screen bg-[#FFFAEA] text-[#00203E]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#787878]/10 bg-white hidden md:flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-3 text-xl font-black italic">
            <div className="h-8 w-8 bg-[#00203E] rounded flex items-center justify-center text-[#FFBFA0]">
              <QrCode size={18} />
            </div>
            MenuQR
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {[
            { id: "dashboard", icon: <LayoutDashboard size={20} />, label: "Хяналтын самбар" },
            { id: "menu", icon: <UtensilsCrossed size={20} />, label: "Цэс удирдах" },
            { id: "qr", icon: <QrCode size={20} />, label: "QR Код" },
            { id: "stats", icon: <BarChart3 size={20} />, label: "Статистик" },
            { id: "settings", icon: <Settings size={20} />, label: "Тохиргоо" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                activeTab === item.id 
                ? "bg-[#00203E] text-[#FFFAEA]" 
                : "text-[#787878] hover:bg-[#EAE7CB]/50 hover:text-[#00203E]"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#787878]/10">
          <button className="flex items-center gap-3 w-full px-4 py-3 text-[#787878] font-bold hover:text-red-500 transition-colors">
            <LogOut size={20} /> Гарах
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black tracking-tight">Сайн байна уу, Central Coffee 👋</h1>
            <p className="text-[#787878] font-medium">Өнөөдрийн байдлаар таны цэс идэвхтэй байна.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#787878]" size={18} />
              <input 
                type="text" 
                placeholder="Хайх..." 
                className="pl-10 pr-4 py-2 bg-white border border-[#787878]/20 rounded-xl focus:outline-none focus:border-[#00203E] w-64"
              />
            </div>
            <div className="h-10 w-10 rounded-full bg-[#EAE7CB] border-2 border-[#00203E]/10 overflow-hidden">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {stats.map((stat, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="bg-white p-6 rounded-2xl shadow-sm border border-[#787878]/5"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-[#EAE7CB]/30 rounded-lg text-[#00203E]">
                  {stat.icon}
                </div>
                <span className={`text-xs font-black px-2 py-1 rounded ${stat.trend.startsWith('+') ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                  {stat.trend}
                </span>
              </div>
              <p className="text-[#787878] text-sm font-bold uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-3xl font-black mt-1">{stat.value}</h3>
            </motion.div>
          ))}
        </div>

        {/* Menu Section Area */}
        <div className="bg-white rounded-3xl border border-[#787878]/10 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#787878]/10 flex justify-between items-center">
            <h2 className="text-xl font-black">Үндсэн цэс</h2>
            <button className="flex items-center gap-2 bg-[#00203E] text-[#FFFAEA] px-4 py-2 rounded-xl font-bold hover:bg-[#787878] transition-all">
              <Plus size={18} /> Бүтээгдэхүүн нэмэх
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#EAE7CB]/20 text-[#787878] text-xs font-black uppercase tracking-widest">
                  <th className="px-6 py-4">Нэр</th>
                  <th className="px-6 py-4">Ангилал</th>
                  <th className="px-6 py-4">Үнэ</th>
                  <th className="px-6 py-4">Төлөв</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#787878]/5">
                {menuItems.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FFFAEA] transition-colors group">
                    <td className="px-6 py-4 font-bold">{item.name}</td>
                    <td className="px-6 py-4 text-[#787878]">{item.category}</td>
                    <td className="px-6 py-4 font-black">{item.price}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                        item.status === "Бэлэн" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-[#787878] hover:text-[#00203E]">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}