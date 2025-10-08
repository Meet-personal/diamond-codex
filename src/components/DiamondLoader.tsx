"use client"

import { useEffect, useState } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import * as THREE from "three"

function CrushingDiamond() {
  const [crushProgress, setCrushProgress] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setCrushProgress((prev) => {
          if (prev >= 1) {
            clearInterval(interval)
            return 1
          }
          return prev + 0.02
        })
      }, 30)
      return () => clearInterval(interval)
    }, 1500) // Wait 1.5s before crushing

    return () => clearTimeout(timer)
  }, [])

  // Create diamond geometry
  const diamondGeometry = new THREE.OctahedronGeometry(1, 0)
  
  // Calculate scale and position based on crush progress
  const scale = 1 - crushProgress * 0.8
  const posY = -crushProgress * 2
  const rotation = crushProgress * Math.PI * 2

  return (
    <mesh geometry={diamondGeometry} position={[0, posY, 0]} rotation={[rotation, rotation, 0]} scale={scale}>
      <meshPhysicalMaterial
        color="#ffffff"
        metalness={0.1}
        roughness={0.05}
        transparent
        opacity={1 - crushProgress * 0.5}
        clearcoat={1}
        clearcoatRoughness={0.1}
        transmission={0.9}
        ior={2.417}
        thickness={1}
      />
    </mesh>
  )
}

interface DiamondLoaderProps {
  onLoadComplete?: () => void
  quickMode?: boolean // Add quick mode for navigation
}

export default function DiamondLoader({ onLoadComplete, quickMode = false }: DiamondLoaderProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onLoadComplete?.()
    }, quickMode ? 800 : 3500) // Quick mode for navigation, full time for initial

    return () => clearTimeout(timer)
  }, [onLoadComplete, quickMode])

  return (
    <div className="fixed inset-0 z-50 bg-background flex items-center justify-center">
      <div className="w-full h-full max-w-md max-h-md">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          <spotLight position={[0, 10, 0]} intensity={0.8} />
          <CrushingDiamond />
        </Canvas>
      </div>
      {/* <div className="absolute bottom-20 text-center">
        <p className="text-lg font-serif animate-pulse">Loading The Diamond Codex...</p>
      </div> */}
    </div>
  )
}