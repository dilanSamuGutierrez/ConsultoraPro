"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, TrendingUp, Users, DollarSign } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function ExperienceSection() {
  const { ref, isVisible } = useScrollAnimation()

  const caseStudies = [
    {
      company: "TechStart Solutions",
      industry: "Tecnología",
      challenge: "Startup necesitaba estrategia de go-to-market",
      solution: "Desarrollo de estrategia integral de lanzamiento y marketing digital",
      results: [
        { icon: TrendingUp, value: "400%", label: "Crecimiento en ventas" },
        { icon: Users, value: "50K+", label: "Nuevos usuarios" },
        { icon: DollarSign, value: "$2M", label: "Revenue generado" },
      ],
      image: "/modern-startup-office.png",
      tags: ["Estrategia", "Marketing Digital", "Growth Hacking"],
    },
    {
      company: "RetailMax Corp",
      industry: "Retail",
      challenge: "Transformación digital post-pandemia",
      solution: "Implementación de e-commerce y automatización de procesos",
      results: [
        { icon: TrendingUp, value: "250%", label: "Ventas online" },
        { icon: Users, value: "75%", label: "Reducción costos" },
        { icon: DollarSign, value: "18 meses", label: "ROI recuperado" },
      ],
      image: "/modern-retail-store-with-digital-displays-and-e-co.png",
      tags: ["Transformación Digital", "E-commerce", "Automatización"],
    },
    {
      company: "HealthCare Plus",
      industry: "Salud",
      challenge: "Optimización de procesos y experiencia del paciente",
      solution: "Rediseño de procesos y implementación de CRM especializado",
      results: [
        { icon: TrendingUp, value: "60%", label: "Eficiencia operativa" },
        { icon: Users, value: "95%", label: "Satisfacción pacientes" },
        { icon: DollarSign, value: "30%", label: "Reducción costos" },
      ],
      image: "/modern-healthcare-facility-with-digital-patient-ma.png",
      tags: ["Optimización", "CRM", "Experiencia Cliente"],
    },
  ]

  return (
    <section id="experiencia" ref={ref} className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <Badge variant="secondary" className="mb-4">
            Casos de Éxito
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Resultados que
            <span className="text-primary"> Hablan</span> por Sí Solos
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Descubre cómo he ayudado a empresas de diferentes industrias a superar sus desafíos y alcanzar un
            crecimiento extraordinario.
          </p>
        </div>

        <div className="space-y-12">
          {caseStudies.map((study, index) => (
            <Card
              key={index}
              className={`overflow-hidden hover:shadow-2xl transition-all duration-500 ${
                isVisible ? `animate-fade-in-up animate-delay-${200 + index * 200}` : "opacity-0"
              }`}
            >
              <CardContent className="p-0">
                <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}>
                  <div className={`relative overflow-hidden ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <img
                      src={study.image || "/placeholder.svg"}
                      alt={`Caso de éxito ${study.company}`}
                      className="w-full h-full object-cover min-h-[400px] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">{study.industry}</Badge>
                  </div>

                  <div
                    className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 1 ? "lg:col-start-1" : ""}`}
                  >
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-2xl lg:text-3xl font-bold mb-2">{study.company}</h3>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {study.tags.map((tag) => (
                            <Badge key={tag} variant="outline">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-primary mb-2">Desafío:</h4>
                          <p className="text-muted-foreground">{study.challenge}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-secondary mb-2">Solución:</h4>
                          <p className="text-muted-foreground">{study.solution}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 py-6 border-y border-border">
                        {study.results.map((result, resultIndex) => (
                          <div key={resultIndex} className="text-center">
                            <result.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                            <div className="text-2xl font-bold text-primary">{result.value}</div>
                            <div className="text-xs text-muted-foreground">{result.label}</div>
                          </div>
                        ))}
                      </div>

                      <Button variant="outline" className="group bg-transparent">
                        Ver Caso Completo
                        <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className={`text-center mt-16 ${isVisible ? "animate-fade-in-up animate-delay-800" : "opacity-0"}`}>
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Ver Todos los Casos de Éxito
          </Button>
        </div>
      </div>
    </section>
  )
}
