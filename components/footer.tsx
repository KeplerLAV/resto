"use client"

import { Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-xl font-bold text-foreground mb-4">
              Restaurant <span className="text-primary">les Fabricants</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Brasserie décontractée spécialisée dans la cuisine du Sud-Ouest et le vin
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#accueil" className="text-muted-foreground hover:text-primary transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#menu" className="text-muted-foreground hover:text-primary transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#vins" className="text-muted-foreground hover:text-primary transition-colors">
                  Vins & Boissons
                </a>
              </li>
              <li>
                <a href="#reservation" className="text-muted-foreground hover:text-primary transition-colors">
                  Réservation
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>123 Rue des Fabricants</li>
              <li>31000 Toulouse, France</li>
              <li>+33 5 61 XX XX XX</li>
              <li>contact@lesfabricants.fr</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Suivez-nous</h4>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Restaurant les Fabricants. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
