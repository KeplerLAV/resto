"use client"

import { motion } from "framer-motion"
import { Wine } from "lucide-react"

export function WineSection() {
  return (
    <section id="vins" className="py-24 bg-card relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <img src="/wine-cellar-bottles-pattern.jpg" alt="Wine pattern" className="w-full h-full object-cover" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <Wine className="w-12 h-12 text-primary" />
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                La Carte des <span className="text-primary">Vins</span>
              </h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Notre cave est une véritable ode aux vignobles du Sud-Ouest et de Bordeaux. Nous avons sélectionné avec
              soin des vins qui subliment nos plats et révèlent toute la richesse de notre terroir.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-primary mt-2" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Bordeaux</h4>
                  <p className="text-muted-foreground text-sm">Grands crus et appellations prestigieuses</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-primary mt-2" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Cahors</h4>
                  <p className="text-muted-foreground text-sm">Le célèbre "vin noir" du Sud-Ouest</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-primary mt-2" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Madiran & Jurançon</h4>
                  <p className="text-muted-foreground text-sm">Vins de caractère du piémont pyrénéen</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] rounded-lg overflow-hidden"
          >
            <img src="/wine-bottles-bordeaux-elegant-display.jpg" alt="Sélection de vins" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
