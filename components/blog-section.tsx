"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight, TrendingUp } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function BlogSection() {
  const { ref, isVisible } = useScrollAnimation()

  const blogPosts = [
    {
      title: "5 Estrategias de Marketing Digital que Transformarán tu Negocio en 2024",
      excerpt:
        "Descubre las tendencias más efectivas del marketing digital y cómo implementarlas para maximizar tu ROI y alcanzar nuevos clientes.",
      image: "/digital-marketing-strategy-dashboard-with-analytic.png",
      category: "Marketing Digital",
      date: "15 Mar 2024",
      readTime: "8 min",
      featured: true,
    },
    {
      title: "Cómo Optimizar tus Procesos Empresariales para Aumentar la Productividad",
      excerpt:
        "Guía completa para identificar cuellos de botella y implementar mejoras que incrementen la eficiencia operativa de tu empresa.",
      image: "/business-process-optimization-workflow-diagram.png",
      category: "Optimización",
      date: "12 Mar 2024",
      readTime: "6 min",
      featured: false,
    },
    {
      title: "Transformación Digital: Por Dónde Empezar y Cómo Evitar Errores Comunes",
      excerpt:
        "Roadmap práctico para liderar la transformación digital en tu organización sin comprometer la operación actual.",
      image: "/digital-transformation-technology-integration-in-m.png",
      category: "Transformación Digital",
      date: "10 Mar 2024",
      readTime: "10 min",
      featured: false,
    },
    {
      title: "Análisis de Datos: Convierte Información en Decisiones Estratégicas",
      excerpt:
        "Aprende a implementar un sistema de business intelligence que te permita tomar decisiones basadas en datos reales.",
      image: "/business-intelligence-dashboard-with-data-analytic.png",
      category: "Análisis de Datos",
      date: "8 Mar 2024",
      readTime: "7 min",
      featured: false,
    },
    {
      title: "Growth Hacking para Startups: Técnicas Probadas para Escalar Rápidamente",
      excerpt:
        "Estrategias de crecimiento acelerado utilizadas por las startups más exitosas del mundo para alcanzar el product-market fit.",
      image: "/startup-growth-hacking-metrics-and-scaling-strateg.png",
      category: "Growth Hacking",
      date: "5 Mar 2024",
      readTime: "9 min",
      featured: false,
    },
    {
      title: "ROI en Marketing: Cómo Medir y Maximizar el Retorno de tu Inversión",
      excerpt:
        "Framework completo para calcular, analizar y optimizar el retorno de inversión de todas tus campañas de marketing.",
      image: "/placeholder.svg?height=250&width=400",
      category: "ROI & Métricas",
      date: "3 Mar 2024",
      readTime: "5 min",
      featured: false,
    },
  ]

  const categories = [
    "Todos",
    "Marketing Digital",
    "Optimización",
    "Transformación Digital",
    "Análisis de Datos",
    "Growth Hacking",
    "ROI & Métricas",
  ]

  return (
    <section id="blog" ref={ref} className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <Badge variant="secondary" className="mb-4">
            Blog & Recursos
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Insights y<span className="text-primary"> Estrategias</span> Actuales
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Mantente al día con las últimas tendencias, estrategias y mejores prácticas en consultoría empresarial y
            marketing digital.
          </p>
        </div>

        {/* Categories Filter */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-12 ${isVisible ? "animate-fade-in-up animate-delay-200" : "opacity-0"}`}
        >
          {categories.map((category, index) => (
            <Button
              key={category}
              variant={index === 0 ? "default" : "outline"}
              size="sm"
              className={
                index === 0 ? "bg-primary hover:bg-primary/90" : "hover:bg-primary hover:text-primary-foreground"
              }
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Featured Post */}
        <div className={`mb-12 ${isVisible ? "animate-fade-in-up animate-delay-300" : "opacity-0"}`}>
          <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 group">
            <CardContent className="p-0">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative overflow-hidden">
                  <img
                    src={blogPosts[0].image || "/placeholder.svg"}
                    alt={blogPosts[0].title}
                    className="w-full h-full object-cover min-h-[300px] group-hover:scale-105 transition-transform duration-500"
                  />
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Destacado
                  </Badge>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="space-y-4">
                    <Badge variant="outline">{blogPosts[0].category}</Badge>
                    <h3 className="text-2xl lg:text-3xl font-bold text-balance group-hover:text-primary transition-colors">
                      {blogPosts[0].title}
                    </h3>
                    <p className="text-muted-foreground text-pretty">{blogPosts[0].excerpt}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{blogPosts[0].date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{blogPosts[0].readTime} lectura</span>
                      </div>
                    </div>
                    <Button className="group w-fit">
                      Leer Artículo
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Regular Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(1).map((post, index) => (
            <Card
              key={index}
              className={`group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden ${
                isVisible ? `animate-scale-in animate-delay-${400 + index * 100}` : "opacity-0"
              }`}
            >
              <CardHeader className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <Badge className="absolute top-3 left-3" variant="secondary">
                    {post.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-balance group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground text-pretty line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full group bg-transparent">
                    Leer Más
                    <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className={`text-center mt-16 ${isVisible ? "animate-fade-in-up animate-delay-800" : "opacity-0"}`}>
          <div className="bg-card rounded-2xl p-8 max-w-2xl mx-auto border">
            <h3 className="text-2xl font-bold mb-4">¿Quieres más contenido exclusivo?</h3>
            <p className="text-muted-foreground mb-6">
              Suscríbete a nuestro newsletter y recibe estrategias, casos de estudio y recursos directamente en tu
              bandeja de entrada.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-4 py-2 rounded-lg border border-input bg-background"
              />
              <Button className="bg-primary hover:bg-primary/90">Suscribirse</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
