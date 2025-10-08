"use client"

import Navigation from "@/components/Navigation"
import Diamond3DViewer from "@/components/Diamond3DViewer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Gem, BookOpen, Ruler, Crown, Lightbulb, Heart, ArrowRight } from "lucide-react"
import Link from "next/link"

const sections = [
  {
    title: "Diamond Fundamentals",
    description: "Explore the geological formation, chemical composition, and the journey from rough stone to polished gem.",
    icon: Gem,
    href: "/fundamentals",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    title: "The 4Cs",
    description: "Master Cut, Color, Clarity, and Carat—the universal standards for diamond evaluation and quality.",
    icon: Ruler,
    href: "/four-cs",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    title: "Famous Diamonds",
    description: "Discover the legendary diamonds that shaped history, from the Hope Diamond to the Koh-i-Noor.",
    icon: Crown,
    href: "/famous-diamonds",
    gradient: "from-amber-500 to-orange-500"
  },
  {
    title: "Natural vs Lab-Grown",
    description: "Compare natural and laboratory-created diamonds, understanding their differences and similarities.",
    icon: Lightbulb,
    href: "/natural-vs-lab",
    gradient: "from-green-500 to-emerald-500"
  },
  {
    title: "Ethics & Sustainability",
    description: "Learn about conflict-free diamonds, the Kimberley Process, and sustainable diamond sourcing.",
    icon: Heart,
    href: "/ethics",
    gradient: "from-red-500 to-rose-500"
  },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 flex items-center justify-center overflow-hidden bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="text-center space-y-6">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-serif tracking-tight">
                The Diamond Codex
              </h1>
              <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto">
                Your complete, unbiased guide to understanding diamonds—from geological wonders to ethical sourcing.
              </p>
            </div>

            {/* 3D Diamond Viewer */}
            <div className="max-w-4xl mx-auto">
              <Diamond3DViewer />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link href="/fundamentals">
                <Button size="lg" className="text-lg px-8">
                  Start Learning
                  <BookOpen className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/four-cs">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Explore the 4Cs
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold font-serif">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The Diamond Codex provides free, accessible, and unbiased information about diamonds to everyone—
              from curious students to informed buyers. We believe transparency, education, and ethical considerations 
              should guide every diamond journey.
            </p>
          </div>
        </div>
      </section>

      {/* Sections Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold font-serif mb-4">Explore the Codex</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dive deep into every facet of diamond knowledge with our comprehensive educational sections.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {sections.map((section, index) => {
              const Icon = section.icon
              return (
                <Link key={section.href} href={section.href}>
                  <Card className="h-full transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer group">
                    <CardHeader>
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${section.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-2xl font-serif">{section.title}</CardTitle>
                      <CardDescription className="text-base">
                        {section.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center text-primary font-medium group-hover:translate-x-2 transition-transform">
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold font-serif">Begin Your Diamond Journey</h2>
            <p className="text-lg text-muted-foreground">
              Whether you're a student, researcher, or someone considering a diamond purchase, 
              The Diamond Codex empowers you with knowledge and transparency.
            </p>
            <Link href="/fundamentals">
              <Button size="lg" className="text-lg px-8">
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2">
              <Gem className="h-5 w-5 text-primary" />
              <span className="font-serif font-bold">The Diamond Codex</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Free, unbiased diamond education for everyone. © 2025 Built by{" "}
              <a 
                href="https://myportfolio-infos.netlify.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                Meet Kinkhabwala
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}