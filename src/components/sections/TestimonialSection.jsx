import React from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Pagination } from "swiper/modules"
import { FaQuoteLeft, FaStar } from "react-icons/fa"
import { motion } from "framer-motion"

// Import styles Swiper
import "swiper/css"
import "swiper/css/pagination"

// DATA DUMMY TESTIMONI
// Saya ambil foto random dari internet (Unsplash/RandomUser)
const testimonials = [
  {
    id: 1,
    name: "Budi Santoso",
    role: "Pemilik Rumah, Depok",
    text: "Awalnya ragu mau pakai aluminium, tapi setelah dikerjakan Ervita hasilnya rapi banget! Pemasangan cepat, tukangnya sopan, dan harganya masuk akal. Recommended!",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
  },
  {
    id: 2,
    name: "Siti Aminah",
    role: "Ibu Rumah Tangga",
    text: "Suka banget sama Kitchen Set-nya! Dapur jadi bersih dan kelihatan mewah. Mas-masnya teliti banget ngukur sudut-sudutnya. Makasih ya!",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
  },
  {
    id: 3,
    name: "Hendra Wijaya",
    role: "Manager Cafe",
    text: "Pintu lipat kaca untuk cafe saya berfungsi lancar. Engselnya kokoh, kacanya tebal. Pelayanan after-sales nya juga oke, ada garansi maintenance.",
    avatar: "https://randomuser.me/api/portraits/men/85.jpg",
    rating: 5,
  },
  {
    id: 4,
    name: "Diana Putri",
    role: "Interior Designer",
    text: "Sebagai desainer, saya sangat rewel soal detail. Tapi Ervita bisa menerjemahkan gambar kerja saya dengan presisi. Finishing sealant-nya rapi sekali.",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 4,
  },
]

export default function TestimonialSection() {
  return (
    <section className="relative py-24 bg-[#0A2A4A] overflow-hidden">
      
      {/* BACKGROUND DECORATION (Blob Cahaya) */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500 rounded-full mix-blend-screen filter blur-[100px] opacity-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-green-400 font-bold tracking-widest uppercase text-sm"
          >
            Testimoni Pelanggan
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mt-4"
          >
            Apa Kata Mereka?
          </motion.h2>
        </div>

        {/* SWIPER SLIDER */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          centeredSlides={true} // Slide aktif ada di tengah
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true, // Titik pagination mengecil
          }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-14" // Ruang untuk pagination di bawah
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              {/* CARD GLASSMORPHISM */}
              <div className="bg-white/10 backdrop-blur-md border border-white/10 p-8 rounded-3xl relative h-full flex flex-col justify-between hover:bg-white/15 transition-all duration-300">
                
                {/* Icon Kutipan Besar */}
                <FaQuoteLeft className="text-5xl text-white/5 absolute top-6 right-6" />

                <div>
                  {/* Bintang Rating */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={i < item.rating ? "text-yellow-400" : "text-gray-500"} 
                      />
                    ))}
                  </div>

                  {/* Isi Review */}
                  <p className="text-gray-200 text-lg leading-relaxed italic mb-8">
                    "{item.text}"
                  </p>
                </div>

                {/* Profil User */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full p-0.5 bg-gradient-to-tr from-green-400 to-blue-500">
                    <img 
                      src={item.avatar} 
                      alt={item.name} 
                      className="w-full h-full rounded-full object-cover border-2 border-[#0A2A4A]"
                    />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">{item.name}</h4>
                    <p className="text-gray-400 text-sm">{item.role}</p>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}