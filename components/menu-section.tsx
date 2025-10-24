"use client"

import { motion } from "framer-motion"
import { Button } from "./ui/button"
import { Card } from "./ui/card"

const menuItems = [
  {
    category: "Entrées",
    image: "/foie-gras-french-appetizer-elegant.jpg",
    dishes: ["Foie Gras Maison", "Salade Périgourdine", "Terrine de Campagne"],
  },
  {
    category: "Plats du Sud-Ouest",
    image: "/confit-de-canard-crispy-golden-plated.jpg",
    dishes: ["Confit de Canard", "Cassoulet Toulousain", "Magret de Canard aux Cèpes"],
  },
  {
    category: "Desserts",
    image: "/french-pastry-dessert-elegant-plating.jpg",
    dishes: ["Crème Brûlée", "Tarte aux Pruneaux", "Gâteau Basque"],
  },
]

export function MenuSection() {
  return (
    <section id="menu" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Notre <span className="text-primary">Menu</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Découvrez nos spécialités du Sud-Ouest, préparées avec passion et savoir-faire
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <Card className="overflow-hidden bg-card border-border group">
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={item.image}
                    alt={item.category}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 font-serif text-2xl font-bold text-foreground">
                    {item.category}
                  </h3>
                </div>
                <div className="p-6">
                  <ul className="space-y-2">
                    {item.dishes.map((dish) => (
                      <li key={dish} className="text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {dish}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center"
        >
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            Voir le Menu Complet
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
