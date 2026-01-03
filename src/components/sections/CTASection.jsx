import React from "react"
import { motion } from "framer-motion"
import { FaWhatsapp } from "react-icons/fa"

export default function CTASection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden flex items-center justify-center">
      
      {/* Background Decoration (Grid Halus) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        
        {/* Headline */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-extrabold text-[#0A2A4A] mb-6 leading-tight"
        >
          Jangan Biarkan Ide Anda <br />
          Hanya Menjadi Angan.
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-lg md:text-xl mb-12 max-w-2xl mx-auto"
        >
          Tim Ervita Aluminium siap membantu mewujudkan kusen, pintu, dan kitchen set impian Anda dengan kualitas terbaik.
        </motion.p>

        {/* --- THE COOL BUTTON --- */}
        <div className="flex justify-center">
          <motion.a
            href="https://wa.me/6287786617000"
            target="_blank"
            rel="noreferrer"
            initial="initial"
            whileHover="hover"
            className="relative block overflow-hidden rounded-full bg-[#0A2A4A] text-white px-10 py-6 text-xl font-bold shadow-xl transition-colors duration-300 hover:bg-[#25D366]" // Ubah warna jadi Hijau WA saat hover
          >
            <div className="relative overflow-hidden h-8 w-64 flex flex-col items-center">
              
              {/* Teks 1: Kelihatan Awal (Siap Bekerja Sama?) */}
              <motion.div
                variants={{
                  initial: { y: 0 },
                  hover: { y: "-150%" }, // Geser ke atas sampai hilang
                }}
                transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }} // Efek Easing biar smooth
                className="absolute inset-0 flex items-center justify-center gap-3"
              >
                 <span>Siap Bekerja Sama?</span>
              </motion.div>

              {/* Teks 2: Muncul dari Bawah (Ayo Mulai!) */}
              <motion.div
                variants={{
                  initial: { y: "150%" }, // Sembunyi di bawah
                  hover: { y: 0 }, // Geser ke tengah
                }}
                transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
                className="absolute inset-0 flex items-center justify-center gap-3"
              >
                <FaWhatsapp className="text-2xl" />
                <span>Ayo Mulai Sekarang!</span>
              </motion.div>

            </div>
          </motion.a>
        </div>

        {/* Disclaimer Kecil */}
        <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-sm text-gray-400"
        >
            Konsultasi gratis & respon cepat via WhatsApp
        </motion.p>

      </div>
    </section>
  )
}