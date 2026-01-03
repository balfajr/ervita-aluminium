import React from "react"
import HeroSection from "../components/sections/HeroSection"
import FeaturesSection from "../components/sections/FeaturesSection"
import ServicesSection from "../components/sections/ServicesSections"
import PortfolioSection from "../components/sections/PortfolioSection"
import TestimonialSection from "../components/sections/TestimonialSection"
import CTASection from "../components/sections/CTASection"

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <ServicesSection />
      <PortfolioSection />
      <TestimonialSection />
      <CTASection />
    </>
  )
}
