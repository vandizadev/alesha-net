"use client";

import { useState } from "react";
import { Search, MapPin, CheckCircle, XCircle, ArrowRight } from "lucide-react";

// Simulasi Database Area (Bisa ditambah nanti)
const COVERED_AREAS = [
  "Bekasi", "Jakarta Selatan", "Jakarta Timur", 
  "Depok", "Bogor", "Tangerang", "Cikarang", "Karawang"
];

export default function Coverage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"idle" | "found" | "not-found">("idle");

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    // Simulasi pencarian (Case insensitive)
    const isCovered = COVERED_AREAS.some(area => 
      area.toLowerCase().includes(query.toLowerCase())
    );

    // Simulasi loading sebentar biar terasa real
    setStatus("idle");
    setTimeout(() => {
      setStatus(isCovered ? "found" : "not-found");
    }, 800);
  };

  return (
    <section id="coverage" className="py-24 bg-[#0B1F3B] text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* KOLOM KIRI: Form Pencarian */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-sm font-medium mb-6">
              <MapPin size={16} />
              <span>Cek Ketersediaan Jaringan</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Apakah Rumah Anda <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-electric">Sudah Tercover?</span>
            </h2>
            
            <p className="text-gray-300 text-lg mb-10">
              Jaringan Fiber Optic ALESHA NET terus meluas setiap harinya. Masukkan nama kecamatan atau kota Anda untuk mengecek.
            </p>

            {/* Search Box */}
            <form onSubmit={handleCheck} className="relative max-w-lg">
              <div className="relative flex items-center">
                <Search className="absolute left-4 text-gray-400" size={24} />
                <input 
                  type="text" 
                  placeholder="Ketik Kecamatan / Kota Anda..." 
                  className="w-full pl-12 pr-4 py-5 rounded-2xl bg-white/10 border border-white/10 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button 
                  type="submit"
                  className="absolute right-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all"
                >
                  Cek
                </button>
              </div>
            </form>

            {/* HASIL PENCARIAN (Alert Box) */}
            {status === "found" && (
              <div className="mt-6 p-4 bg-green-500/20 border border-green-500/50 rounded-xl flex items-start gap-4 animate-in slide-in-from-bottom fade-in duration-300">
                <CheckCircle className="text-green-400 shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-green-100">Hore! Lokasi Terjangkau 🎉</h4>
                  <p className="text-sm text-green-200 mt-1">Area <strong>{query}</strong> sudah tercover jaringan Fiber Optic kami. Segera daftar sebelum slot penuh!</p>
                  <button className="mt-3 text-sm font-bold underline decoration-green-400 hover:text-green-400">Lanjut Pendaftaran &rarr;</button>
                </div>
              </div>
            )}

            {status === "not-found" && (
              <div className="mt-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl flex items-start gap-4 animate-in slide-in-from-bottom fade-in duration-300">
                <XCircle className="text-red-400 shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-red-100">Yah, Belum Tersedia 😔</h4>
                  <p className="text-sm text-red-200 mt-1">Maaf, area <strong>{query}</strong> belum terjangkau saat ini. Tapi kami sedang memperluas jaringan ke sana!</p>
                  <button className="mt-3 text-sm font-bold underline decoration-red-400 hover:text-red-400">Request Jaringan Baru &rarr;</button>
                </div>
              </div>
            )}
            
            {/* List Kota Populer */}
            <div className="mt-10">
              <p className="text-sm text-gray-400 mb-3">Area populer saat ini:</p>
              <div className="flex flex-wrap gap-2">
                {["Bekasi", "Cikarang", "Jakarta Selatan", "Bogor"].map((city) => (
                  <span key={city} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 hover:bg-white/10 transition-colors cursor-default">
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* KOLOM KANAN: Peta / Ilustrasi */}
          <div className="hidden lg:block relative">
            {/* Mockup Peta Sederhana dengan CSS */}
            <div className="w-full aspect-square bg-[#162E4E] rounded-[2rem] border border-white/5 relative p-8 shadow-2xl overflow-hidden group">
               {/* Grid Line Map Effect */}
               <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
               
               {/* Titik-titik lokasi (Animasi) */}
               <div className="absolute top-1/4 left-1/4">
                 <span className="relative flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-2 border-[#0B1F3B]"></span>
                 </span>
                 <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white text-[#0B1F3B] text-[10px] font-bold px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">Bekasi</div>
               </div>

               <div className="absolute bottom-1/3 right-1/4">
                 <span className="relative flex h-4 w-4">
                    <span className="animate-ping delay-75 absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-2 border-[#0B1F3B]"></span>
                 </span>
                 <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white text-[#0B1F3B] text-[10px] font-bold px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">Jakarta</div>
               </div>

               {/* Card Statistik */}
               <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300 text-sm">Cakupan Area</span>
                    <span className="text-green-400 font-bold text-sm">+15% Bulan ini</span>
                  </div>
                  <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-500 h-full w-[85%] rounded-full"></div>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}