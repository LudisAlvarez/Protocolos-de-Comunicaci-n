"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Network, Globe, Layers, Cable, ChevronRight, Menu, X } from "lucide-react"

export default function ProtocolosPage() {
  const [activeSection, setActiveSection] = useState("intro")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  const sections = [
    { id: "intro", title: "Introducción", icon: Network },
    { id: "protocolos", title: "Protocolos de Comunicación", icon: Network },
    { id: "importancia", title: "Por Qué Importan", icon: Globe },
    { id: "modelos", title: "Modelos de Red", icon: Layers },
    { id: "medios", title: "Medios de Transmisión", icon: Cable },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const progress = (window.scrollY / totalHeight) * 100
      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    setMobileMenuOpen(false)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <div className="min-h-screen bg-background relative particle-effect">
      <div className="scroll-indicator" style={{ width: `${scrollProgress}%` }} />

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Network className="h-6 w-6 text-primary icon-glow float-animation" />
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Protocolos de Comunicación
            </h1>
          </div>

          {/* Mobile menu button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>

          {/* Desktop navigation */}
          <nav className="hidden md:flex gap-2">
            {sections.map((section) => (
              <Button
                key={section.id}
                variant={activeSection === section.id ? "default" : "ghost"}
                size="sm"
                onClick={() => scrollToSection(section.id)}
              >
                {section.title}
              </Button>
            ))}
          </nav>
        </div>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-background p-4">
            <nav className="flex flex-col gap-2">
              {sections.map((section) => (
                <Button
                  key={section.id}
                  variant={activeSection === section.id ? "default" : "ghost"}
                  className="justify-start"
                  onClick={() => scrollToSection(section.id)}
                >
                  <section.icon className="mr-2 h-4 w-4" />
                  {section.title}
                </Button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="container py-8 md:py-12 relative z-10">
        {/* Intro Section */}
        <section id="intro" className="mb-16 scroll-mt-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance gradient-text">
              Módulos 5 y 6: Protocolos de Comunicación
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
              Explora los fundamentos de las comunicaciones de red, estándares de Internet y los modelos que hacen
              posible la conectividad global.
            </p>
          </div>
        </section>

        {/* Protocolos de Comunicación */}
        <section id="protocolos" className="mb-16 scroll-mt-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-3 text-foreground">
            <Network className="h-10 w-10 text-primary icon-glow float-animation" />
            Protocolos de Comunicación
          </h2>

          <Card className="mb-6 gradient-card interactive-card">
            <CardHeader>
              <CardTitle>La Comunicación en Nuestra Vida</CardTitle>
              <CardDescription>Fundamentos de la comunicación efectiva</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="leading-relaxed">
                La comunicación en nuestra vida cotidiana tiene diferentes formas y existe en muchos entornos. Tenemos
                diferentes expectativas dependiendo de si estamos conversando por Internet o participando en una
                entrevista de trabajo. Cada situación tiene su comportamiento y estilo correspondiente.
              </p>
              <p className="leading-relaxed">
                Antes de comenzar a comunicarnos, establecemos reglas o acuerdos que rigen la conversación. Estos
                acuerdos incluyen lo siguiente:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-5 border-2 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20 transition-all hover:from-blue-500/20 hover:to-blue-500/10 hover:shadow-2xl hover:scale-105 hover:border-blue-500/40">
                  <h4 className="font-semibold mb-2 text-lg text-foreground">Un emisor y un receptor identificados</h4>
                </div>
                <div className="p-5 border-2 rounded-xl bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20 transition-all hover:from-green-500/20 hover:to-green-500/10 hover:shadow-2xl hover:scale-105 hover:border-green-500/40">
                  <h4 className="font-semibold mb-2 text-lg text-foreground">Método de comunicación acordado</h4>
                  <p className="text-sm text-muted-foreground">(en persona, teléfono, carta, fotografía)</p>
                </div>
                <div className="p-5 border-2 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5 border-purple-500/20 transition-all hover:from-purple-500/20 hover:to-purple-500/10 hover:shadow-2xl hover:scale-105 hover:border-purple-500/40">
                  <h4 className="font-semibold mb-2 text-lg text-foreground">Idioma y gramática común</h4>
                </div>
                <div className="p-5 border-2 rounded-xl bg-gradient-to-br from-orange-500/10 to-orange-500/5 border-orange-500/20 transition-all hover:from-orange-500/20 hover:to-orange-500/10 hover:shadow-2xl hover:scale-105 hover:border-orange-500/40">
                  <h4 className="font-semibold mb-2 text-lg text-foreground">Velocidad y momento de entrega</h4>
                </div>
                <div className="p-5 border-2 rounded-xl bg-gradient-to-br from-pink-500/10 to-pink-500/5 border-pink-500/20 md:col-span-2 transition-all hover:from-pink-500/20 hover:to-pink-500/10 hover:shadow-2xl hover:scale-105 hover:border-pink-500/40">
                  <h4 className="font-semibold mb-2 text-lg text-foreground">
                    Requisitos de confirmación o acuse de recibo
                  </h4>
                </div>
              </div>
              <p className="mt-4 leading-relaxed text-muted-foreground italic">
                Las técnicas utilizadas en las comunicaciones de red comparten estos fundamentos con las conversaciones
                humanas.
              </p>
            </CardContent>
          </Card>

          <Card className="interactive-card">
            <CardHeader>
              <CardTitle>Protocolos de Comunicación Humana</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 leading-relaxed">
                Estas reglas, o protocolos, deben respetarse para que el mensaje se envíe y comprenda correctamente.
                Algunos de los protocolos que rigen con éxito las comunicaciones humanas son:
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Por Qué Importan los Protocolos */}
        <section id="importancia" className="mb-16 scroll-mt-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-3 text-foreground">
            <Globe className="h-10 w-10 text-secondary icon-glow float-animation" style={{ animationDelay: "0.5s" }} />
            Por Qué Importan los Protocolos
          </h2>

          <Card className="mb-6 gradient-card interactive-card">
            <CardHeader>
              <CardTitle>Internet y Estándares</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="leading-relaxed">
                Con la creciente cantidad de nuevos dispositivos y nuevas tecnologías en línea, ¿cómo es posible manejar
                todos los cambios y continuar brindando servicios de manera confiable, tales como el correo electrónico?
                La respuesta son los <strong>estándares de Internet</strong>.
              </p>
              <div className="p-6 bg-gradient-to-r from-primary/20 to-secondary/20 border-l-4 border-primary rounded-xl shadow-2xl hover:shadow-primary/50 transition-all hover:scale-105">
                <p className="leading-relaxed font-medium text-foreground">
                  Un estándar es un conjunto de reglas que determina cómo se realiza algo. Los estándares de red e
                  Internet aseguran que todos los dispositivos que se conectan a la red implementen el mismo conjunto de
                  reglas o protocolos del mismo modo.
                </p>
              </div>
              <p className="leading-relaxed">
                Usando estándares, es posible que diferentes tipos de dispositivos se envíen información entre sí a
                través de Internet. Por ejemplo, el modo en que los dispositivos formatean, envían y reciben un correo
                electrónico se realiza de una manera estandarizada. Si una persona envía un correo electrónico a través
                de una computadora personal, otra persona puede utilizar un teléfono celular para recibir y leer ese
                correo siempre que el teléfono utilice los mismo estándares.
              </p>
            </CardContent>
          </Card>

          <Card className="interactive-card">
            <CardHeader>
              <CardTitle>Organizaciones de Estándares de Red</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="leading-relaxed">
                Un estándar de Internet es el resultado final de un ciclo completo de discusión, resolución de problemas
                y pruebas. Estos distintos estándares son desarrollados, publicados y mantenidos por diferentes
                organizaciones.
              </p>
              <div className="p-8 border-2 rounded-2xl bg-gradient-to-br from-muted/80 to-muted/40 border-primary/30 transition-all hover:border-primary/60 hover:shadow-2xl hover:scale-110">
                <h4 className="font-bold mb-4 text-xl text-blue-600 dark:text-blue-400">RFC - Request for Comments</h4>
                <p className="leading-relaxed text-foreground">
                  Cuando se propone un nuevo estándar, cada etapa del desarrollo y del proceso de aprobación es
                  registrada en un documento numerado de solicitud de comentarios (RFC, Request for Comments) para
                  seguir la evolución del estándar.
                </p>
              </div>
              <div className="p-8 border-2 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border-secondary/30 transition-all hover:border-secondary/60 hover:shadow-2xl hover:scale-110">
                <h4 className="font-bold mb-4 text-xl text-purple-600 dark:text-purple-400">
                  IETF - Internet Engineering Task Force
                </h4>
                <p className="leading-relaxed text-foreground">
                  Las RFC para los estándares de Internet son publicadas y administradas por el Grupo de Trabajo de
                  Ingeniería de Internet (Internet Engineering Task Force - IETF).
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Modelos de Red */}
        <section id="modelos" className="mb-16 scroll-mt-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-3 text-foreground">
            <Layers className="h-10 w-10 text-accent icon-glow float-animation" style={{ animationDelay: "1s" }} />
            Modelos de Red
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card className="interactive-card border-2 border-blue-500/30">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-600 dark:text-blue-400">Modelo TCP/IP</CardTitle>
                <CardDescription className="text-base">El modelo de Internet</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="layer-card p-4 bg-gradient-to-r from-blue-500/20 to-blue-600/20 border-2 border-blue-500/40 rounded-xl transition-all hover:from-blue-500/30 hover:to-blue-600/30 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/50">
                    <p className="font-bold text-blue-700 dark:text-blue-300 text-lg">Capa de Aplicación</p>
                  </div>
                  <div className="layer-card p-4 bg-gradient-to-r from-green-500/20 to-green-600/20 border-2 border-green-500/40 rounded-xl transition-all hover:from-green-500/30 hover:to-green-600/30 hover:scale-110 hover:shadow-2xl hover:shadow-green-500/50">
                    <p className="font-bold text-green-700 dark:text-green-300 text-lg">Capa de Transporte</p>
                  </div>
                  <div className="layer-card p-4 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 border-2 border-yellow-500/40 rounded-xl transition-all hover:from-yellow-500/30 hover:to-yellow-600/30 hover:scale-110 hover:shadow-2xl hover:shadow-yellow-500/50">
                    <p className="font-bold text-yellow-700 dark:text-yellow-300 text-lg">Capa de Internet</p>
                  </div>
                  <div className="layer-card p-4 bg-gradient-to-r from-red-500/20 to-red-600/20 border-2 border-red-500/40 rounded-xl transition-all hover:from-red-500/30 hover:to-red-600/30 hover:scale-110 hover:shadow-2xl hover:shadow-red-500/50">
                    <p className="font-bold text-red-700 dark:text-red-300 text-lg">Capa de Acceso a la Red</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="interactive-card border-2 border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-600 dark:text-purple-400">Modelo OSI</CardTitle>
                <CardDescription className="text-base">Modelo de referencia de 7 capas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="layer-card p-3 bg-gradient-to-r from-purple-500/20 to-purple-600/20 border-2 border-purple-500/40 rounded-xl transition-all hover:from-purple-500/30 hover:to-purple-600/30 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50">
                    <p className="font-bold text-purple-700 dark:text-purple-300">7. Aplicación</p>
                  </div>
                  <div className="layer-card p-3 bg-gradient-to-r from-purple-500/20 to-purple-600/20 border-2 border-purple-500/40 rounded-xl transition-all hover:from-purple-500/30 hover:to-purple-600/30 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50">
                    <p className="font-bold text-purple-700 dark:text-purple-300">6. Presentación</p>
                  </div>
                  <div className="layer-card p-3 bg-gradient-to-r from-purple-500/20 to-purple-600/20 border-2 border-purple-500/40 rounded-xl transition-all hover:from-purple-500/30 hover:to-purple-600/30 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50">
                    <p className="font-bold text-purple-700 dark:text-purple-300">5. Sesión</p>
                  </div>
                  <div className="layer-card p-3 bg-gradient-to-r from-green-500/20 to-green-600/20 border-2 border-green-500/40 rounded-xl transition-all hover:from-green-500/30 hover:to-green-600/30 hover:scale-110 hover:shadow-2xl hover:shadow-green-500/50">
                    <p className="font-bold text-green-700 dark:text-green-300">4. Transporte</p>
                  </div>
                  <div className="layer-card p-3 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 border-2 border-yellow-500/40 rounded-xl transition-all hover:from-yellow-500/30 hover:to-yellow-600/30 hover:scale-110 hover:shadow-2xl hover:shadow-yellow-500/50">
                    <p className="font-bold text-yellow-700 dark:text-yellow-300">3. Red</p>
                  </div>
                  <div className="layer-card p-3 bg-gradient-to-r from-red-500/20 to-red-600/20 border-2 border-red-500/40 rounded-xl transition-all hover:from-red-500/30 hover:to-red-600/30 hover:scale-110 hover:shadow-2xl hover:shadow-red-500/50">
                    <p className="font-bold text-red-700 dark:text-red-300">2. Enlace de Datos</p>
                  </div>
                  <div className="layer-card p-3 bg-gradient-to-r from-red-500/20 to-red-600/20 border-2 border-red-500/40 rounded-xl transition-all hover:from-red-500/30 hover:to-red-600/30 hover:scale-110 hover:shadow-2xl hover:shadow-red-500/50">
                    <p className="font-bold text-red-700 dark:text-red-300">1. Física</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="gradient-card interactive-card">
            <CardHeader>
              <CardTitle>Comparación del Modelo OSI y el Modelo TCP/IP</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="leading-relaxed">
                Debido a que TCP/IP es el conjunto de protocolos en uso para las comunicaciones por Internet, ¿por qué
                también necesitamos aprender el modelo OSI?
              </p>
              <p className="leading-relaxed">
                El modelo TCP/IP es un método para visualizar las interacciones de los diversos protocolos que conforman
                el conjunto de protocolos TCP/IP. No describe las funciones generales necesarias para todas las
                comunicaciones de red. Describe las funciones de red específicas de los protocolos en uso en el conjunto
                de protocolos TCP/IP.
              </p>

              <div className="space-y-3 mt-6">
                <h4 className="font-semibold text-lg text-foreground">Similitudes Clave:</h4>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <ChevronRight className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="leading-relaxed">
                      <strong>Capa 3 de OSI (Red)</strong> asigna directamente a la{" "}
                      <strong>Capa de Internet TCP/IP</strong>. Esta capa se utiliza para describir protocolos que
                      abordan y dirigen mensajes a través de una internetwork.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <ChevronRight className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="leading-relaxed">
                      <strong>Capa 4 de OSI (Transporte)</strong> asigna directamente a la{" "}
                      <strong>Capa de Transporte TCP/IP</strong>. Esta capa describe los servicios y las funciones
                      generales que proporcionan la entrega ordenada y confiable de datos entre los hosts de origen y de
                      destino.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <ChevronRight className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="leading-relaxed">
                      La <strong>Capa de Aplicación TCP/IP</strong> incluye un número de protocolos que proporciona
                      funcionalidad específica a una variedad de aplicaciones de usuario final. Las capas 5, 6 y 7 del
                      modelo OSI se utilizan como referencias para proveedores y desarrolladores de software de
                      aplicación.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-r from-muted to-muted/50 border-l-4 border-primary rounded-xl mt-6 shadow-2xl hover:shadow-primary/50 transition-all hover:scale-105">
                <p className="leading-relaxed font-medium text-foreground">
                  Tanto el modelo TCP/IP como el modelo OSI se utilizan comúnmente en la referencia a protocolos en
                  varias capas. Dado que el modelo OSI separa la capa de enlace de datos de la capa física, se suele
                  utilizan cuando se refiere a esas capas inferiores.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Medios de Transmisión */}
        <section id="medios" className="mb-16 scroll-mt-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-3 text-foreground">
            <Cable className="h-10 w-10 text-primary icon-glow float-animation" style={{ animationDelay: "1.5s" }} />
            Medios de Transmisión
          </h2>

          <Card className="mb-6 interactive-card">
            <CardHeader>
              <CardTitle>Tres Tipos de Medios</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="leading-relaxed">
                Los datos se transmiten a través de una red en los medios. El medio proporciona el canal por el cual
                viaja el mensaje desde el origen hasta el destino.
              </p>
              <p className="leading-relaxed">
                Las redes modernas utilizan principalmente tres tipos de medios para interconectar dispositivos:
              </p>

              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="p-8 border-2 rounded-2xl bg-gradient-to-br from-blue-500/15 to-blue-600/10 border-blue-500/30 transition-all hover:from-blue-500/25 hover:to-blue-600/20 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/50 hover:border-blue-500/50">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500/30 to-blue-600/30 flex items-center justify-center mb-6 float-animation shadow-lg">
                    <Cable className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h4 className="font-bold mb-3 text-xl text-blue-700 dark:text-blue-300">Hilos Metálicos</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Hilos metálicos dentro de cables - Los datos se codifican en impulsos eléctricos.
                  </p>
                </div>

                <div className="p-8 border-2 rounded-2xl bg-gradient-to-br from-green-500/15 to-green-600/10 border-green-500/30 transition-all hover:from-green-500/25 hover:to-green-600/20 hover:scale-110 hover:shadow-2xl hover:shadow-green-500/50 hover:border-green-500/50">
                  <div
                    className="h-16 w-16 rounded-2xl bg-gradient-to-br from-green-500/30 to-green-600/30 flex items-center justify-center mb-6 float-animation shadow-lg"
                    style={{ animationDelay: "0.5s" }}
                  >
                    <Cable className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </div>
                  <h4 className="font-bold mb-3 text-xl text-green-700 dark:text-green-300">Fibra Óptica</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Fibras de vidrio o plástico (cable de fibra óptica) - Los datos se codifican como pulsos de luz.
                  </p>
                </div>

                <div className="p-8 border-2 rounded-2xl bg-gradient-to-br from-purple-500/15 to-purple-600/10 border-purple-500/30 transition-all hover:from-purple-500/25 hover:to-purple-600/20 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50 hover:border-purple-500/50">
                  <div
                    className="h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-500/30 to-purple-600/30 flex items-center justify-center mb-6 float-animation shadow-lg"
                    style={{ animationDelay: "1s" }}
                  >
                    <Network className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h4 className="font-bold mb-3 text-xl text-purple-700 dark:text-purple-300">Inalámbrica</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Transmisión inalámbrica - Los datos se codifican a través de la modulación de frecuencias
                    específicas de ondas electromagnéticas.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="gradient-card interactive-card">
            <CardHeader>
              <CardTitle>Cables de Red Comunes</CardTitle>
              <CardDescription>Los tres cables de red más comunes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-8 border-2 rounded-2xl transition-all hover:shadow-2xl hover:scale-105 hover:bg-blue-500/10 border-blue-500/30 hover:border-blue-500/50 bg-gradient-to-r from-blue-500/5 to-transparent">
                  <h4 className="font-bold text-xl mb-4 text-blue-700 dark:text-blue-300">Cable Coaxial</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Cable con un conductor central rodeado por un aislante y una malla metálica. Utilizado
                    tradicionalmente en redes de cable y televisión.
                  </p>
                </div>

                <div className="p-8 border-2 rounded-2xl transition-all hover:shadow-2xl hover:scale-105 hover:bg-green-500/10 border-green-500/30 hover:border-green-500/50 bg-gradient-to-r from-green-500/5 to-transparent">
                  <h4 className="font-bold text-xl mb-4 text-green-700 dark:text-green-300">Cable de Par Trenzado</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    El tipo más común de cable de red. Consiste en pares de hilos de cobre trenzados para reducir la
                    interferencia electromagnética. Incluye categorías como Cat5e, Cat6 y Cat6a.
                  </p>
                </div>

                <div className="p-8 border-2 rounded-2xl transition-all hover:shadow-2xl hover:scale-105 hover:bg-purple-500/10 border-purple-500/30 hover:border-purple-500/50 bg-gradient-to-r from-purple-500/5 to-transparent">
                  <h4 className="font-bold text-xl mb-4 text-purple-700 dark:text-purple-300">Cable de Fibra Óptica</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Utiliza pulsos de luz para transmitir datos a través de fibras de vidrio o plástico. Ofrece las
                    velocidades más altas y mayor distancia de transmisión sin degradación de señal.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/50">
        <div className="container text-center text-muted-foreground">
          <p className="text-lg font-semibold mb-2">Módulos 5 y 6 - Protocolos de Comunicación y Redes</p>
          <p className="text-sm">Material educativo sobre fundamentos de redes</p>
        </div>
      </footer>
    </div>
  )
}
