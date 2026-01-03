import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { FaMapMarkerAlt, FaWhatsapp, FaEnvelope, FaClock, FaArrowRight } from "react-icons/fa"

export default function Contact() {
  // Scroll ke atas saat halaman dimuat
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const [formData, setFormData] = useState({ name: "", phone: "", message: "" })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const adminPhone = "6287786617000" 
    const text = `Halo, saya *${formData.name}*.\nNo HP: ${formData.phone}\n\nPesan: ${formData.message}`
    window.open(`https://wa.me/${adminPhone}?text=${encodeURIComponent(text)}`, "_blank")
  }

  return (
    <main className="relative min-h-screen w-full pt-32 bg-white text-[#0A2A4A] overflow-hidden">
      
      {/* 1. BACKGROUND GRID (Style CTASection) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0"></div>
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,white_100%)] pointer-events-none z-0 opacity-80"></div>

      {/* 2. HEADER SECTION (Font Kembali Normal/Clean) */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-green-600 font-bold tracking-widest uppercase text-xs mb-4 block">
            Hubungi Kami
          </span>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-[#0A2A4A]">
            Mari Mulai Proyek Anda
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed">
            Diskusikan kebutuhan aluminium, kaca, dan interior Anda bersama tim ahli kami. 
            Konsultasi gratis, survei lokasi, dan penawaran transparan.
          </p>
        </motion.div>
      </section>

      {/* 3. SPLIT LAYOUT: INFO & FORM */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* KOLOM KIRI: KONTAK INFO */}
          <motion.div 
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="lg:col-span-5 space-y-8"
          >
             <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                    <span className="w-8 h-[3px] bg-[#0A2A4A]"></span>
                    Informasi Kontak
                </h3>
                
                <div className="space-y-8">
                    <ContactItem 
                        icon={<FaMapMarkerAlt />} 
                        title="Workshop" 
                        text="Jl. Swadaya 1 No.4, Bedahan, Kec. Sawangan, Kota Depok, Jawa Barat 16519" 
                    />
                    <ContactItem 
                        icon={<FaWhatsapp />} 
                        title="WhatsApp" 
                        text="+62 877-8661-7000" 
                        isLink href="https://wa.me/6287786617000"
                    />
                    <ContactItem 
                        icon={<FaEnvelope />} 
                        title="Email" 
                        text="info@ervita.com" 
                        isLink href="mailto:info@ervita.com"
                    />
                    <ContactItem 
                        icon={<FaClock />} 
                        title="Jam Kerja" 
                        text="Senin - Sabtu: 08.00 - 17.00" 
                    />
                </div>
             </div>
          </motion.div>

          {/* KOLOM KANAN: FORMULIR */}
          <motion.div 
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="lg:col-span-7"
          >
             <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100 relative">
                
                <h3 className="text-2xl font-bold mb-8 text-[#0A2A4A]">Kirim Pesan</h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nama Lengkap</label>
                            <input 
                                type="text" name="name" placeholder="Nama Anda"
                                value={formData.name} onChange={handleChange}
                                className="w-full border-b-2 border-gray-100 py-3 text-[#0A2A4A] text-lg focus:outline-none focus:border-green-500 transition-colors placeholder-gray-300 bg-transparent"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nomor WhatsApp</label>
                            <input 
                                type="tel" name="phone" placeholder="08xx xxxx xxxx"
                                value={formData.phone} onChange={handleChange}
                                className="w-full border-b-2 border-gray-100 py-3 text-[#0A2A4A] text-lg focus:outline-none focus:border-green-500 transition-colors placeholder-gray-300 bg-transparent"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Pesan / Kebutuhan</label>
                        <textarea 
                            name="message" rows="3" placeholder="Saya ingin konsultasi mengenai..."
                            value={formData.message} onChange={handleChange}
                            className="w-full border-b-2 border-gray-100 py-3 text-[#0A2A4A] text-lg focus:outline-none focus:border-green-500 transition-colors placeholder-gray-300 bg-transparent resize-none"
                            required
                        ></textarea>
                    </div>

                    <div className="pt-4">
                        <button 
                            type="submit"
                            className="w-full md:w-auto group flex items-center justify-center gap-3 bg-[#0A2A4A] text-white px-8 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-green-600/30"
                        >
                            Kirim via WhatsApp
                            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </form>
             </div>
          </motion.div>

        </div>
      </section>

      {/* 4. MAP SECTION (BOXED / PADDING) */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 mb-24">
         <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            // CLASS PENTING: rounded-3xl, overflow-hidden, shadow-2xl
            className="w-full h-[450px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-gray-200"
         >
            {/* IFRAME GOOGLE MAPS YANG ANDA BERIKAN */}
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.1951314091248!2d106.80674697590759!3d-6.368788493621364!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69eea5ab7a852b%3A0x7194af41ea4b573a!2sErvita%20Aluminium!5e0!3m2!1sen!2sid!4v1767452292729!5m2!1sen!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Ervita Aluminium"
                className="w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
            ></iframe>
         </motion.div>
         
         <div className="text-center mt-6">
            <a 
                href="https://maps.app.goo.gl/3Q8Y5j7..." // Ganti link share jika mau
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[#0A2A4A] font-bold hover:text-green-600 transition-colors"
            >
                <FaMapMarkerAlt /> Buka di Google Maps
            </a>
         </div>
      </section>

    </main>
  )
}

// --- Komponen Item Kontak ---
function ContactItem({ icon, title, text, isLink, href }) {
    const Content = () => (
        <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-[#0A2A4A] text-lg shrink-0 border border-gray-100">
                {icon}
            </div>
            <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-1">{title}</h4>
                <p className="text-[#0A2A4A] font-medium leading-relaxed hover:text-green-600 transition-colors text-sm md:text-base">
                    {text}
                </p>
            </div>
        </div>
    )

    return isLink ? (
        <a href={href} target="_blank" rel="noreferrer" className="block hover:opacity-70 transition-opacity">
            <Content />
        </a>
    ) : (
        <div className="block">
            <Content />
        </div>
    )
}