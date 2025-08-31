"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Target, BarChart3, Lightbulb, Rocket, Shield, ArrowRight } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation()

  const services = [
    {
      icon: TrendingUp,
      title: "Estrategia de Crecimiento",
      description: "Desarrollo de planes estratégicos personalizados para acelerar el crecimiento de tu empresa.",
      features: ["Análisis de mercado", "Planificación estratégica", "KPIs y métricas"],
      price: "Desde $2,500",
      color: "text-primary",
      bgColor: "bg-primary/5",
    },
    {
      icon: Target,
      title: "Marketing Digital",
      description: "Campañas integrales de marketing digital que generan leads cualificados y aumentan ventas.",
      features: ["SEO/SEM", "Social Media", "Email Marketing"],
      price: "Desde $1,800",
      color: "text-secondary",
      bgColor: "bg-secondary/5",
    },
    {
      icon: BarChart3,
      title: "Análisis de Datos",
      description: "Transformo datos en insights accionables para la toma de decisiones estratégicas.",
      features: ["Business Intelligence", "Reportes automáticos", "Dashboards"],
      price: "Desde $1,200",
      color: "text-accent",
      bgColor: "bg-accent/5",
    },
    {
      icon: Lightbulb,
      title: "Consultoría Estratégica",
      description: "Asesoramiento experto para resolver desafíos complejos y optimizar operaciones.",
      features: ["Diagnóstico empresarial", "Optimización procesos", "Change Management"],
      price: "Desde $3,000",
      color: "text-chart-1",
      bgColor: "bg-chart-1/5",
    },
    {
      icon: Rocket,
      title: "Transformación Digital",
      description: "Modernización de procesos y tecnologías para empresas del futuro.",
      features: ["Automatización", "Integración sistemas", "Capacitación"],
      price: "Desde $4,000",
      color: "text-chart-2",
      bgColor: "bg-chart-2/5",
    },
    {
      icon: Shield,
      title: "Auditoría Empresarial",
      description: "Evaluación completa de tu negocio para identificar oportunidades de mejora.",
      features: ["Análisis FODA", "Benchmarking", "Plan de acción"],
      price: "Desde $1,500",
      color: "text-chart-3",
      bgColor: "bg-chart-3/5",
    },
  ]

  return (
    <section id="servicios" ref={ref} className="py-24">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <Badge variant="secondary" className="mb-4">
            Servicios
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Soluciones que
            <span className="text-primary"> Impulsan</span> tu Negocio
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Ofrezco servicios especializados diseñados para transformar desafíos en oportunidades y acelerar el
            crecimiento de tu empresa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-0 ${service.bgColor} ${
                isVisible ? `animate-scale-in animate-delay-${200 + index * 100}` : "opacity-0"
              }`}
            >
              <CardHeader className="pb-4">
                <div
                  className={`w-16 h-16 ${service.bgColor} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <service.icon className={`h-8 w-8 ${service.color}`} />
                </div>
                <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm">
                      <div className={`w-2 h-2 ${service.color} rounded-full mr-3`}></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-border/50">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-2xl font-bold ${service.color}`}>{service.price}</span>
                    <Badge variant="outline">Mensual</Badge>
                  </div>
                  <Button className="w-full group bg-transparent" variant="outline">
                    Más Información
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className={`text-center mt-16 ${isVisible ? "animate-fade-in-up animate-delay-600" : "opacity-0"}`}>
          <p className="text-muted-foreground mb-6">¿Necesitas una solución personalizada?</p>
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Solicitar Consulta Personalizada
          </Button>
        </div>
      </div>
    </section>
  )
}
