"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from "react"
import { usePathname } from "next/navigation"
import DiamondLoader from "./DiamondLoader"

interface LoadingContextType {
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined)

export function useLoading() {
  const context = useContext(LoadingContext)
  if (context === undefined) {
    throw new Error('useLoading must be used within a LoadingProvider')
  }
  return context
}

interface LoadingProviderProps {
  children: ReactNode
}

export function LoadingProvider({ children }: LoadingProviderProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [showInitialLoader, setShowInitialLoader] = useState(true)
  const [isFirstRender, setIsFirstRender] = useState(true)
  const pathname = usePathname()

  // Handle initial loader on first visit
  useEffect(() => {
    const hasVisited = sessionStorage.getItem('diamond-codex-visited')
    
    if (!hasVisited && isFirstRender) {
      // First visit - show full loader
      setShowInitialLoader(true)
      const timer = setTimeout(() => {
        setShowInitialLoader(false)
        sessionStorage.setItem('diamond-codex-visited', 'true')
        setIsFirstRender(false)
      }, 3500)
      
      return () => clearTimeout(timer)
    } else {
      // Already visited or not first render - no initial loader
      setShowInitialLoader(false)
      setIsFirstRender(false)
    }
  }, [])

  // Show loader on route changes
  useEffect(() => {
    if (!isFirstRender && !showInitialLoader) {
      setIsLoading(true)
      const timer = setTimeout(() => {
        setIsLoading(false)
      }, 2000) // Show custom loading for navigation (shorter than initial)
      
      return () => clearTimeout(timer)
    }
  }, [pathname, isFirstRender, showInitialLoader])

  if (showInitialLoader) {
    return <DiamondLoader onLoadComplete={() => setShowInitialLoader(false)} />
  }

  if (isLoading) {
    return (
      <DiamondLoader onLoadComplete={() => setIsLoading(false)} />
    )
  }

  return (
    <LoadingContext.Provider value={{ isLoading, setIsLoading }}>
      {children}
    </LoadingContext.Provider>
  )
}