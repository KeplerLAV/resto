"use client"

import { motion } from "framer-motion"
import { Wine, UtensilsCrossed, ChefHat } from "lucide-react"

const concepts = [
  {
    icon: UtensilsCrossed,
    title: "Brasserie Décontractée",
    description: "Une ambiance chaleureuse et conviviale où vous vous sentez comme chez vous",
  },
  {
    icon: Wine,
    title: "Passion du Vin",
    description: "Une sélection rigoureuse de vins du Sud-Ouest et de Bordeaux",
  },
  {
    icon: ChefHat,
    title: "Cuisine du Terroir",
    description: "Recettes authentiques du Sud-Ouest préparées avec des produits locaux",
  },
]

export function ConceptSection() {
  return (
    <section id="apropos" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Notre <span className="text-primary">Concept</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Restaurant les Fabricants est une brasserie décontractée qui célèbre la richesse de la cuisine du Sud-Ouest
            de la France. Nous mettons l'accent sur l'authenticité, la qualité et le partage autour de bons plats et de
            grands vins.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {concepts.map((concept, index) => (
            <motion.div
              key={concept.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6"
              >
                <concept.icon className="w-10 h-10 text-primary" />
              </motion.div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-4">{concept.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{concept.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
