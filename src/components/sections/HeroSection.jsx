import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FaWhatsapp, FaArrowRight, FaChevronDown } from "react-icons/fa"
import testing from "../../assets/test.webp"

// Jika nanti ada banyak gambar, cukup tambahkan ke array ini
const images = [testing]

// Animasi Text (Muncul dari bawah)
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
}

const staggerContainer = {
  visible: { transition: { staggerChildren: 0.2 } },
}

export default function HeroSection() {
  const [index, setIndex] = useState(0)

  // Interval slider (tetap sama)
  useEffect(() => {
    if (images.length > 1) {
      const interval = setInterval(() => {
        setIndex((prev) => (prev + 1) % images.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden bg-gray-900">
      
      {/* 1. BACKGROUND IMAGE WITH KEN BURNS EFFECT */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${images[index]})` }}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }} // Animasi transisi lebih halus
        />
      </AnimatePresence>

      {/* 2. GRADIENT OVERLAY (Agar teks terbaca tapi gambar tetap terang) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent z-10" />

      {/* 3. CONTENT */}
      <div className="relative z-20 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl text-white pt-16" // pt-16 agar tidak tertutup navbar
          >
            {/* Badge Kecil */}
            <motion.div variants={fadeInUp} className="mb-4">
              <span className="bg-white/10 backdrop-blur-md border border-white/20 text-green-400 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase">
                Terpercaya Sejak 2008
              </span>
            </motion.div>

            {/* Headline Besar */}
            <motion.h1 
              variants={fadeInUp} 
              className="text-5xl md:text-7xl font-bold leading-tight"
            >
              Solusi Aluminium <br />
              <span className="text-transparent bg-clip-text bg-brand-soft">
                Profesional & Rapih
              </span>
            </motion.h1>

            {/* Deskripsi */}
            <motion.p 
              variants={fadeInUp} 
              className="mt-6 text-lg md:text-xl text-gray-300 font-light leading-relaxed max-w-2xl"
            >
              Ahli dalam pembuatan kusen, jendela, pintu kaca, dan kitchen set aluminium. 
              Mewujudkan hunian modern di Depok dengan kualitas material terbaik dan presisi tinggi.
            </motion.p>

            {/* Tombol CTA */}
            <motion.div variants={fadeInUp} className="mt-10 flex flex-col sm:flex-row gap-4">
              {/* Primary Button */}
              <a
                href="https://wa.me/6287786617000"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#1DA851] transition-all transform hover:-translate-y-1 shadow-lg shadow-green-900/50"
              >
                <FaWhatsapp size={22} />
                Chat WhatsApp
              </a>

              {/* Secondary Button (Glass Effect) */}
              <a
                href="#projects"
                className="group flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium text-white border border-white/30 hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm"
              >
                Lihat Galeri
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* 4. SCROLL INDICATOR */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest uppercase">Scroll Down</span>
        <FaChevronDown />
      </motion.div>

    </section>
  )
}