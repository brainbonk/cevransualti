import React from 'react';
import Image from 'next/image';

export function BrandLogo() {
  return (
    <div className="flex items-center gap-2 group cursor-pointer py-1">
      {/* Orijinal Görsel Dosyası */}
      <div className="w-15 h-15 flex-shrink-0 relative flex items-center justify-center overflow-hidden shadow-lg">
        <Image 
          src="/web-logo.png"
          alt="Tarık Çevran Su Altı Logo" 
          fill 
          sizes="(max-width: 768px) 100vw, 200px"
          className="scale-100 group-hover:scale-102 transition-transform duration-100"
        />
      </div>

      {/* Marka Metinleri */}
      <div className="flex flex-col">
        <span className="font-extrabold text-[28px] tracking-wider text-white group-hover:text-blue-400 transition-colors leading-none uppercase">
          ÇEVRAN
        </span>
        <span className="text-[11px] tracking-[0.2em] text-blue-400 font-bold uppercase mt-1.5 leading-none ml-4" style={{ marginTop: '0px' }}>
          SU ALTI HİZMETİ
        </span>
      </div>
    </div>
  );
}