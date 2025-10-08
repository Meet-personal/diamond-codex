"use client"

import Navigation from "@/components/Navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Lightbulb, Mountain, Sparkles, DollarSign, Leaf, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react"

const comparisonData = [
  {
    aspect: "Origin",
    natural: "Formed 1-3 billion years ago, 90-120 miles beneath Earth's surface under extreme heat and pressure",
    labGrown: "Created in controlled laboratory environment in 6-10 weeks using HPHT or CVD technology"
  },
  {
    aspect: "Chemical Composition",
    natural: "Pure carbon (C) in crystalline structure",
    labGrown: "Pure carbon (C) in crystalline structure"
  },
  {
    aspect: "Physical Properties",
    natural: "Hardness: 10 on Mohs scale, Refractive Index: 2.42, Density: 3.52 g/cm³",
    labGrown: "Hardness: 10 on Mohs scale, Refractive Index: 2.42, Density: 3.52 g/cm³"
  },
  {
    aspect: "Optical Properties",
    natural: "Brilliance, fire, and scintillation identical to lab-grown when cut to same standards",
    labGrown: "Brilliance, fire, and scintillation identical to natural when cut to same standards"
  },
  {
    aspect: "Price Range",
    natural: "Typically 40-60% more expensive than lab-grown equivalent",
    labGrown: "Typically 40-60% less expensive than natural equivalent"
  },
  {
    aspect: "Rarity",
    natural: "Naturally rare; finite supply",
    labGrown: "Can be produced on demand; theoretically unlimited supply"
  },
  {
    aspect: "Environmental Impact",
    natural: "Mining disrupts ecosystems, requires significant land and water resources, produces carbon emissions",
    labGrown: "Requires substantial energy (carbon footprint depends on energy source), minimal land disruption"
  },
  {
    aspect: "Resale Value",
    natural: "Generally retains value better; established resale market",
    labGrown: "Lower resale value; newer market with less historical data"
  },
  {
    aspect: "Certification",
    natural: "GIA, AGS, IGI reports state 'Natural Diamond'",
    labGrown: "GIA, IGI reports clearly state 'Laboratory-Grown Diamond'"
  },
  {
    aspect: "Detection",
    natural: "Requires specialized gemological equipment to definitively identify",
    labGrown: "Requires specialized gemological equipment to definitively identify"
  }
]

