import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FaWhatsapp, FaArrowRight, FaFilter } from "react-icons/fa"

// Ganti dengan gambar asli
import imgWindow from "../../assets/test.webp" 

// DATA KATALOG
const products = [
  {
    id: 1,
    category: "Jendela",
    title: "Jendela Casement Aluminium",
    desc: "Jendela bukaan samping dengan engsel kokoh. Kedap suara dan anti bocor.",
    price: "Mulai Rp 1.2jt / daun", // Opsional
    image: imgWindow,
  },
  {
    id: 2,
    category: "Pintu",
    title: "Pintu Lipat (Folding Door)",
    desc: "Solusi bukaan lebar untuk taman atau penyekat ruangan. Hemat tempat & elegan.",
    price: "Harga per meter lari",
    image: imgWindow,
  },
  {
    id: 3,
    category: "Kitchen Set",
    title: "Kitchen Set Aluminium ACP",
    desc: "Anti rayap, anti air, tahan api. Tersedia motif kayu, solid gloss, dan doff.",
    price: "Custom per meter",
    image: imgWindow,
  },
  {
    id: 4,
    category: "Pintu",
    title: "Pintu Sliding Kaca Tempered",
    desc: "Pintu geser minimalis untuk kantor atau ruko. Menggunakan rel heavy duty.",
    price: "Custom Size",
    image: imgWindow,
  },
  {
    id: 5,
    category: "Kaca & Kanopi",
    title: "Kanopi Kaca Void",
    desc: "Atap kaca tempered + laminating aman. Rangka besi hollow galvanis anti karat.",
    price: "Harga per m2",
    image: imgWindow,
  },
  {
    id: 6,
    category: "Jendela",
    title: "Jendela Sliding 2 Daun",
    desc: "Jendela geser hemat ruang. Cocok untuk area sempit atau kamar tidur.",
    price: "Ekonomis",
    image: imgWindow,
  },
]

const categories = ["Semua", "Pintu", "Jendela", "Kitchen Set", "Kaca & Kanopi"]

export default function ServicesCatalog() {
  const [activeFilter, setActiveFilter] = useState("Semua")

  // Logic Filter
  const filteredData = activeFilter === "Semua" 
    ? products 
    : products.filter(item => item.category === activeFilter)

  // Logic WhatsApp Auto Message
  const handleOrder = (productName) => {
    const phoneNumber = "6287786617000" // Ganti nomor Anda (tanpa +)
    
    // Pesan Template
    const message = `Halo Ervita Aluminium, saya tertarik dengan produk *${productName}* yang ada di website. Boleh minta info estimasi harga dan survei lokasi?`
    
    // Encode URL agar spasi dan simbol terbaca browser
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    
    window.open(url, "_blank")
  }

  return (
    <section className="py-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* HEADER */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-[#0A2A4A] mb-4"
          >
            Katalog Layanan & Produk
          </motion.h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Pilih solusi aluminium yang Anda butuhkan. Klik pesan untuk konsultasi langsung via WhatsApp.
          </p>
        </div>

        {/* FILTER BUTTONS */}
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border
                ${activeFilter === cat 
                  ? "bg-[#0A2A4A] text-white border-[#0A2A4A] shadow-lg transform scale-105" 
                  : "bg-white text-gray-500 border-gray-200 hover:border-[#0A2A4A] hover:text-[#0A2A4A]"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* GRID CATALOG */}
        <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredData.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col"
              >
                {/* IMAGE AREA */}
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Badge Kategori */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[#0A2A4A] uppercase tracking-wider shadow-sm">
                    {item.category}
                  </div>
                </div>

                {/* CONTENT AREA */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-[#0A2A4A] transition-colors line-clamp-2">
                            {item.title}
                        </h3>
                      </div>
                      
                      <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">
                        {item.desc}
                      </p>

                      {/* Estimasi Harga (Opsional) */}
                      <div className="mb-6 pb-4 border-b border-dashed border-gray-200">
                        <span className="text-xs text-gray-400 block">Estimasi:</span>
                        <span className="text-green-600 font-semibold text-sm">
                            {item.price}
                        </span>
                      </div>
                  </div>

                  {/* BUTTON ACTION */}
                  <button
                    onClick={() => handleOrder(item.title)}
                    className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-bold hover:bg-[#1DA851] transition-all transform hover:-translate-y-1 shadow-[0_4px_14px_0_rgba(37,211,102,0.39)]"
                  >
                    <FaWhatsapp size={20} />
                    Pesan Sekarang
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CUSTOM ORDER CTA */}
        <div className="mt-20 p-8 md:p-12 bg-[#0A2A4A] rounded-3xl text-center text-white relative overflow-hidden">
             <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Tidak menemukan model yang dicari?</h3>
                <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                    Kami melayani pembuatan custom sesuai desain arsitek atau keinginan Anda. Konsultasikan ide Anda sekarang.
                </p>
                <a 
                    href="https://wa.me/6287786617000?text=Halo%20Ervita,%20saya%20mau%20custom%20order..." 
                    target="_blank"
                    className="inline-flex items-center gap-2 bg-white text-[#0A2A4A] px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors"
                >
                    Konsultasi Custom <FaArrowRight />
                </a>
             </div>
             {/* Dekorasi Background */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        </div>

      </div>
    </section>
  )
}