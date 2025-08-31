"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, BookOpen, Briefcase, Users2 } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function AboutSection() {
  const { ref, isVisible } = useScrollAnimation()

  const achievements = [
    {
      icon: Award,
      title: "Certificaciones",
      description: "Google Analytics, HubSpot, Facebook Blueprint",
      color: "text-primary",
    },
    {
      icon: BookOpen,
      title: "Educación",
      description: "MBA en Marketing Digital, Especialización en Estrategia",
      color: "text-secondary",
    },
    {
      icon: Briefcase,
      title: "Experiencia",
      description: "10+ años en consultoría empresarial",
      color: "text-accent",
    },
    {
      icon: Users2,
      title: "Clientes",
      description: "Desde startups hasta Fortune 500",
      color: "text-chart-1",
    },
  ]

  return (
    <section id="sobre-mi" ref={ref} className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className={`${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
            <div className="relative">
              <img
                src="/professional-business-meeting--consultant-presenti.png"
                alt="Consultoría estratégica"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
              <div className="absolute top-6 right-6 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                Experto Certificado
              </div>
            </div>
          </div>

          <div className={`space-y-8 ${isVisible ? "animate-slide-in-right animate-delay-200" : "opacity-0"}`}>
            <div className="space-y-4">
              <Badge variant="secondary" className="text-sm">
                Sobre Mí
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-bold text-balance">
                Transformando Visiones en
                <span className="text-primary"> Realidades</span>
              </h2>
              <p className="text-lg text-muted-foreground text-pretty">
                Soy un consultor de negocios apasionado por ayudar a empresas a alcanzar su máximo potencial. Con más de
                una década de experiencia, he desarrollado metodologías únicas que combinan análisis estratégico,
                marketing digital y optimización de procesos.
              </p>
              <p className="text-lg text-muted-foreground text-pretty">
                Mi enfoque se basa en entender profundamente cada negocio para crear soluciones personalizadas que
                generen resultados medibles y sostenibles en el tiempo.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <Card
                  key={index}
                  className={`group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                    isVisible ? `animate-scale-in animate-delay-${400 + index * 100}` : "opacity-0"
                  }`}
                >
                  <CardContent className="p-6">
                    <achievement.icon
                      className={`h-8 w-8 ${achievement.color} mb-3 group-hover:scale-110 transition-transform`}
                    />
                    <h3 className="font-semibold mb-2">{achievement.title}</h3>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                "Estrategia Empresarial",
                "Marketing Digital",
                "Análisis de Datos",
                "Optimización de Procesos",
                "Transformación Digital",
              ].map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