export default function NaturalVsLabPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge className="mb-4" variant="secondary">
              <Lightbulb className="mr-2 h-4 w-4" />
              Unbiased Comparison
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif">
              Natural vs Lab-Grown Diamonds
            </h1>
            <p className="text-xl text-muted-foreground">
              An objective, science-based comparison to help you understand the differences and 
              similarities between natural and laboratory-created diamonds.
            </p>
          </div>
        </div>
      </section>

      {/* Key Point: They're Both Real Diamonds */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="max-w-4xl mx-auto bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
            <CardHeader>
              <CardTitle className="text-2xl font-serif flex items-center">
                <CheckCircle className="h-6 w-6 mr-3 text-green-600 dark:text-green-400" />
                Important: Both Are Real Diamonds
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-muted-foreground leading-relaxed">
                Lab-grown diamonds are <strong>not</strong> "fake" diamonds, diamond simulants, or cubic zirconia. 
                They are genuine diamonds with identical chemical composition (pure carbon), crystal structure, 
                physical properties, and optical characteristics as natural diamonds.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The only difference is their origin: natural diamonds formed billions of years ago deep within the 
                Earth, while lab-grown diamonds are created in controlled environments over weeks using advanced technology.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Visual Comparison */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-12">Formation Comparison</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="overflow-hidden">
              <div className="relative h-64">
                <img
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/a23313d6-32a0-4bd2-8cba-5a8eae55fc35/generated_images/side-by-side-comparison-showing-natural--20406089-20251008145210.jpg"
                  alt="Natural diamond formation"
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-4 left-4" variant="secondary">
                  <Mountain className="mr-2 h-4 w-4" />
                  Natural
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="font-serif">Natural Diamonds</CardTitle>
                <CardDescription>Billions of years in the making</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-start">
                    <Clock className="h-5 w-5 mr-2 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Formation Time</p>
                      <p className="text-sm text-muted-foreground">1-3 billion years</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mountain className="h-5 w-5 mr-2 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Depth</p>
                      <p className="text-sm text-muted-foreground">90-120 miles below Earth's surface</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Sparkles className="h-5 w-5 mr-2 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Conditions</p>
                      <p className="text-sm text-muted-foreground">Temperature: ~2,000°F, Pressure: 725,000 psi</p>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground pt-3">
                  Natural diamonds are carried to the surface by volcanic eruptions through kimberlite pipes, 
                  where they are discovered and mined.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <div className="relative h-64">
                <img
                  src="https://v3b.fal.media/files/b/koala/A12gXfv5Meav1WUXYMPLl_output.png"
                  alt="Lab-grown diamond creation"
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-4 left-4" variant="secondary">
                  <Lightbulb className="mr-2 h-4 w-4" />
                  Lab-Grown
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="font-serif">Lab-Grown Diamonds</CardTitle>
                <CardDescription>Created in weeks using advanced technology</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-start">
                    <Clock className="h-5 w-5 mr-2 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Formation Time</p>
                      <p className="text-sm text-muted-foreground">6-10 weeks</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Lightbulb className="h-5 w-5 mr-2 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Method</p>
                      <p className="text-sm text-muted-foreground">HPHT or CVD in controlled lab</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Sparkles className="h-5 w-5 mr-2 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Conditions</p>
                      <p className="text-sm text-muted-foreground">Replicates natural formation conditions</p>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground pt-3">
                  Lab-grown diamonds replicate the natural formation process using advanced technology, 
                  creating chemically identical diamonds in a fraction of the time.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Creation Methods */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-12">Lab-Grown Creation Methods</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <div className="relative h-48">
                <img
                  src="https://v3b.fal.media/files/b/koala/A12gXfv5Meav1WUXYMPLl_output.png"
                  alt="HPHT process"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="font-serif">HPHT (High Pressure High Temperature)</CardTitle>
                <CardDescription>Mimics Earth's natural diamond formation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  HPHT recreates the extreme conditions found in Earth's mantle. A small diamond seed is 
                  placed in carbon material and subjected to pressures above 1.5 million psi and temperatures 
                  around 2,700°F (1,500°C).
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                    <span>Excellent for colored diamonds</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                    <span>Faster growth rate</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                    <span>First successful method (1950s)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <div className="relative h-48">
                <img
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/a23313d6-32a0-4bd2-8cba-5a8eae55fc35/generated_images/cvd-%28chemical-vapor-deposition%29-diam-8a3bbcca-20251008145223.jpg"
                  alt="CVD process"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="font-serif">CVD (Chemical Vapor Deposition)</CardTitle>
                <CardDescription>Modern, energy-efficient technique</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  CVD uses a sealed chamber filled with carbon-rich gas (typically methane). The gas is ionized 
                  into plasma using microwaves or lasers, breaking molecular bonds. Pure carbon atoms settle on 
                  the diamond seed, building up layers.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                    <span>Produces higher clarity diamonds</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                    <span>More control over final product</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                    <span>Preferred method for gem-quality stones</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Detailed Comparison Table */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-12">Comprehensive Comparison</h2>
          
          <Card className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-bold">Aspect</TableHead>
                  <TableHead className="font-bold">Natural Diamonds</TableHead>
                  <TableHead className="font-bold">Lab-Grown Diamonds</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparisonData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-semibold">{row.aspect}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{row.natural}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{row.labGrown}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      </section>

      {/* Key Differences Summary */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-12">Key Considerations</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <DollarSign className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Price & Value</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Lab-grown diamonds cost 40-60% less than natural diamonds of equivalent quality.
                </p>
                <p className="text-sm text-muted-foreground">
                  Natural diamonds generally retain resale value better due to rarity and established market.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Leaf className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Environmental Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Mining has significant land, water, and ecosystem impact. Lab creation requires substantial energy.
                </p>
                <p className="text-sm text-muted-foreground">
                  Environmental footprint depends on energy source and mining practices. Both industries improving.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Sparkles className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Emotional & Symbolic Value</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Natural diamonds carry billions of years of Earth's history and traditional romantic symbolism.
                </p>
                <p className="text-sm text-muted-foreground">
                  Lab-grown diamonds represent modern innovation and can offer ethical peace of mind.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How to Tell Them Apart */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-8">How to Identify Them</h2>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-serif flex items-center">
                <AlertCircle className="h-6 w-6 mr-3 text-primary" />
                Distinguishing Natural from Lab-Grown
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Natural and lab-grown diamonds are visually identical to the naked eye and even under standard 
                gemological microscopes. Only specialized equipment can definitively distinguish them.
              </p>
              
              <div className="space-y-3 pt-4">
                <div className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    <strong>Certification is Key:</strong> Reputable gemological laboratories (GIA, IGI, AGS) 
                    clearly state "Laboratory-Grown Diamond" on reports for lab-created stones.
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    <strong>Laser Inscription:</strong> Most lab-grown diamonds have microscopic laser inscriptions 
                    on the girdle stating "Lab Grown" or the lab's identifier.
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    <strong>Advanced Testing:</strong> Gemologists use spectroscopy, fluorescence patterns, and 
                    growth structure analysis to definitively identify lab-grown diamonds.
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    <strong>Consumer Protection:</strong> Reputable retailers must disclose if a diamond is lab-grown. 
                    It's illegal to sell lab-grown diamonds as natural without disclosure.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Making Your Choice */}
      <section className="py-16 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-8">Making Your Decision</h2>
          
          <Card>
            <CardContent className="pt-6 space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                There is no "right" or "wrong" choice between natural and lab-grown diamonds. Your decision 
                should be based on your personal values, budget, and what the diamond symbolizes to you.
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h3 className="font-semibold mb-2">Consider Natural If You Value:</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Geological rarity and Earth's ancient history</li>
                    <li>• Traditional symbolism and heritage</li>
                    <li>• Potential for resale value retention</li>
                    <li>• Investment potential</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h3 className="font-semibold mb-2">Consider Lab-Grown If You Value:</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Cost savings (larger stone for budget)</li>
                    <li>• Modern innovation and technology</li>
                    <li>• Reduced environmental concerns</li>
                    <li>• Guaranteed origin and ethical sourcing</li>
                  </ul>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground pt-4 text-center italic">
                Remember: Both are real diamonds with identical beauty, durability, and physical properties. 
                Choose what feels right for your situation.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

    </div>
  )
}