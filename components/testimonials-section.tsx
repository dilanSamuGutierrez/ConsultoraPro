"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation()

  const testimonials = [
    {
      name: "María González",
      position: "CEO",
      company: "InnovaTech",
      image: "/businesswoman-ceo-portrait.png",
      rating: 5,
      testimonial:
        "La consultoría transformó completamente nuestra estrategia de marketing. En 6 meses aumentamos nuestras ventas un 300% y optimizamos todos nuestros procesos. Recomiendo totalmente sus servicios.",
      results: "300% aumento en ventas",
    },
    {
      name: "Carlos Mendoza",
      position: "Director de Marketing",
      company: "GrowthCorp",
      image: "/professional-businessman-marketing-director-portra.png",
      rating: 5,
      testimonial:
        "Su enfoque analítico y estratégico nos ayudó a identificar oportunidades que no veíamos. Los resultados fueron inmediatos y sostenibles. Es un verdadero experto en su campo.",
      results: "ROI del 450%",
    },
    {
      name: "Ana Rodríguez",
      position: "Fundadora",
      company: "StartupSuccess",
      image: "/professional-businesswoman-founder-portrait.png",
      rating: 5,
      testimonial:
        "Como startup, necesitábamos una estrategia clara y efectiva. Su consultoría nos dio la dirección que necesitábamos y nos ayudó a conseguir nuestra primera ronda de inversión.",
      results: "$2M en inversión",
    },
    {
      name: "Roberto Silva",
      position: "Gerente General",
      company: "RetailPlus",
      image: "/professional-businessman-general-manager-portrait.png",
      rating: 5,
      testimonial:
        "La transformación digital que implementó en nuestra empresa fue excepcional. Automatizamos procesos clave y mejoramos significativamente la experiencia del cliente.",
      results: "75% reducción costos",
    },
    {
      name: "Laura Martínez",
      position: "VP de Operaciones",
      company: "HealthTech Solutions",
      image: "/professional-businesswoman-vp-operations-portrait.png",
      rating: 5,
      testimonial:
        "Su capacidad para entender nuestro negocio y proponer soluciones innovadoras es impresionante. Los resultados superaron todas nuestras expectativas.",
      results: "95% satisfacción cliente",
    },
    {
      name: "Diego Fernández",
      position: "CEO",
      company: "EcommercePro",
      image: "/professional-businessman-ceo-ecommerce-portrait.png",
      rating: 5,
      testimonial:
        "Gracias a su estrategia de marketing digital, logramos posicionarnos como líderes en nuestro sector. Su conocimiento del mercado es invaluable.",
      results: "Líder del mercado",
    },
  ]

  return (
    <section id="testimonios" ref={ref} className="py-24">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <Badge variant="secondary" className="mb-4">
            Testimonios
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Lo que Dicen Nuestros
            <span className="text-primary"> Clientes</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            La satisfacción de nuestros clientes es nuestra mejor carta de presentación. Descubre por qué confían en
            nosotros para transformar sus negocios.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className={`group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                isVisible ? `animate-scale-in animate-delay-${200 + index * 100}` : "opacity-0"
              }`}
            >
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Quote className="h-8 w-8 text-primary/20" />
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-muted-foreground italic text-pretty">"{testimonial.testimonial}"</p>

                  <div className="flex items-center space-x-4 pt-4 border-t border-border">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.position} en {testimonial.company}
                      </div>
                    </div>
                  </div>

                  <Badge variant="outline" className="w-full justify-center text-primary border-primary/20">
                    {testimonial.results}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className={`text-center mt-16 ${isVisible ? "animate-fade-in-up animate-delay-800" : "opacity-0"}`}>
          <div className="bg-primary/5 rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-2xl font-bold">4.9/5</span>
            </div>
            <p className="text-lg text-muted-foreground mb-4">Basado en más de 150 reseñas de clientes satisfechos</p>
            <p className="text-sm text-muted-foreground">
              "Excelencia en consultoría empresarial" - Promedio de todas las reseñas
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
