"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, MapPin, Users, BookOpen, ChevronDown } from "lucide-react";

// --- 子組件：成員介紹卡片 ---
interface MemberProps {
  name: string;
  role: string;
  description: string;
}

function MemberCard({ name, role, description }: MemberProps) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 transition-all"
    >
      <div className="w-14 h-14 bg-blue-50 rounded-2xl mb-6 flex items-center justify-center">
        <span className="text-2xl text-blue-600 font-bold">{name[0]}</span>
      </div>
      <h3 className="text-2xl font-bold text-slate-800 mb-1">{name}</h3>
      <p className="text-sm text-orange-500 font-semibold mb-4 tracking-wider uppercase">{role}</p>
      <p className="text-slate-600 leading-relaxed text-sm">
        {description}
      </p>
    </motion.div>
  );
}

// --- 主頁面元件 ---
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-orange-100 selection:text-orange-600">
      
      {/* 1. Hero Section (英雄視覺區) */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-slate-900">
        {/* 背景圖片：請確保 public/hero.jpg 存在 */}
        <Image 
          src="/hero.jpg" 
          alt="Ladakh Landscape"
          fill
          className="object-cover z-0 opacity-80"
        />
        
        {/* 漸層遮罩：讓底部銜接更自然 */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-slate-50 z-10" /> 
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-20 text-center px-6"
        >
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <Heart className="text-orange-500 fill-orange-500" size={20} />
            <span className="text-white font-bold tracking-[0.3em] text-sm uppercase">NYCU International Volunteer</span>
          </motion.div>
          
          <h1 className="text-7xl md:text-9xl font-black text-white mb-8 tracking-tighter drop-shadow-2xl">
            JULLAY
          </h1>
          
          <p className="text-lg md:text-2xl text-white/90 font-light tracking-[0.2em] max-w-2xl mx-auto leading-relaxed">
            在世界屋脊拉達克，用行動傳遞最溫暖的問候。
          </p>

          <div className="mt-12 flex flex-wrap gap-4 justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full font-bold shadow-2xl shadow-orange-500/30 transition-all"
            >
              探索服務計畫
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass border border-white/30 text-white px-10 py-4 rounded-full font-bold backdrop-blur-md hover:bg-white/10 transition-all"
            >
              歷屆心得手札
            </motion.button>
          </div>
        </motion.div>

        {/* 捲動提示 */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-slate-400"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* 2. Stats Section (數據統計區) */}
      <section className="relative z-30 -mt-16 max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "服務年數", value: "15+", icon: <BookOpen size={20}/> },
            { label: "出團人數", value: "300+", icon: <Users size={20}/> },
            { label: "合作小學", value: "12", icon: <MapPin size={20}/> },
            { label: "海拔高度", value: "3500m", icon: <Heart size={20}/> },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-xl shadow-slate-200/60 flex flex-col items-center border border-slate-50">
              <div className="text-orange-500 mb-2">{stat.icon}</div>
              <div className="text-2xl font-black text-blue-900">{stat.value}</div>
              <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Team Section (核心成員區) */}
      <section className="max-w-7xl mx-auto py-32 px-6">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">核心夥伴</h2>
          <div className="h-1.5 w-20 bg-orange-500 rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <MemberCard 
            name="林承翰" 
            role="團長 / 資訊組" 
            description="負責整體專案規劃與網站開發。相信技術不應有國界，致力於縮短拉達克與世界的數位落差。" 
          />
          <MemberCard 
            name="張雅筑" 
            role="教案組長" 
            description="專注於衛生教育與科學教案設計。透過趣味實驗點燃孩子對知識的好奇心，為當地教育注入新能量。" 
          />
          <MemberCard 
            name="陳威廷" 
            role="公關組長" 
            description="負責媒體接洽與資源爭取。將 Jullay 的故事說得動聽，連結校方與社會大眾的愛心與支持。" 
          />
        </div>
      </section>

      {/* 4. Footer (頁尾) */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="text-orange-500 fill-orange-500" size={18} />
            <span className="font-black text-blue-900 tracking-tighter">JULLAY</span>
          </div>
          <p className="text-slate-400 text-sm italic">
            © 2026 NYCU International Volunteer Ladakh Team. All Rights Reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}