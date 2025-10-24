"use client"

import { motion } from "framer-motion"

const ambianceImages = [
  "/french-restaurant-interior-black-decor-warm-lighti.jpg",
  "/restaurant-table-setting-elegant-wine-glasses.jpg",
  "/cozy-restaurant-ambiance-wooden-tables.jpg",
  "/restaurant-bar-wine-bottles-display.jpg",
]

export function AmbianceSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Ambiance & <span className="text-primary">Lieu</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Un cadre élégant et décontracté où le noir profond rencontre la chaleur du bois, créant une atmosphère
            intime et raffinée
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ambianceImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="relative h-80 rounded-lg overflow-hidden group cursor-pointer"
            >
              <img
                src={image || "/placeholder.svg"}
                alt={`Ambiance ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
