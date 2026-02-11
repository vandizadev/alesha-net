import { ArrowRight, Wifi, ShieldCheck, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#0B1F3B]">
      {/* Efek Background (Glow Biru) */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* KIRI: Teks & Tombol */}
          <div className="text-left space-y-6">
            {/* Badge Kecil */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/50 border border-blue-500/30 text-blue-300 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Jaringan Fiber Optic Terluas
            </div>

            {/* Headline Besar */}
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-white">
              Internet Cepat, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
                Tanpa Hambatan.
              </span>
            </h1>

            <p className="text-lg text-gray-300 max-w-lg leading-relaxed">
              Nikmati streaming 4K, gaming tanpa lag, dan produktivitas WFH dengan koneksi stabil dari ALESHA NET. Harga jujur, tanpa biaya tersembunyi.
            </p>

            {/* Tombol CTA */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20 group">
                Cek Paket Internet
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-bold transition-all backdrop-blur-sm">
                Hubungi WhatsApp
              </button>
            </div>

            {/* Keunggulan Singkat */}
            <div className="pt-8 flex items-center gap-6 border-t border-white/10 mt-8">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Wifi size={18} className="text-blue-500" />
                <span>Unlimited Kuota</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <ShieldCheck size={18} className="text-blue-500" />
                <span>Stabil & Aman</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Zap size={18} className="text-blue-500" />
                <span>Instalasi Cepat</span>
              </div>
            </div>
          </div>

          {/* KANAN: Visual Ilustrasi (CSS Only) */}
          <div className="hidden lg:flex justify-center relative">
            {/* Lingkaran Dekorasi */}
            <div className="relative w-[400px] h-[400px]">
              <div className="absolute inset-0 border-[3px] border-dashed border-blue-500/20 rounded-full animate-[spin_30s_linear_infinite]" />
              <div className="absolute inset-4 border border-white/10 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
              
              {/* Card Kecepatan */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center bg-[#0B1F3B] p-8 rounded-full border border-blue-500/30 shadow-[0_0_50px_rgba(37,99,235,0.3)]">
                <span className="block text-6xl font-black text-white">100</span>
                <span className="block text-sm font-bold text-blue-500 tracking-[0.3em] mt-2">MBPS</span>
              </div>

              {/* Floating Badge 1 */}
              <div className="absolute -top-4 right-10 bg-[#162E4E] p-4 rounded-xl border border-white/10 shadow-xl animate-bounce">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-white text-sm font-bold">Koneksi Aktif</span>
                </div>
              </div>

              {/* Floating Badge 2 */}
              <div className="absolute bottom-10 -left-4 bg-[#162E4E] p-4 rounded-xl border border-white/10 shadow-xl">
                <div className="text-gray-400 text-xs mb-1">Ping Latency</div>
                <div className="text-green-400 text-xl font-bold">3 ms</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}