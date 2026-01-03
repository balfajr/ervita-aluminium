import React, { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

export default function OurStory() {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const contentY = useTransform(scrollYProgress, [0.3, 0.8], ["12px", "0px"])
  const contentOpacity = useTransform(scrollYProgress, [0.3, 0.5], [0, 1])

  return (
    <section
      ref={ref}
      className="relative bg-[#f6f7f8] text-slate-900 overflow-hidden"
    >
      {/* ================= HIGH-END EDITORIAL LINES ================= */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Left third */}
        <div className="absolute left-[33.333%] top-0 h-full w-px bg-black/5" />

        {/* Right third */}
        <div className="absolute left-[66.666%] top-0 h-full w-px bg-black/5" />

        {/* Optional accent line (luxury touch) */}
        <div className="absolute right-[12%] top-0 h-full w-px bg-black/3 hidden lg:block" />
      </div>

      {/* ================= CONTENT ================= */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="
          relative z-10
          max-w-7xl
          mx-auto
          px-6
          md:px-10
          lg:px-12
          py-24
          md:py-32
        "
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-12">

          {/* LEFT — TITLE */}
          <div className="lg:col-span-4">
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight font-normal">
              Bekerja dengan
              <br />
              ketenangan,
              <br />
              bukan tergesa.
            </h2>
          </div>

          {/* RIGHT — CONTENT */}
          <div className="lg:col-span-6 lg:col-start-7 space-y-10">
            <p className="text-base md:text-lg leading-relaxed text-slate-600">
              Ervita Aluminium dibangun melalui proses panjang
              yang konsisten dan berulang. Kami percaya kualitas
              terbaik lahir dari keputusan yang tidak terburu-buru
              dan standar kerja yang dijaga setiap hari.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-slate-500">
              Dari bengkel sederhana hingga ratusan proyek hunian
              dan komersial, pendekatan kami tetap sama:
              rapi dalam pengerjaan, jujur pada material,
              dan bertanggung jawab pada hasil akhir.
            </p>

            {/* METRICS */}
            <div className="pt-8 border-t border-black/10 flex flex-col sm:flex-row gap-10">
              <div>
                <p className="text-4xl font-normal">15+</p>
                <p className="text-xs uppercase tracking-widest text-slate-500 mt-2">
                  Tahun Pengalaman
                </p>
              </div>
              <div>
                <p className="text-4xl font-normal">500+</p>
                <p className="text-xs uppercase tracking-widest text-slate-500 mt-2">
                  Proyek Direalisasikan
                </p>
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  )
}
