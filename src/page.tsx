"use client"
import { Header } from "../components/header"
import { HeroSection } from "../components/hero-section"
import { ConceptSection } from "../components/concept-section"
import { MenuSection } from "../components/menu-section"
import { WineSection } from "../components/wine-section"
import { AmbianceSection } from "../components/ambiance-section"
import { TestimonialsSection } from "../components/testimonials-section"
import { ReservationSection } from "../components/reservation-section"
import { Footer } from "../components/footer"

export default function RestaurantPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ConceptSection />
        <MenuSection />
        <WineSection />
        <AmbianceSection />
        <TestimonialsSection />
        <ReservationSection />
      </main>
      <Footer />
    </div>
  )
}
