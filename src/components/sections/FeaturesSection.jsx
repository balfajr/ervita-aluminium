import React from "react"
import { motion } from "framer-motion"
import { FaRulerCombined, FaClock, FaShieldAlt, FaHandshake } from "react-icons/fa"

const features = [
  {
    icon: <FaRulerCombined className="text-4xl text-blue-600" />,
    title: "Pengerjaan Presisi",
    desc: "Kami mengutamakan kerapihan dan akurasi ukuran dalam setiap pemotongan aluminium dan pemasangan kaca.",
  },
  {
    icon: <FaShieldAlt className="text-4xl text-green-500" />,
    title: "Material Berkualitas",
    desc: "Menggunakan bahan aluminium pilihan (Alexindo, YKK, dll) yang awet, anti-rayap, dan tahan cuaca ekstrem.",
  },
  {
    icon: <FaClock className="text-4xl text-orange-500" />,
    title: "Tepat Waktu",
    desc: "Komitmen kami adalah menyelesaikan proyek sesuai timeline yang disepakati tanpa mengurangi kualitas.",
  },
  {
    icon: <FaHandshake className="text-4xl text-purple-500" />,
    title: "Harga Transparan",
    desc: "Konsultasi gratis, rincian biaya jelas di awal tanpa biaya tersembunyi. Solusi terbaik sesuai budget Anda.",
  },
]

// Animasi Card (Muncul satu per satu)
const containerVars = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
}

const itemVars = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* HEADER SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-900 font-bold tracking-wider uppercase text-sm bg-blue-50 px-4 py-2 rounded-full"
          >
            Mengapa Memilih Kami?
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-4xl font-bold mt-6 text-gray-900"
          >
            Kualitas & Kerapihan Adalah <br/> Prioritas Utama Kami
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-gray-500 mt-4 text-lg"
          >
            Lebih dari sekadar pasang aluminium. Kami memberikan solusi estetika dan fungsional untuk hunian Anda dengan pengalaman sejak 2008.
          </motion.p>
        </div>

        {/* CARDS GRID */}
        <motion.div 
          variants={containerVars}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVars}
              className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Icon Circle */}
              <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-gray-100 transition-colors">
                {feature.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-900 transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-gray-500 leading-relaxed text-sm">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* STATS BAR (Opsional - Memberi kesan kredibel) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 bg-[#0A2A4A] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row justify-around items-center gap-8 text-white text-center shadow-2xl"
        >
          <div>
            <h4 className="text-4xl md:text-5xl font-bold text-green-400">15+</h4>
            <p className="text-gray-300 mt-2">Tahun Pengalaman</p>
          </div>
          <div className="w-full h-px md:w-px md:h-16 bg-white/20"></div>
          <div>
            <h4 className="text-4xl md:text-5xl font-bold text-green-400">500+</h4>
            <p className="text-gray-300 mt-2">Proyek Selesai</p>
          </div>
          <div className="w-full h-px md:w-px md:h-16 bg-white/20"></div>
          <div>
            <h4 className="text-4xl md:text-5xl font-bold text-green-400">100%</h4>
            <p className="text-gray-300 mt-2">Kepuasan Pelanggan</p>
          </div>
        </motion.div>

      </div>
    </section>
  )
}