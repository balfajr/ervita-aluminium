import React, { useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation } from "swiper/modules"
import { FaMapMarkerAlt, FaInstagram, FaArrowRight } from "react-icons/fa"
import { motion } from "framer-motion"

import "swiper/css"
import "swiper/css/navigation"

import project1 from "../../assets/test.webp"

const projects = [
  {
    id: 1,
    title: "Kusen Aluminium Hitam",
    category: "Rumah Tinggal",
    location: "Citayam",
    image: project1,
    year: "2024",
    description: "Desain kontemporer dengan material premium untuk hunian modern"
  },
  {
    id: 2,
    title: "Pintu Lipat Kaca Tempered",
    category: "Cafe & Resto",
    location: "Margonda",
    image: project1,
    year: "2024",
    description: "Solusi ruang fleksibel dengan estetika industrial minimalis"
  },
  {
    id: 3,
    title: "Kitchen Set Minimalis",
    category: "Interior Dapur",
    location: "GDC Depok",
    image: project1,
    year: "2024",
    description: "Fungsionalitas sempurna bertemu dengan desain timeless"
  },
]

export default function PortfolioSlider() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section 
      id="projects" 
      className="relative bg-[#f6f7f8] text-slate-900 overflow-hidden"
    >
      
      {/* Ambient gradient */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/15 rounded-full blur-[120px]" />
      </div>

      {/* Grid system */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(to right, black 1px, transparent 1px),
            linear-gradient(to bottom, black 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }} />
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-10 lg:px-20 py-32 md:py-40">

        {/* ===== HEADER ===== */}
        <div className="mb-24 md:mb-32">
          <div className="grid md:grid-cols-2 gap-12 items-end">
            
            {/* Left: Title */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-slate-400 mb-8 font-light">
                  Karya Terpilih
                </p>
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] tracking-tight text-slate-900">
                  Proyek yang
                  <br />
                  <span className="text-slate-400">telah kami</span>
                  <br />
                  realisasikan
                </h2>
              </motion.div>
            </div>

            {/* Right: Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="md:pb-4"
            >
              <p className="text-base md:text-lg text-slate-500 leading-relaxed max-w-md font-light">
                Setiap proyek adalah kolaborasi mendalam dengan klien, 
                menghadirkan solusi yang mengutamakan kualitas, 
                detail, dan inovasi desain.
              </p>
            </motion.div>

          </div>
        </div>

        {/* ===== SLIDER ===== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <Swiper
            modules={[Autoplay, Navigation]}
            slidesPerView={1}
            spaceBetween={0}
            loop
            speed={800}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className="portfolio-swiper-premium"
          >
            {projects.map((item, idx) => (
              <SwiperSlide key={item.id}>
                <div className="relative aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden rounded-sm">

                  {/* IMAGE */}
                  <div className="absolute inset-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

                  {/* CONTENT */}
                  <div className="absolute inset-0 flex items-end">
                    <div className="w-full px-8 md:px-14 lg:px-20 pb-12 md:pb-16 lg:pb-20">

                      <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="max-w-3xl"
                      >
                        
                        {/* Category & Year */}
                        <div className="flex items-center gap-6 mb-6">
                          <span className="text-xs uppercase tracking-[0.3em] text-white/50 font-light">
                            {item.category}
                          </span>
                          <span className="w-12 h-px bg-white/20" />
                          <span className="text-xs tracking-wider text-white/50 font-light">
                            {item.year}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] tracking-tight mb-6">
                          {item.title}
                        </h3>

                        {/* Description */}
                        <p className="text-base md:text-lg text-white/60 mb-8 max-w-2xl font-light leading-relaxed">
                          {item.description}
                        </p>

                        {/* Location */}
                        <div className="flex items-center gap-3 text-sm text-white/50">
                          <FaMapMarkerAlt className="text-white/30" />
                          <span className="tracking-wide font-light">{item.location}</span>
                        </div>

                      </motion.div>

                    </div>
                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation */}
          <div className="flex items-center gap-4 mt-12">
            
            <button className="swiper-button-prev-custom group flex items-center justify-center w-14 h-14 rounded-full border border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-all duration-300">
              <svg 
                className="w-6 h-6 text-slate-400 group-hover:text-slate-900 transition-colors rotate-180" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button className="swiper-button-next-custom group flex items-center justify-center w-14 h-14 rounded-full border border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-all duration-300">
              <svg 
                className="w-6 h-6 text-slate-400 group-hover:text-slate-900 transition-colors" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Progress bar */}
            <div className="flex-1 h-px bg-slate-200 ml-8 relative overflow-hidden">
              <motion.div 
                className="absolute left-0 top-0 h-full bg-slate-900"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ 
                  duration: 6,
                  ease: "linear",
                  repeat: Infinity 
                }}
                key={activeIndex}
              />
            </div>

          </div>
        </motion.div>

        {/* ===== FOOTER CTA ===== */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-32 pt-16 border-t border-slate-200"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            <div>
              <h3 className="text-2xl md:text-3xl font-light text-slate-900 mb-4">
                Lihat lebih banyak karya kami
              </h3>
              <p className="text-slate-500 font-light">
                Ikuti perjalanan kami di Instagram untuk update proyek terbaru
              </p>
            </div>

            <div className="flex justify-start md:justify-end">
              <a
                href="https://instagram.com/aluminiumdepok"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-4 px-8 py-4 overflow-hidden"
              >
                {/* Background effect */}
                <span className="absolute inset-0 bg-slate-100 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                
                <span className="relative text-sm uppercase tracking-[0.3em] text-slate-600 group-hover:text-slate-900 transition-colors font-light">
                  Instagram
                </span>
                
                <span className="relative flex items-center justify-center w-12 h-12 rounded-full border border-slate-200 group-hover:border-slate-900 transition-all duration-300">
                  <FaInstagram className="text-slate-400 group-hover:text-slate-900 transition-colors" />
                </span>
                
                <FaArrowRight className="relative text-slate-400 group-hover:text-slate-900 group-hover:translate-x-1 transition-all duration-300" />
              </a>
            </div>

          </div>
        </motion.div>

      </div>

    </section>
  )
}