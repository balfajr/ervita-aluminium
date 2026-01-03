import React from "react"
import { motion } from "framer-motion"
import { FaArrowRight, FaTools, FaDoorOpen, FaUtensils, FaBuilding } from "react-icons/fa"

// Gambar Dummy (Ganti dengan import gambar asli Anda)
// Saya menggunakan URL dummy agar langsung terlihat hasilnya saat dicoba
const imgKusen = "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop"
const imgPintu = "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=2000&auto=format&fit=crop"
const imgKitchen = "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=2000&auto=format&fit=crop"
const imgKanopi = "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop"

const services = [
  {
    id: "01",
    title: "Kusen Aluminium",
    desc: "Pemasangan presisi, anti-rayap, tersedia warna Hitam, Putih, & Urat Kayu.",
    image: imgKusen,
    icon: <FaTools />,
  },
  {
    id: "02",
    title: "Pintu & Jendela",
    desc: "Model Sliding, Lipat, hingga Casement dengan kaca tempered berkualitas.",
    image: imgPintu,
    icon: <FaDoorOpen />,
  },
  {
    id: "03",
    title: "Kitchen Set",
    desc: "Dapur modern anti-lapuk pengganti kayu. Desain minimalis & elegan.",
    image: imgKitchen,
    icon: <FaUtensils />,
  },
  {
    id: "04",
    title: "Partisi & Kanopi",
    desc: "Solusi eksterior kaca tempered untuk kantor dan hunian mewah.",
    image: imgKanopi,
    icon: <FaBuilding />,
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* 1. MODERN HEADER */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-4 px-4 py-1.5 rounded-full border border-blue-100 bg-blue-50 text-blue-900 text-sm font-bold tracking-wide uppercase"
          >
            Layanan Unggulan
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight"
          >
            Spesialisasi Kami dalam <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
              Keindahan & Kekuatan
            </span>
          </motion.h2>
        </div>

        {/* 2. IMMERSIVE CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative h-[420px] rounded-[2rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              
              {/* IMAGE BACKGROUND */}
              <img 
                src={service.image} 
                alt={service.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* DARK OVERLAY (Gradient) */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/90 opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

              {/* FLOATING ICON (Top Right) */}
              <div className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center text-white text-xl shadow-lg">
                {service.icon}
              </div>

              {/* NUMBERING (Top Left - Big) */}
              <span className="absolute top-6 left-6 text-6xl font-black text-white/10 select-none font-serif">
                {service.id}
              </span>

              {/* TEXT CONTENT (Bottom) */}
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                
                {/* Garis Hiasan */}
                <div className="w-12 h-1 bg-green-500 mb-4 transition-all duration-300 group-hover:w-20" />

                <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                  {service.title}
                </h3>
                
                {/* Description (Slide Up Effect) */}
                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-500">
                   <p className="text-gray-300 text-sm leading-relaxed mb-4 pt-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">
                     {service.desc}
                   </p>
                   
                   <div className="flex items-center gap-2 text-green-400 text-sm font-bold tracking-wide uppercase">
                     Detail <FaArrowRight />
                   </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* 3. CTA BUTTON (CENTER) */}
        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-16 text-center"
        >
            <a 
                href="#contact" 
                className="relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-[#0A2A4A] font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 group hover:bg-[#163B66]"
            >
                <span className="mr-3">Konsultasi Gratis Sekarang</span>
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
        </motion.div>

      </div>
    </section>
  )
}