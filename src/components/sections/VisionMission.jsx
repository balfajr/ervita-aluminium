import React from "react"
import { motion } from "framer-motion"
import { FaEye, FaBullseye, FaHandshake, FaArrowRight } from "react-icons/fa"

export default function VisionMission() {
  return (
    <section className="relative py-32 bg-[#020b16] text-white overflow-hidden">
      
      {/* 1. BACKGROUND TEXTURE (Noise & Glow) */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <filter id="noiseFilter">
                  <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
              </filter>
              <rect width="100%" height="100%" filter="url(#noiseFilter)" />
          </svg>
      </div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER SECTION */}
        <div className="mb-20 md:flex justify-between items-end border-b border-white/10 pb-8">
            <div>
                <h2 className="text-4xl md:text-5xl font-light leading-tight">
                    Fondasi dari setiap <br/> 
                    <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                        Karya Presisi Kami.
                    </span>
                </h2>
            </div>
            <p className="text-gray-400 text-sm max-w-xs mt-6 md:mt-0 text-right hidden md:block">
                Prinsip yang memandu kami sejak 2008 untuk memberikan standar aluminium terbaik di Depok.
            </p>
        </div>

        {/* 2. BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* ITEM 1: VISI (Besar - 7 Kolom) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-7 group relative bg-white/5 backdrop-blur-sm border border-white/10 p-10 rounded-3xl overflow-hidden hover:bg-white/10 transition-colors duration-500"
          >
             {/* Background Icon (Watermark) */}
             <FaEye className="absolute -bottom-10 -right-10 text-[200px] text-white/5 transform group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-700 ease-out" />
             
             <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                        <FaEye size={20} />
                    </div>
                    <span className="text-4xl font-bold text-white/10 font-mono">01</span>
                </div>
                
                <h3 className="text-2xl font-bold mb-4 group-hover:text-emerald-400 transition-colors">Visi Kami</h3>
                <p className="text-gray-400 leading-relaxed text-lg max-w-md">
                    Menjadi pionir konstruksi aluminium di Depok yang tidak hanya membangun struktur, tapi membangun standar estetika dan integritas jangka panjang.
                </p>
             </div>
          </motion.div>

          {/* ITEM 2: MISI (Tinggi - 5 Kolom) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-5 group relative bg-white/5 backdrop-blur-sm border border-white/10 p-10 rounded-3xl overflow-hidden hover:bg-white/10 transition-colors duration-500"
          >
             {/* Gradient Accent */}
             <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/20 blur-xl group-hover:bg-emerald-500/40 transition-all duration-500"></div>

             <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                        <FaBullseye size={20} />
                    </div>
                    <span className="text-4xl font-bold text-white/10 font-mono">02</span>
                </div>

                <div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors">Misi Presisi</h3>
                    <ul className="space-y-4 text-gray-400">
                        <li className="flex items-start gap-3">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></span>
                            <span>Hasil kerja presisi milimeter.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></span>
                            <span>Transparansi harga tanpa biaya tersembunyi.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></span>
                            <span>Layanan purna jual (After Sales) terjamin.</span>
                        </li>
                    </ul>
                </div>
             </div>
          </motion.div>

          {/* ITEM 3: VALUE (Panjang Full Width - 12 Kolom) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-12 group relative bg-gradient-to-r from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 p-10 rounded-3xl overflow-hidden hover:border-emerald-500/30 transition-all duration-500"
          >
             <div className="flex flex-col md:flex-row items-center gap-10">
                
                {/* Bagian Kiri: Judul */}
                <div className="flex-shrink-0 text-center md:text-left">
                    <div className="w-16 h-16 mx-auto md:mx-0 rounded-full bg-white/5 flex items-center justify-center text-yellow-400 mb-4 group-hover:scale-110 transition-transform">
                        <FaHandshake size={28} />
                    </div>
                    <span className="text-4xl font-bold text-white/10 font-mono absolute top-6 right-6 md:hidden">03</span>
                    <h3 className="text-2xl font-bold text-white">Nilai Kami</h3>
                </div>

                {/* Bagian Kanan: Grid Values */}
                <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-3 gap-6">
                    <ValueItem title="Jujur" desc="Spesifikasi bahan sesuai janji, originalitas material terjamin." />
                    <ValueItem title="Rapi" desc="Finishing sealant bersih, siku presisi, tidak asal pasang." />
                    <ValueItem title="Tepat" desc="Timeline pengerjaan disiplin sesuai kesepakatan awal." />
                </div>

             </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

// Komponen Kecil untuk Value Item
function ValueItem({ title, desc }) {
    return (
        <div className="p-4 rounded-xl hover:bg-white/5 transition-colors border-l border-white/10">
            <h4 className="text-emerald-400 font-bold text-lg mb-2">{title}</h4>
            <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
        </div>
    )
}