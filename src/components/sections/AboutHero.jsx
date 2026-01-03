import React, { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { FaArrowDown, FaAward } from "react-icons/fa"

// Ganti dengan foto workshop/tim yang resolusinya tinggi
import officeImg from "../../assets/test.webp"

export default function AboutHero() {
  const ref = useRef(null)
  
  // Setup Parallax Effect
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  // Gambar bergerak lebih lambat (Parallax)
  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  // Teks bergerak sedikit lebih cepat pudar
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, 100])

  return (
    <section 
      ref={ref} 
      className="relative h-screen md:h-screen w-full flex items-center justify-center overflow-hidden bg-black"
    >
      
      {/* 1. BACKGROUND IMAGE PARALLAX */}
      <motion.div 
        style={{ y: yBackground }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/40 z-10" /> {/* Overlay Gelap */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#051e36] via-transparent to-transparent z-10" /> {/* Gradient Bawah */}
        
        <img 
          src={officeImg} 
          alt="Ervita Workshop" 
          className="w-full h-full object-cover scale-110" // Scale sedikit supaya saat parallax tidak bolong
        />
      </motion.div>

      {/* 2. TEXT CONTENT */}
      <motion.div 
        style={{ opacity: textOpacity, y: textY }}
        className="relative z-20 text-center px-6 max-w-5xl mx-auto"
      >
        
        {/* Badge "Est. 2008" */}
        <div className="overflow-hidden mb-6 flex justify-center">
            <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white/90 text-sm tracking-widest uppercase"
            >
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Sejak 2008
            </motion.div>
        </div>

        {/* Headline Jumbo dengan Masking Animation */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight">
          <div className="overflow-hidden">
            <motion.span 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
              className="block"
            >
              Membangun
            </motion.span>
          </div>
          <div className="overflow-hidden">
            <motion.span 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-300 to-gray-500"
            >
              Kepercayaan.
            </motion.span>
          </div>
        </h1>

        <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-8 text-lg md:text-2xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed"
        >
            Dedikasi pada detail, presisi dalam pengerjaan, dan integritas dalam pelayanan aluminium modern.
        </motion.p>

      </motion.div>

      {/* 3. FLOATING GLASS CARD (Statistik) */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="hidden lg:flex absolute bottom-20 right-20 z-30 flex-col gap-1 p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
      >
        <div className="flex items-center gap-3 text-white mb-1">
            <FaAward className="text-yellow-400 text-3xl" />
            <span className="text-3xl font-bold">15+</span>
        </div>
        <span className="text-gray-400 text-sm uppercase tracking-wider">Tahun Pengalaman</span>
        <span className="text-gray-500 text-xs">Melayani Jabodetabek</span>
      </motion.div>

      
    </section>
  )
}