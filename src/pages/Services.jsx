// src/pages/Services.jsx
import React from "react"
import ServicesCatalog from "../components/sections/ServicesCatalog"

export default function Services() {
  return (
    <div className="w-full">
      
      <main className="pt-20"> {/* Padding top agar tidak tertutup navbar */}
         <ServicesCatalog />
      </main>

    </div>
  )
}