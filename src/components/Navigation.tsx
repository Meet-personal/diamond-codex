"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Gem } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/fundamentals", label: "Fundamentals" },
  { href: "/four-cs", label: "The 4Cs" },
  { href: "/famous-diamonds", label: "Famous Diamonds" },
  { href: "/natural-vs-lab", label: "Natural vs Lab" },
  { href: "/ethics", label: "Ethics" },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group shrink-0">
            <Gem className="h-5 w-5 sm:h-6 sm:w-6 text-primary transition-transform group-hover:scale-110" />
            <span className="text-lg sm:text-xl font-bold font-serif bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              The Diamond Codex
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button variant="ghost" className="text-sm font-medium px-3 py-2">
                  {link.label}
                </Button>
              </Link>
            ))}
          </div>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent 
              side="right" 
              className="w-[280px] sm:w-[350px] p-0"
            >
              {/* Mobile Header */}
              <div className="flex items-center p-4 border-b">
                <Link href="/" className="flex items-center space-x-2" onClick={() => setIsOpen(false)}>
                  <Gem className="h-6 w-6 text-primary" />
                  <span className="text-xl font-bold font-serif">The Diamond Codex</span>
                </Link>
              </div>
              
              {/* Mobile Navigation Links with Animation */}
              <nav className="flex flex-col py-4">
                {navLinks.map((link, index) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center px-6 py-3 text-base font-medium transition-all duration-300 ease-out",
                      "hover:bg-accent hover:text-accent-foreground transform hover:translate-x-2",
                      "border-b border-border/40 last:border-b-0",
                      "opacity-0 translate-x-4",
                      isOpen && "opacity-100 translate-x-0"
                    )}
                    style={{
                      transitionDelay: isOpen ? `${index * 150}ms` : '0ms',
                      animationDelay: isOpen ? `${index * 150}ms` : '0ms'
                    }}
                  >
                    <span className="flex-1">{link.label}</span>
                  </Link>
                ))}
              </nav>
              
              {/* Mobile Footer with Animation */}
              <div 
                className={cn(
                  "absolute bottom-0 left-0 right-0 p-4 border-t bg-muted/30 transition-all duration-500 ease-out",
                  "opacity-0 translate-y-4",
                  isOpen && "opacity-100 translate-y-0"
                )}
                style={{
                  transitionDelay: isOpen ? `${navLinks.length * 150 + 200}ms` : '0ms'
                }}
              >
                <p className="text-xs text-muted-foreground text-center">
                  Free Diamond Education Platform
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}