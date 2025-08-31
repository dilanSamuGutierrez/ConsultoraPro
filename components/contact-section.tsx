"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Calendar, Linkedin, Twitter } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function ContactSection() {
  const { ref, isVisible } = useScrollAnimation()

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "consultor@ejemplo.com",
      description: "Respuesta en menos de 24 horas",
      color: "text-primary",
    },
    {
      icon: Phone,
      title: "Teléfono",
      value: "+1 (555) 123-4567",
      description: "Lun - Vie, 9:00 AM - 6:00 PM",
      color: "text-secondary",
    },
    {
      icon: MapPin,
      title: "Ubicación",
      value: "Ciudad de México, México",
      description: "Consultas presenciales disponibles",
      color: "text-accent",
    },
    {
      icon: Clock,
      title: "Horario",
      value: "9:00 AM - 6:00 PM",
      description: "Zona horaria: GMT-6",
      color: "text-chart-1",
    },
  ]

  const services = [
    "Consulta inicial gratuita (30 min)",
    "Auditoría empresarial completa",
    "Estrategia de marketing digital",
    "Plan de crecimiento personalizado",
    "Análisis de competencia",
    "Optimización de procesos",
  ]

  return (
    <section id="contacto" ref={ref} className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/placeholder.svg?height=800&width=1920"
          alt="Oficina de consultoría"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/90 to-background/95"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <Badge variant="secondary" className="mb-4">
            Contacto
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">
            ¿Listo para
            <span className="text-primary"> Transformar</span> tu Negocio?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Agenda una consulta gratuita y descubre cómo puedo ayudarte a alcanzar tus objetivos empresariales con
            estrategias personalizadas.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className={`lg:col-span-2 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
            <Card className="shadow-2xl">
              <CardHeader>
                <CardTitle className="text-2xl">Solicita tu Consulta Gratuita</CardTitle>
                <p className="text-muted-foreground">
                  Completa el formulario y te contactaré en menos de 24 horas para agendar tu sesión.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Nombre *</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="Tu nombre completo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Empresa</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="Nombre de tu empresa"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Teléfono</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Tipo de Consultoría *</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary focus:border-transparent transition-all">
                    <option value="">Selecciona una opción</option>
                    <option value="estrategia">Estrategia de Crecimiento</option>
                    <option value="marketing">Marketing Digital</option>
                    <option value="analisis">Análisis de Datos</option>
                    <option value="consultoria">Consultoría Estratégica</option>
                    <option value="transformacion">Transformación Digital</option>
                    <option value="auditoria">Auditoría Empresarial</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Cuéntame sobre tu proyecto *</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                    placeholder="Describe tu situación actual, objetivos y cómo puedo ayudarte..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Presupuesto estimado</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary focus:border-transparent transition-all">
                    <option value="">Selecciona un rango</option>
                    <option value="1000-2500">$1,000 - $2,500</option>
                    <option value="2500-5000">$2,500 - $5,000</option>
                    <option value="5000-10000">$5,000 - $10,000</option>
                    <option value="10000+">$10,000+</option>
                  </select>
                </div>

                <Button size="lg" className="w-full bg-primary hover:bg-primary/90 group">
                  <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  Enviar Solicitud
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Al enviar este formulario, aceptas que te contacte para discutir tu proyecto. Tu información está
                  protegida y no será compartida con terceros.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info & Services */}
          <div className={`space-y-6 ${isVisible ? "animate-slide-in-right animate-delay-200" : "opacity-0"}`}>
            {/* Contact Methods */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl">Información de Contacto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactMethods.map((method, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <method.icon className={`h-5 w-5 ${method.color} mt-1`} />
                    <div className="flex-1">
                      <div className="font-medium">{method.title}</div>
                      <div className="text-sm font-semibold">{method.value}</div>
                      <div className="text-xs text-muted-foreground">{method.description}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl">Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start group bg-transparent">
                  <MessageSquare className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                  Chat en WhatsApp
                </Button>
                <Button variant="outline" className="w-full justify-start group bg-transparent">
                  <Calendar className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                  Agendar Videollamada
                </Button>
                <Button variant="outline" className="w-full justify-start group bg-transparent">
                  <Linkedin className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                  Conectar en LinkedIn
                </Button>
                <Button variant="outline" className="w-full justify-start group bg-transparent">
                  <Twitter className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                  Seguir en Twitter
                </Button>
              </CardContent>
            </Card>

            {/* Services Included */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl">Consulta Gratuita Incluye:</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {services.map((service, index) => (
                    <li key={index} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {service}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className={`text-center mt-16 ${isVisible ? "animate-fade-in-up animate-delay-600" : "opacity-0"}`}>
          <div className="bg-primary/5 rounded-2xl p-8 max-w-4xl mx-auto border border-primary/10">
            <h3 className="text-2xl font-bold mb-4">¿Prefieres una llamada directa?</h3>
            <p className="text-muted-foreground mb-6">
              Si tienes prisa o prefieres hablar directamente, puedes llamarme ahora. Estoy disponible de lunes a
              viernes de 9:00 AM a 6:00 PM.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <Phone className="mr-2 h-5 w-5" />
                Llamar Ahora
              </Button>
              <Button size="lg" variant="outline">
                <Calendar className="mr-2 h-5 w-5" />
                Agendar Llamada
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
