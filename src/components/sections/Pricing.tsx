import { Check, Wifi } from "lucide-react";

const PACKAGES = [
  {
    name: "Paket Basic",
    speed: "20 Mbps",
    price: "199.000",
    features: ["Cocok untuk 1-3 HP", "Browsing & Chatting", "Free Instalasi", "Support Standar"],
    isPopular: false,
  },
  {
    name: "Paket Family",
    speed: "50 Mbps",
    price: "349.000",
    features: ["Cocok untuk 5-7 Device", "Streaming HD Lancar", "Prioritas Jaringan", "Support Prioritas"],
    isPopular: true, // Paket ini akan di-highlight
  },
  {
    name: "Paket Gamer",
    speed: "100 Mbps",
    price: "599.000",
    features: ["Low Latency Gaming", "Upload Cepat", "Public IP Dynamic", "VIP Support 24/7"],
    isPopular: false,
  },
];

export default function Pricing() {
  return (
    <section id="paket" className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0B1F3B] mb-4">Pilih Paket Sesuai Kebutuhan</h2>
          <p className="text-gray-600">Harga transparan, bayar bulanan flat tanpa kenaikan tiba-tiba.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {PACKAGES.map((pkg, idx) => (
            <div 
              key={idx} 
              className={`relative rounded-3xl p-8 transition-all duration-300 ${
                pkg.isPopular 
                  ? "bg-[#0B1F3B] text-white shadow-2xl scale-105 border-2 border-blue-500 z-10" 
                  : "bg-white text-gray-900 shadow-lg border border-gray-100 hover:border-blue-200"
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  PALING LARIS
                </div>
              )}

              <div className="mb-6">
                <h3 className={`font-bold text-lg mb-2 ${pkg.isPopular ? "text-blue-300" : "text-gray-500"}`}>
                  {pkg.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold tracking-tight">{pkg.speed}</span>
                </div>
                <p className={`text-sm mt-2 ${pkg.isPopular ? "text-gray-400" : "text-gray-500"}`}>
                  Unlimited tanpa FUP
                </p>
              </div>

              <div className="flex items-end gap-1 mb-8 pb-8 border-b border-gray-200/20">
                <span className="text-sm font-medium opacity-80">Rp</span>
                <span className="text-4xl font-bold">{pkg.price}</span>
                <span className="text-sm font-medium opacity-80">/bulan</span>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <div className={`p-1 rounded-full ${pkg.isPopular ? "bg-blue-500/20" : "bg-blue-100"}`}>
                      <Check size={14} className={pkg.isPopular ? "text-blue-400" : "text-blue-600"} />
                    </div>
                    <span className={pkg.isPopular ? "text-gray-300" : "text-gray-600"}>{feat}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold transition-all ${
                pkg.isPopular 
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-900/50" 
                  : "bg-gray-100 hover:bg-[#0B1F3B] text-[#0B1F3B] hover:text-white"
              }`}>
                Pilih Paket Ini
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}