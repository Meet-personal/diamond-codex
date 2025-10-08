"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { useState, useRef } from "react"
import * as THREE from "three"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface DiamondProps {
  cutType: string
}

function Diamond3D({ cutType }: DiamondProps) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005
    }
  })

  // Different geometries for different diamond cuts
  const getGeometry = () => {
    switch (cutType) {
      case "round":
        return new THREE.OctahedronGeometry(1.5, 0)
      case "princess":
        return new THREE.BoxGeometry(2, 2, 1.5)
      case "emerald":
        return new THREE.BoxGeometry(2, 2.5, 1.2)
      case "oval":
        return new THREE.SphereGeometry(1.3, 32, 16).scale(1, 1.3, 0.8)
      case "pear":
        return new THREE.SphereGeometry(1.2, 32, 16).scale(0.8, 1.4, 0.8)
      case "cushion":
        return new THREE.BoxGeometry(2, 2, 1.5, 2, 2, 2)
      case "marquise":
        return new THREE.SphereGeometry(1.5, 32, 16).scale(0.6, 1.5, 0.8)
      case "heart":
        const heartShape = new THREE.Shape()
        heartShape.moveTo(0, 0.5)
        heartShape.bezierCurveTo(0, 0.8, -0.5, 0.8, -0.5, 0.5)
        heartShape.bezierCurveTo(-0.5, 0.2, -0.3, 0, 0, -0.8)
        heartShape.bezierCurveTo(0.3, 0, 0.5, 0.2, 0.5, 0.5)
        heartShape.bezierCurveTo(0.5, 0.8, 0, 0.8, 0, 0.5)
        const extrudeSettings = { depth: 0.5, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.1 }
        return new THREE.ExtrudeGeometry(heartShape, extrudeSettings).scale(2, 2, 2)
      default:
        return new THREE.OctahedronGeometry(1.5, 0)
    }
  }

  return (
    <mesh ref={meshRef} geometry={getGeometry()}>
      <meshPhysicalMaterial
        color="#ffffff"
        metalness={0.1}
        roughness={0.05}
        clearcoat={1}
        clearcoatRoughness={0.1}
        transmission={0.95}
        ior={2.417}
        thickness={1.5}
        envMapIntensity={1.5}
      />
    </mesh>
  )
}

const diamondTypes = [
  { id: "round", name: "Round Brilliant", description: "Most popular and brilliant cut" },
  { id: "princess", name: "Princess Cut", description: "Square shape with brilliant facets" },
  { id: "emerald", name: "Emerald Cut", description: "Rectangular with step-cut facets" },
  { id: "oval", name: "Oval Cut", description: "Elongated brilliant cut" },
  { id: "pear", name: "Pear Shape", description: "Teardrop shape combining round and marquise" },
  { id: "cushion", name: "Cushion Cut", description: "Square with rounded corners" },
  { id: "marquise", name: "Marquise Cut", description: "Elongated with pointed ends" },
  { id: "heart", name: "Heart Shape", description: "Romantic heart-shaped cut" },
]

export default function Diamond3DViewer() {
  const [selectedCut, setSelectedCut] = useState("round")

  return (
    <div className="w-full">
      <Card className="border-2">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-serif">Interactive 3D Diamond Viewer</CardTitle>
          <CardDescription>
            Explore different diamond cuts in 3D. Drag to rotate, scroll to zoom.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* 3D Viewer */}
          <div className="w-full h-[400px] bg-gradient-to-br from-slate-950 to-slate-900 rounded-lg overflow-hidden border border-border">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
              <color attach="background" args={["#0f172a"]} />
              {/* Enhanced lighting setup for diamond rendering */}
              <ambientLight intensity={0.4} />
              <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
              <directionalLight position={[-10, -10, -5]} intensity={0.8} />
              <pointLight position={[5, 5, 5]} intensity={0.6} />
              <pointLight position={[-5, -5, -5]} intensity={0.4} />
              <spotLight position={[0, 10, 0]} intensity={1} angle={0.6} penumbra={1} />
              <spotLight position={[0, -10, 0]} intensity={0.6} angle={0.6} penumbra={1} />
              <Diamond3D cutType={selectedCut} />
              <OrbitControls 
                enablePan={false} 
                minDistance={3} 
                maxDistance={8}
                autoRotate={false}
              />
            </Canvas>
          </div>

          {/* Current Selection */}
          <div className="text-center space-y-2">
            <Badge variant="secondary" className="text-base px-4 py-1">
              {diamondTypes.find(d => d.id === selectedCut)?.name}
            </Badge>
            <p className="text-sm text-muted-foreground">
              {diamondTypes.find(d => d.id === selectedCut)?.description}
            </p>
          </div>

          {/* Diamond Type Selector */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-center">Select Diamond Cut</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {diamondTypes.map((type) => (
                <Button
                  key={type.id}
                  variant={selectedCut === type.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCut(type.id)}
                  className="text-xs h-auto py-2 px-3"
                >
                  {type.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-muted/50 rounded-lg p-4 text-center text-sm text-muted-foreground">
            <p><strong>Tip:</strong> Drag to rotate • Scroll to zoom • Click different cuts to explore</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}