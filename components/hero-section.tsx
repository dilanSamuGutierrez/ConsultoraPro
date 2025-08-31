"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Users, Target } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function HeroSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section
      id="inicio"
      ref={ref}
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 scroll-mt-20"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/modern-business-office-with-city-skyline--professi.png" alt="Consultoría profesional" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/50"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`space-y-8 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold text-balance leading-tight">
                Transformo
                <span className="text-primary block">Negocios</span>
                en Éxitos
              </h1>
              <p className="text-xl text-muted-foreground text-pretty max-w-2xl">
                Consultor especializado en estrategias de crecimiento empresarial y marketing digital. Ayudo a empresas
                a alcanzar su máximo potencial con soluciones personalizadas y resultados medibles.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 group">
                Consulta Gratuita
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
                Ver Casos de Éxito
              </Button>
            </div>

            {/* Stats */}
            <div
              className={`grid grid-cols-3 gap-8 pt-8 mb-12 ${isVisible ? "animate-fade-in-up animate-delay-400" : "opacity-0"}`}
            >
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-2 mx-auto">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary">150+</div>
                <div className="text-sm text-muted-foreground">Empresas Transformadas</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-secondary/10 rounded-full mb-2 mx-auto">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
                <div className="text-3xl font-bold text-secondary">98%</div>
                <div className="text-sm text-muted-foreground">Satisfacción Cliente</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-full mb-2 mx-auto">
                  <Target className="h-6 w-6 text-accent" />
                </div>
                <div className="text-3xl font-bold text-accent">300%</div>
                <div className="text-sm text-muted-foreground">ROI Promedio</div>
              </div>
            </div>
          </div>

          <div className={`${isVisible ? "animate-slide-in-right animate-delay-200" : "opacity-0"}`}>
            <div className="relative">
              <img
                src="/professional-business-consultant-in-modern-office-.png"
                alt="Consultor profesional"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg border">
                <div className="text-2xl font-bold text-primary">+10 años</div>
                <div className="text-sm text-muted-foreground">de experiencia</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
