"use client";
import React from 'react';
import { Heart, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo 部分 */}
        <div className="flex items-center gap-2">
          <Heart className="text-orange-500 fill-orange-500" size={24} />
          <span className="font-black text-xl tracking-tighter text-blue-900">JULLAY</span>
        </div>

        {/* 選單部分 (電腦版) */}
        <div className="hidden md:flex gap-8 text-sm font-bold text-gray-600">
          <a href="#" className="hover:text-orange-500 transition-colors">關於我們</a>
          <a href="#" className="hover:text-orange-500 transition-colors">服務計畫</a>
          <a href="#" className="hover:text-orange-500 transition-colors">歷屆足跡</a>
          <a href="#" className="bg-blue-900 text-white px-4 py-2 rounded-full hover:bg-blue-800 transition-all">加入我們</a>
        </div>

        {/* 手機版漢堡選單 */}
        <div className="md:hidden">
          <Menu size={24} />
        </div>
      </div>
    </nav>
  );
}