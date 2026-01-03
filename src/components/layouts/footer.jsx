import React from "react"
import { motion } from "framer-motion"
import { FaWhatsapp, FaInstagram, FaMapMarkerAlt, FaEnvelope, FaPhone, FaArrowUp, FaFacebookF, FaTiktok } from "react-icons/fa"
import Logo from "../../assets/Logo2.svg" // Pastikan path logo benar

export default function Footer() {
  const currentYear = new Date().getFullYear()

  // Fungsi Scroll ke Atas
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative bg-[#051e36] text-white pt-24 pb-10 overflow-hidden">
      
      {/* 1. BACKGROUND DECORATION (Watermark Besar) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none select-none z-0">
        <span className="absolute -top-10 -left-10 text-[20vw] font-black text-white/[0.03] leading-none whitespace-nowrap">
          ERVITA
        </span>
        {/* Glow Effect */}
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* 2. TOP SECTION: CTA & BRANDING */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-20 gap-10">
          <div className="max-w-xl">
             <img src={Logo} alt="Ervita Aluminium" className="h-12 brightness-0 invert mb-6" />
             <h2 className="text-3xl md:text-4xl font-bold leading-tight text-white/90">
               Mewujudkan estetika hunian modern dengan <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400">Presisi Tinggi.</span>
             </h2>
          </div>
          
          {/* Socials Modern */}
          <div className="flex gap-4">
             <SocialCircle href="https://wa.me/6287786617000" icon={<FaWhatsapp />} />
             <SocialCircle href="https://instagram.com/aluminiumdepok" icon={<FaInstagram />} />
             <SocialCircle href="#" icon={<FaTiktok />} />
             <SocialCircle href="#" icon={<FaFacebookF />} />
          </div>
        </div>

        {/* GARIS PEMISAH ESTETIK */}
        <div className="w-full h-px bg-gradient-to-r from-white/5 via-white/20 to-white/5 mb-16"></div>

        {/* 3. MAIN GRID CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* KOLOM ALAMAT (Lebar 4 kolom) */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="text-lg font-bold tracking-wider uppercase text-gray-400">Head Office</h4>
            <ul className="space-y-4 text-gray-300">
               <li className="flex items-start gap-3 group cursor-pointer hover:text-white transition">
                  <div className="mt-1 bg-white/10 p-2 rounded-full text-green-400 group-hover:bg-green-500 group-hover:text-white transition-all">
                    <FaMapMarkerAlt size={14} />
                  </div>
                  <span className="leading-relaxed">
                    Jl. Contoh Raya No. 123, <br/>
                    Kec. Pancoran Mas, Depok, <br/>
                    Jawa Barat 16431
                  </span>
               </li>
               <li className="flex items-center gap-3 group cursor-pointer hover:text-white transition">
                  <div className="bg-white/10 p-2 rounded-full text-green-400 group-hover:bg-green-500 group-hover:text-white transition-all">
                    <FaPhone size={14} />
                  </div>
                  <span>+62 877-8661-7000</span>
               </li>
               <li className="flex items-center gap-3 group cursor-pointer hover:text-white transition">
                  <div className="bg-white/10 p-2 rounded-full text-green-400 group-hover:bg-green-500 group-hover:text-white transition-all">
                    <FaEnvelope size={14} />
                  </div>
                  <span>info@ervita.com</span>
               </li>
            </ul>
          </div>

          {/* KOLOM NAVIGASI (Lebar 2 kolom) */}
          <div className="lg:col-span-2 lg:col-start-6">
             <h4 className="text-lg font-bold tracking-wider uppercase text-gray-400 mb-6">Menu</h4>
             <ul className="space-y-3">
                <FooterLink href="#about">Tentang Kami</FooterLink>
                <FooterLink href="#services">Layanan</FooterLink>
                <FooterLink href="#projects">Portofolio</FooterLink>
                <FooterLink href="#contact">Kontak</FooterLink>
             </ul>
          </div>

          {/* KOLOM LAYANAN (Lebar 3 kolom) */}
          <div className="lg:col-span-3">
             <h4 className="text-lg font-bold tracking-wider uppercase text-gray-400 mb-6">Spesialisasi</h4>
             <ul className="space-y-3">
                <FooterLink href="#">Kusen Aluminium</FooterLink>
                <FooterLink href="#">Pintu Lipat & Sliding</FooterLink>
                <FooterLink href="#">Kitchen Set Modern</FooterLink>
                <FooterLink href="#">Kanopi Kaca Tempered</FooterLink>
                <FooterLink href="#">Partisi Kantor</FooterLink>
             </ul>
          </div>

          {/* KOLOM SCROLL UP (Lebar 2 kolom - Sisa) */}
          <div className="lg:col-span-2 flex flex-col items-start lg:items-end justify-between h-full">
            <div className="hidden lg:block text-right">
                <p className="text-xs text-gray-500 mb-2">Punya Pertanyaan?</p>
                <a href="https://wa.me/6287786617000" className="text-green-400 font-bold hover:underline">Chat Kami Sekarang &rarr;</a>
            </div>
          </div>
        </div>

        {/* 4. BOTTOM BAR */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
                &copy; {currentYear} Ervita Aluminium. All rights reserved.
            </p>
            
            <div className="flex items-center gap-6">
                <a href="#" className="text-gray-500 hover:text-white text-sm transition">Privacy Policy</a>
                <a href="#" className="text-gray-500 hover:text-white text-sm transition">Terms of Service</a>
                
                {/* Tombol Back to Top */}
                <button 
                    onClick={scrollToTop}
                    className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full text-white hover:bg-green-500 hover:-translate-y-1 transition-all duration-300 border border-white/10"
                    aria-label="Back to Top"
                >
                    <FaArrowUp size={14} />
                </button>
            </div>
        </div>

      </div>
    </footer>
  )
}

// --- SUB-COMPONENTS UNTUK CLEAN CODE ---

// Link dengan animasi panah & warna
function FooterLink({ href, children }) {
  return (
    <li>
      <a 
        href={href} 
        className="group flex items-center text-gray-400 hover:text-white transition-colors duration-300"
      >
        <span className="w-0 group-hover:w-2 h-[2px] bg-green-500 mr-0 group-hover:mr-2 transition-all duration-300"></span>
        {children}
      </a>
    </li>
  )
}

// Tombol Sosial Media Bulat dengan efek Glow
function SocialCircle({ href, icon }) {
    return (
        <a 
            href={href} 
            target="_blank"
            rel="noreferrer"
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white hover:bg-white hover:text-brand hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300"
        >
            <span className="text-lg">{icon}</span>
        </a>
    )
}