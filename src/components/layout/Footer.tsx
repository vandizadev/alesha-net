import { Facebook, Instagram, Twitter, Mail, MapPin, Phone, Wifi, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0B1F3B] text-white border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          {/* KOLOM 1: Brand & Deskripsi */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg text-white">
                <Wifi size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                ALESHA <span className="text-blue-500">NET</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Penyedia layanan internet fiber optic tercepat dan terstabil untuk kebutuhan rumah tangga hingga korporasi. Koneksi tanpa batas, harga pas.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-blue-600 transition-colors"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-pink-600 transition-colors"><Instagram size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-blue-400 transition-colors"><Twitter size={18} /></a>
            </div>
          </div>

          {/* KOLOM 2: Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Navigasi</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-blue-400 transition-colors">Beranda</Link></li>
              <li><Link href="#paket" className="hover:text-blue-400 transition-colors">Paket Internet</Link></li>
              <li><Link href="#coverage" className="hover:text-blue-400 transition-colors">Cek Area</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Promo Terbaru</Link></li>
            </ul>
          </div>

          {/* KOLOM 3: Layanan */}
          <div>
            <h4 className="font-bold text-lg mb-6">Produk</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Dedicated Internet</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Broadband Home</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Sewa Server</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition-colors">IP Static</Link></li>
            </ul>
          </div>

          {/* KOLOM 4: Kontak */}
          <div>
            <h4 className="font-bold text-lg mb-6">Hubungi Kami</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-500 shrink-0 mt-0.5" />
                <span>Jl. Telekomunikasi No. 12, Bekasi Selatan, Jawa Barat 17148</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-blue-500 shrink-0" />
                <span>(021) 8888-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-500 shrink-0" />
                <span>support@aleshanet.id</span>
              </li>
            </ul>
          </div>
        </div>

        {/* GARIS PEMBATAS & COPYRIGHT */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; 2026 ALESHA NET. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}