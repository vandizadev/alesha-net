import { ShieldCheck, Zap, Headphones, Rocket } from "lucide-react";

const FEATURES = [
  {
    icon: <Zap className="w-10 h-10 text-blue-600" />,
    title: "100% Fiber Optic",
    desc: "Koneksi murni serat optik dari sentral hingga ke modem rumah Anda. Minim gangguan cuaca.",
  },
  {
    icon: <Rocket className="w-10 h-10 text-blue-600" />,
    title: "Speed Boost",
    desc: "Kecepatan stabil dengan latensi rendah, cocok untuk gaming kompetitif dan streaming 4K.",
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-blue-600" />,
    title: "Aman & Privat",
    desc: "Dilengkapi fitur keamanan jaringan untuk melindungi data privasi keluarga Anda.",
  },
  {
    icon: <Headphones className="w-10 h-10 text-blue-600" />,
    title: "Support 24/7",
    desc: "Tim teknis kami siap membantu kapan saja via WhatsApp jika terjadi gangguan.",
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-[#0B1F3B] mb-4">Kenapa Memilih ALESHA NET?</h2>
          <p className="text-gray-600">
            Kami tidak hanya menjual internet, kami memberikan pengalaman digital terbaik untuk Anda.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((item, idx) => (
            <div key={idx} className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all border border-gray-100 group">
              <div className="mb-6 bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {/* Clone element agar bisa ganti warna icon saat hover */}
                <div className="group-hover:text-white transition-colors">
                  {item.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#0B1F3B] mb-3">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}