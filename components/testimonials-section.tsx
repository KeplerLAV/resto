"use client"

import { motion } from "framer-motion"
import { Card } from "./ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Marie Dubois",
    text: "Une expérience culinaire exceptionnelle ! Le confit de canard était parfaitement préparé et la sélection de vins remarquable.",
    rating: 5,
  },
  {
    name: "Jean-Pierre Martin",
    text: "L'ambiance chaleureuse et la qualité des plats font de ce restaurant une adresse incontournable pour les amateurs de cuisine du Sud-Ouest.",
    rating: 5,
  },
  {
    name: "Sophie Laurent",
    text: "Un véritable voyage gastronomique ! Le cassoulet est authentique et l'accueil est toujours aussi chaleureux.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Témoignages <span className="text-primary">Clients</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <Card className="p-6 bg-background border-border h-full">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-foreground">— {testimonial.name}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
