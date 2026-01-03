import React, { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { FaWhatsapp, FaInstagram } from "react-icons/fa"
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai"

// Pastikan path logo benar
import Logo from "../../assets/Logo2.svg" 

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isAtTop, setIsAtTop] = useState(true)

  const location = useLocation()
  const navigate = useNavigate()

  // --- 1. LOGIKA SCROLL BAR (MUNCUL/HILANG) ---
  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY
      
      // Cek posisi atas
      setIsAtTop(currentScrollY < 10)

      // Cek arah scroll
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false) // Scroll ke bawah -> Hilang
      } else {
        setIsVisible(true)  // Scroll ke atas -> Muncul
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", controlNavbar)
    return () => window.removeEventListener("scroll", controlNavbar)
  }, [lastScrollY])

  // --- 2. LOGIKA HASH SCROLLING (PENTING UNTUK PINDAH PAGE) ---
  // Ini memastikan kalau URL ada #services, dia akan scroll ke sana
  useEffect(() => {
    if (location.hash) {
      const elementId = location.hash.replace("#", "")
      const element = document.getElementById(elementId)
      
      if (element) {
        // Beri jeda sedikit agar halaman selesai render dulu
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" })
        }, 100)
      }
    }
  }, [location])

  // --- 3. LOGIKA BODY SCROLL LOCK (UX MOBILE) ---
  // Agar saat menu mobile buka, background tidak bisa discroll
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
  }, [open])


  // --- 4. LOGIKA NAVIGASI PINTAR ---
  const handleNavigation = (target, isSection = false) => {
    setOpen(false) // Tutup menu mobile

    if (isSection) {
      // Jika target adalah section (misal: services)
      if (location.pathname === "/") {
        // Jika sudah di Home, cari elemen & scroll
        const element = document.getElementById(target)
        if (element) {
          element.scrollIntoView({ behavior: "smooth" })
        } else {
            // Fallback jika elemen belum ada (jarang terjadi)
            window.scrollTo(0, 0) 
        }
      } else {
        // Jika dari About page, pindah ke Home + Hash
        navigate(`/#${target}`)
      }
    } else {
      // Jika target adalah Halaman Baru (misal: /about)
      navigate(target)
      window.scrollTo(0, 0)
    }
  }

  // Helper untuk cek menu aktif
  const isActive = (target, isSection) => {
    if (isSection) {
        // Cek Hash untuk section
        return location.hash === `#${target}`
    }
    // Cek Pathname untuk halaman biasa
    return location.pathname === target
  }

  // DATA MENU
  const navItems = [
    { label: "Beranda", target: "/", isSection: false },
    { label: "Tentang Kami", target: "/about", isSection: false },
    { label: "Layanan", target: "/services", isSection: false }, 
    { label: "Kontak", target: "/contact", isSection: false },   
  ]

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 bg-transparent pointer-events-none">
        
        {/* KAPSUL NAVBAR */}
        <motion.div 
          initial={{ y: -100, opacity: 0 }}
          animate={{ 
            y: isVisible ? 0 : -150, 
            opacity: isVisible ? 1 : 0 
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={`
            pointer-events-auto
            w-full max-w-6xl flex items-center 
            h-16 px-6 rounded-2xl transition-all duration-300 border border-white/20
            ${!isAtTop || open 
              ? "bg-white/90 backdrop-blur-md shadow-2xl" 
              : "bg-white/80 backdrop-blur-sm shadow-lg"
            }
          `}
        >
          
          {/* KIRI: LOGO (Flex-1) */}
          <div className="flex-1 flex justify-start">
            <button onClick={() => handleNavigation("/", false)} className="flex items-center gap-2">
              <img src={Logo} alt="Ervita Aluminium" className="h-8 md:h-9 object-contain" />
            </button>
          </div>

          {/* TENGAH: MENU DESKTOP */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavigation(item.target, item.isSection)}
                className={`transition hover:text-green-600 
                  ${isActive(item.target, item.isSection) ? "text-green-600 font-bold" : ""}
                `}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* KANAN: ICON WA & HAMBURGER (Flex-1) */}
          <div className="flex-1 flex justify-end items-center gap-4">
            <a
              href="https://wa.me/6287786617000"
              target="_blank"
              rel="noreferrer"
              className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-[#25D366] text-white hover:scale-110 transition shadow-lg"
            >
              <FaWhatsapp size={20} />
            </a>

            <button onClick={() => setOpen(!open)} className="md:hidden text-gray-800 p-2">
              {open ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
            </button>
          </div>

        </motion.div>
      </header>

      {/* MOBILE MENU FULLSCREEN */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center pointer-events-auto"
          >
             {/* Tombol Close */}
             <button onClick={() => setOpen(false)} className="absolute top-8 right-8 p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition">
                <AiOutlineClose size={28} className="text-gray-800" />
             </button>

             {/* Links Mobile */}
             <div className="flex flex-col items-center gap-8">
               {navItems.map((item) => (
                  <button 
                    key={item.label} 
                    onClick={() => handleNavigation(item.target, item.isSection)}
                    className={`text-2xl font-bold transition hover:text-green-600
                        ${isActive(item.target, item.isSection) ? "text-green-600" : "text-gray-800"}
                    `}
                  >
                    {item.label}
                  </button>
               ))}
             </div>

             {/* Social Mobile */}
             <div className="mt-12 flex gap-6">
                <a href="https://wa.me/6287786617000" target="_blank" rel="noreferrer" className="p-4 bg-[#25D366] text-white rounded-full shadow-xl">
                  <FaWhatsapp size={28} />
                </a>
                <a href="https://instagram.com/aluminiumdepok" target="_blank" rel="noreferrer" className="p-4 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 text-white rounded-full shadow-xl">
                  <FaInstagram size={28} />
                </a>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}