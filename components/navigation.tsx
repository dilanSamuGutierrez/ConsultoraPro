"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">ConsultorPro</div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection("inicio")} className="hover:text-primary transition-colors">
              Inicio
            </button>
            <button onClick={() => scrollToSection("sobre-mi")} className="hover:text-primary transition-colors">
              Sobre Mí
            </button>
            <button onClick={() => scrollToSection("servicios")} className="hover:text-primary transition-colors">
              Servicios
            </button>
            <button onClick={() => scrollToSection("experiencia")} className="hover:text-primary transition-colors">
              Experiencia
            </button>
            <button onClick={() => scrollToSection("testimonios")} className="hover:text-primary transition-colors">
              Testimonios
            </button>
            <button onClick={() => scrollToSection("blog")} className="hover:text-primary transition-colors">
              Blog
            </button>
            <Button onClick={() => scrollToSection("contacto")} className="bg-primary hover:bg-primary/90">
              Contacto
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border">
            <div className="flex flex-col space-y-4 pt-4">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-left hover:text-primary transition-colors"
              >
                Inicio
              </button>
              <button
                onClick={() => scrollToSection("sobre-mi")}
                className="text-left hover:text-primary transition-colors"
              >
                Sobre Mí
              </button>
              <button
                onClick={() => scrollToSection("servicios")}
                className="text-left hover:text-primary transition-colors"
              >
                Servicios
              </button>
              <button
                onClick={() => scrollToSection("experiencia")}
                className="text-left hover:text-primary transition-colors"
              >
                Experiencia
              </button>
              <button
                onClick={() => scrollToSection("testimonios")}
                className="text-left hover:text-primary transition-colors"
              >
                Testimonios
              </button>
              <button
                onClick={() => scrollToSection("blog")}
                className="text-left hover:text-primary transition-colors"
              >
                Blog
              </button>
              <Button onClick={() => scrollToSection("contacto")} className="w-full bg-primary hover:bg-primary/90">
                Contacto
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
