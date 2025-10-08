"use client"

import Navigation from "@/components/Navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { useState } from "react"
import { Sparkles, Eye, Palette, Scale, Ruler, Star, AlertCircle } from "lucide-react"

const cutGrades = [
  { grade: "Excellent", description: "Maximum brilliance and fire. Top 3% of diamond quality.", impact: "Reflects nearly all light that enters", value: 5 },
  { grade: "Very Good", description: "Exceptional brilliance. Top 15% of quality.", impact: "Reflects most light with excellent sparkle", value: 4 },
  { grade: "Good", description: "Reflects majority of light. Good value.", impact: "Noticeable brilliance with good performance", value: 3 },
  { grade: "Fair", description: "Some light escapes through sides and bottom.", impact: "Moderate brilliance, visible to the eye", value: 2 },
  { grade: "Poor", description: "Significant light loss. Not recommended.", impact: "Dull appearance with minimal sparkle", value: 1 },
]

const colorGrades = [
  { grade: "D-F", label: "Colorless", description: "No color detected. Extremely rare and valuable.", price: "Premium" },
  { grade: "G-J", label: "Near Colorless", description: "Slight traces of color only detectable by experts.", price: "Excellent Value" },
  { grade: "K-M", label: "Faint", description: "Noticeable color tint, especially in larger stones.", price: "Good Value" },
  { grade: "N-R", label: "Very Light", description: "Visible color tint even to untrained eye.", price: "Budget" },
  { grade: "S-Z", label: "Light", description: "Obvious yellow or brown tint.", price: "Budget" },
]

const clarityGrades = [
  { grade: "FL", name: "Flawless", description: "No inclusions or blemishes visible under 10x magnification. Extremely rare.", visibility: "None" },
  { grade: "IF", name: "Internally Flawless", description: "No inclusions, only minor surface blemishes under 10x magnification.", visibility: "None" },
  { grade: "VVS1-VVS2", name: "Very Very Slightly Included", description: "Minute inclusions extremely difficult to see under 10x magnification.", visibility: "Expert Only" },
  { grade: "VS1-VS2", name: "Very Slightly Included", description: "Minor inclusions visible under 10x magnification but not to naked eye.", visibility: "10x Magnification" },
  { grade: "SI1-SI2", name: "Slightly Included", description: "Noticeable inclusions under 10x magnification, may be visible to naked eye.", visibility: "May Be Visible" },
  { grade: "I1-I3", name: "Included", description: "Obvious inclusions that may affect transparency and brilliance.", visibility: "Visible" },
]

const caratSizes = [
  { carat: 0.5, diameter: "5.2mm", description: "Popular for delicate, everyday wear" },
  { carat: 0.75, diameter: "5.9mm", description: "Balanced size and value" },
  { carat: 1.0, diameter: "6.5mm", description: "Classic and traditional choice" },
  { carat: 1.5, diameter: "7.4mm", description: "Noticeably larger, substantial presence" },
  { carat: 2.0, diameter: "8.2mm", description: "Bold and impressive statement" },
  { carat: 3.0, diameter: "9.4mm", description: "Rare and luxurious" },
]

export default function FourCsPage() {
  const [selectedCut, setSelectedCut] = useState(5)
  const [selectedColor, setSelectedColor] = useState("D-F")
  const [selectedClarity, setSelectedClarity] = useState("FL")
  const [selectedCarat, setSelectedCarat] = useState(1.0)

  const currentCut = cutGrades.find(c => c.value === selectedCut) || cutGrades[0]
  const currentColor = colorGrades.find(c => c.grade === selectedColor) || colorGrades[0]
  const currentClarity = clarityGrades.find(c => c.grade === selectedClarity) || clarityGrades[0]
  const currentCaratInfo = caratSizes.find(c => c.carat === selectedCarat) || caratSizes[2]

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge className="mb-4" variant="secondary">
              <Star className="mr-2 h-4 w-4" />
              Diamond Quality Standards
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif">
              The 4Cs of Diamonds
            </h1>
            <p className="text-xl text-muted-foreground">
              Master the universal standards for evaluating diamond quality: Cut, Color, Clarity, and Carat Weight.
              Understanding these four characteristics empowers you to make informed decisions.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold font-serif text-center mb-8">What Are the 4Cs?</h2>
            <p className="text-lg text-muted-foreground text-center mb-12 leading-relaxed">
              The 4Cs—Cut, Color, Clarity, and Carat—are the global standard for assessing diamond quality. 
              Developed by the Gemological Institute of America (GIA), this system provides an objective 
              framework for evaluating any diamond, ensuring transparency and consistency worldwide.
            </p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="text-center">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-3">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle>Cut</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    How well a diamond is proportioned, symmetrical, and polished
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-3">
                    <Palette className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle>Color</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    The absence of color; colorless diamonds are most valuable
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-3">
                    <Eye className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle>Clarity</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    The absence of internal inclusions and external blemishes
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mx-auto mb-3">
                    <Scale className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle>Carat</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    The weight measurement; one carat equals 200 milligrams
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed 4Cs Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          
          <Tabs defaultValue="cut" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-12">
              <TabsTrigger value="cut" className="text-base">Cut</TabsTrigger>
              <TabsTrigger value="color" className="text-base">Color</TabsTrigger>
              <TabsTrigger value="clarity" className="text-base">Clarity</TabsTrigger>
              <TabsTrigger value="carat" className="text-base">Carat</TabsTrigger>
            </TabsList>

            {/* CUT TAB */}
            <TabsContent value="cut" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold font-serif mb-4 flex items-center justify-center">
                  <Sparkles className="h-8 w-8 mr-3 text-primary" />
                  Cut: The Most Important C
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  Cut is the only C directly influenced by human craftsmanship. A well-cut diamond will 
                  appear more brilliant and valuable than a poorly cut diamond of the same color, clarity, 
                  and carat weight. Cut determines how light travels through the diamond.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/a23313d6-32a0-4bd2-8cba-5a8eae55fc35/generated_images/educational-comparison-chart-showing-dif-1b6ca084-20251008142801.jpg"
                    alt="Diamond cut quality comparison"
                    className="w-full h-auto rounded-lg shadow-lg"
                  />
                  <p className="text-sm text-muted-foreground text-center mt-3">
                    Light performance across different cut grades
                  </p>
                </div>

                <div className="space-y-6">
                  <Card className="bg-primary/5 border-primary/20">
                    <CardHeader>
                      <CardTitle>Interactive Cut Grade Explorer</CardTitle>
                      <CardDescription>Adjust to see how cut grade affects diamond appearance</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Cut Grade:</span>
                          <Badge variant="secondary" className="text-base px-4 py-1">
                            {currentCut.grade}
                          </Badge>
                        </div>
                        <Slider
                          value={[selectedCut]}
                          onValueChange={(value) => setSelectedCut(value[0])}
                          min={1}
                          max={5}
                          step={1}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Poor</span>
                          <span>Fair</span>
                          <span>Good</span>
                          <span>Very Good</span>
                          <span>Excellent</span>
                        </div>
                      </div>

                      <Separator />

                      <div className="space-y-3">
                        <div className="flex items-start">
                          <AlertCircle className="h-5 w-5 mr-2 mt-0.5 text-primary flex-shrink-0" />
                          <div>
                            <p className="font-semibold mb-1">Description</p>
                            <p className="text-sm text-muted-foreground">{currentCut.description}</p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <Sparkles className="h-5 w-5 mr-2 mt-0.5 text-primary flex-shrink-0" />
                          <div>
                            <p className="font-semibold mb-1">Light Performance</p>
                            <p className="text-sm text-muted-foreground">{currentCut.impact}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">What Makes a Great Cut?</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-muted-foreground">
                      <p>
                        <strong>Proportions:</strong> The relationship between table size, crown angle, 
                        pavilion depth, and girdle thickness determines light return.
                      </p>
                      <p>
                        <strong>Symmetry:</strong> How precisely the facets align with each other. 
                        Perfect symmetry creates optimal light patterns.
                      </p>
                      <p>
                        <strong>Polish:</strong> The smoothness of the diamond's surface affects how 
                        light enters and exits the stone.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-muted/50">
                <CardHeader>
                  <CardTitle>The Science of Brilliance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    When light enters a well-cut diamond, it reflects internally from facet to facet and 
                    exits through the top (table and crown), creating the sparkle we see. This is called 
                    <strong> brilliance</strong>.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong>Fire</strong> is the dispersion of light into spectral colors (the rainbow effect). 
                    A well-cut diamond balances brilliance and fire perfectly.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong>Scintillation</strong> is the sparkle and pattern of light and dark areas when 
                    the diamond, light source, or observer moves. This creates the dynamic "life" in a diamond.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    In a poorly cut diamond, light "leaks" out through the bottom or sides instead of 
                    reflecting back through the top, resulting in a dull, lifeless appearance regardless 
                    of the diamond's color or clarity.
                  </p>
                </CardContent>
              </Card>

              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {cutGrades.map((cut) => (
                  <Card key={cut.grade} className={selectedCut === cut.value ? "border-primary ring-2 ring-primary" : ""}>
                    <CardHeader>
                      <CardTitle className="text-base">{cut.grade}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-xs text-muted-foreground">{cut.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* COLOR TAB */}
            <TabsContent value="color" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold font-serif mb-4 flex items-center justify-center">
                  <Palette className="h-8 w-8 mr-3 text-primary" />
                  Color: Grading the Absence of Color
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  For white diamonds, color grading evaluates the absence of color. The scale runs from 
                  D (colorless) to Z (light yellow or brown). The differences between grades are subtle 
                  but significantly affect value and appearance.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/a23313d6-32a0-4bd2-8cba-5a8eae55fc35/generated_images/diamond-color-grading-scale-from-d-%28co-3a234803-20251008142809.jpg"
                    alt="Diamond color grading scale"
                    className="w-full h-auto rounded-lg shadow-lg"
                  />
                  <p className="text-sm text-muted-foreground text-center mt-3">
                    GIA Color Grading Scale from D (Colorless) to Z (Light Color)
                  </p>
                </div>

                <div className="space-y-6">
                  <Card className="bg-primary/5 border-primary/20">
                    <CardHeader>
                      <CardTitle>Color Grade Selector</CardTitle>
                      <CardDescription>Explore different color grades and their characteristics</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-sm font-medium">Selected Grade:</span>
                          <Badge variant="secondary" className="text-base px-4 py-1">
                            {currentColor.grade}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                          {colorGrades.map((color) => (
                            <button
                              key={color.grade}
                              onClick={() => setSelectedColor(color.grade)}
                              className={`p-3 rounded-lg text-left transition-all ${
                                selectedColor === color.grade
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-muted hover:bg-muted/80"
                              }`}
                            >
                              <div className="font-semibold">{color.grade} - {color.label}</div>
                              <div className="text-xs opacity-90 mt-1">{color.price}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <Separator />

                      <div className="space-y-3">
                        <div>
                          <p className="font-semibold mb-2">Description</p>
                          <p className="text-sm text-muted-foreground">{currentColor.description}</p>
                        </div>
                        <div>
                          <p className="font-semibold mb-2">Value Category</p>
                          <Badge>{currentColor.price}</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Understanding Color Grading</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-muted-foreground">
                      <p>
                        Color grading is performed under controlled lighting conditions using master 
                        comparison stones. The process requires extensive training and expertise.
                      </p>
                      <p>
                        Most color differences are invisible to the untrained eye, especially once a 
                        diamond is set in jewelry. Many experts recommend G-I color grades for the best 
                        balance of quality and value.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-muted/50">
                <CardHeader>
                  <CardTitle>Beyond the D-Z Scale: Fancy Color Diamonds</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Diamonds that exhibit color beyond the Z grade are called <strong>fancy color diamonds</strong>. 
                    These include pink, blue, green, orange, and red diamonds. Unlike colorless diamonds, 
                    where less color is more valuable, fancy color diamonds are valued for the intensity 
                    and distribution of their color.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Fancy color diamonds are extremely rare and can be significantly more valuable than 
                    colorless diamonds. For example, blue and pink diamonds can sell for millions of dollars 
                    per carat. Red diamonds are the rarest of all.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Color in fancy diamonds is caused by trace elements (like boron for blue) or structural 
                    anomalies in the crystal lattice during formation.
                  </p>
                </CardContent>
              </Card>

              <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-6">
                <div className="flex items-start">
                  <AlertCircle className="h-6 w-6 mr-3 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Expert Tip: Color and Setting</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      The metal color of your jewelry setting can affect how diamond color appears. 
                      Yellow gold can make lower color grades (K-M) look more yellow, while white metals 
                      (platinum, white gold) showcase colorless grades beautifully but may emphasize 
                      slight color tints in lower grades.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* CLARITY TAB */}
            <TabsContent value="clarity" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold font-serif mb-4 flex items-center justify-center">
                  <Eye className="h-8 w-8 mr-3 text-primary" />
                  Clarity: Evaluating Nature's Fingerprints
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  Clarity refers to the presence of inclusions (internal characteristics) and blemishes 
                  (external characteristics). Since diamonds form under extreme conditions deep in the Earth, 
                  most contain unique birthmarks that make each diamond truly one-of-a-kind.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/a23313d6-32a0-4bd2-8cba-5a8eae55fc35/generated_images/diamond-clarity-chart-showing-different--49f11ad7-20251008142818.jpg"
                    alt="Diamond clarity grading chart"
                    className="w-full h-auto rounded-lg shadow-lg"
                  />
                  <p className="text-sm text-muted-foreground text-center mt-3">
                    Clarity characteristics under 10x magnification
                  </p>
                </div>

                <div className="space-y-6">
                  <Card className="bg-primary/5 border-primary/20">
                    <CardHeader>
                      <CardTitle>Clarity Grade Explorer</CardTitle>
                      <CardDescription>Select a clarity grade to learn more</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-sm font-medium">Selected Grade:</span>
                          <Badge variant="secondary" className="text-base px-4 py-1">
                            {currentClarity.grade}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                          {clarityGrades.map((clarity) => (
                            <button
                              key={clarity.grade}
                              onClick={() => setSelectedClarity(clarity.grade)}
                              className={`p-3 rounded-lg text-left transition-all ${
                                selectedClarity === clarity.grade
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-muted hover:bg-muted/80"
                              }`}
                            >
                              <div className="font-semibold">{clarity.grade} - {clarity.name}</div>
                              <div className="text-xs opacity-90 mt-1">Visibility: {clarity.visibility}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <Separator />

                      <div className="space-y-3">
                        <div>
                          <p className="font-semibold mb-2">Full Name</p>
                          <p className="text-sm text-muted-foreground">{currentClarity.name}</p>
                        </div>
                        <div>
                          <p className="font-semibold mb-2">Description</p>
                          <p className="text-sm text-muted-foreground">{currentClarity.description}</p>
                        </div>
                        <div>
                          <p className="font-semibold mb-2">Visibility</p>
                          <Badge variant="outline">{currentClarity.visibility}</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-muted/50">
                <CardHeader>
                  <CardTitle>Types of Clarity Characteristics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg">Inclusions (Internal)</h3>
                      <div className="space-y-3 text-sm text-muted-foreground">
                        <div>
                          <strong>Crystals:</strong> Mineral crystals trapped inside the diamond during formation
                        </div>
                        <div>
                          <strong>Feathers:</strong> Small fractures or breaks in the diamond
                        </div>
                        <div>
                          <strong>Clouds:</strong> Groups of tiny pinpoints that create a hazy appearance
                        </div>
                        <div>
                          <strong>Pinpoints:</strong> Tiny crystals too small to distinguish individually
                        </div>
                        <div>
                          <strong>Cavities:</strong> Gaps or holes left when surface-reaching crystals fall out
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg">Blemishes (External)</h3>
                      <div className="space-y-3 text-sm text-muted-foreground">
                        <div>
                          <strong>Scratches:</strong> Minor surface marks from wear or improper handling
                        </div>
                        <div>
                          <strong>Pits:</strong> Small surface openings that look like white dots
                        </div>
                        <div>
                          <strong>Chips:</strong> Damaged areas where a piece of the diamond broke off
                        </div>
                        <div>
                          <strong>Nicks:</strong> Small notches along facet junctions
                        </div>
                        <div>
                          <strong>Polish Lines:</strong> Fine parallel lines left by polishing process
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-6">
                <div className="flex items-start">
                  <AlertCircle className="h-6 w-6 mr-3 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">The "Eye-Clean" Standard</h3>
                    <p className="text-muted-foreground leading-relaxed mb-3">
                      Many experts recommend seeking "eye-clean" diamonds—those with no inclusions visible 
                      to the naked eye. This typically corresponds to VS2 or SI1 clarity grades, offering 
                      excellent value without compromising appearance.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      Remember: clarity characteristics are nature's fingerprints. Two diamonds will never 
                      have identical inclusions, making each stone unique. Unless inclusions affect durability 
                      or are visible without magnification, they don't impact the diamond's beauty.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* CARAT TAB */}
            <TabsContent value="carat" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold font-serif mb-4 flex items-center justify-center">
                  <Scale className="h-8 w-8 mr-3 text-primary" />
                  Carat: Understanding Diamond Weight
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  Carat is the measurement of a diamond's weight, not its size. One carat equals 200 milligrams 
                  or 0.2 grams. While carat weight affects price significantly, a diamond's appearance depends 
                  on cut quality and proportions, not just weight.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/a23313d6-32a0-4bd2-8cba-5a8eae55fc35/generated_images/diamond-carat-weight-size-comparison-cha-8b6d2e30-20251008142825.jpg"
                    alt="Diamond carat size comparison"
                    className="w-full h-auto rounded-lg shadow-lg"
                  />
                  <p className="text-sm text-muted-foreground text-center mt-3">
                    Visual size comparison of different carat weights (round brilliant cut)
                  </p>
                </div>

                <div className="space-y-6">
                  <Card className="bg-primary/5 border-primary/20">
                    <CardHeader>
                      <CardTitle>Carat Weight Explorer</CardTitle>
                      <CardDescription>Adjust to see different carat sizes</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Carat Weight:</span>
                          <Badge variant="secondary" className="text-lg px-4 py-1.5">
                            {selectedCarat} ct
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2">
                          {caratSizes.map((size) => (
                            <button
                              key={size.carat}
                              onClick={() => setSelectedCarat(size.carat)}
                              className={`p-3 rounded-lg text-center transition-all ${
                                selectedCarat === size.carat
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-muted hover:bg-muted/80"
                              }`}
                            >
                              <div className="font-bold text-lg">{size.carat}</div>
                              <div className="text-xs opacity-90">carat</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <Separator />

                      <div className="space-y-4">
                        <div className="bg-background rounded-lg p-4 border">
                          <div className="text-center">
                            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-4 border-primary/20 mb-3">
                              <Ruler className="h-12 w-12 text-primary" />
                            </div>
                            <p className="font-semibold text-2xl mb-1">{currentCaratInfo.diameter}</p>
                            <p className="text-sm text-muted-foreground">Approximate diameter</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground text-center">
                            {currentCaratInfo.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Carat Weight Facts</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-muted-foreground">
                      <p>
                        <strong>1 Carat = 200 milligrams</strong> (0.2 grams)
                      </p>
                      <p>
                        <strong>Points:</strong> Carat weight is divided into 100 points. A 0.75 carat 
                        diamond is also called a "75-point" diamond.
                      </p>
                      <p>
                        <strong>Price jumps:</strong> Prices increase dramatically at certain carat 
                        milestones (0.50, 0.75, 1.00, 1.50, 2.00 ct) due to psychological and market factors.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-muted/50">
                <CardHeader>
                  <CardTitle>Carat Weight vs. Size: What You Need to Know</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Two diamonds with the same carat weight can appear very different in size depending on 
                    their cut and shape. A shallow-cut diamond may have a larger diameter but less brilliance, 
                    while a deep-cut diamond may appear smaller but perform better optically.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong>Shape matters:</strong> Different shapes distribute weight differently. An oval 
                    or marquise diamond will appear larger than a round diamond of the same carat weight because 
                    more weight is visible from the top view.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong>The "spread" factor:</strong> Gemologists use diameter measurements to assess 
                    if a diamond's weight is well-distributed. A 1.00 carat round brilliant should measure 
                    approximately 6.4-6.5mm in diameter. Significant deviation indicates poor proportions.
                  </p>
                </CardContent>
              </Card>

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-6">
                <div className="flex items-start">
                  <AlertCircle className="h-6 w-6 mr-3 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Smart Shopping Tip: Just Below the Magic Numbers</h3>
                    <p className="text-muted-foreground leading-relaxed mb-3">
                      Consider purchasing a diamond slightly below popular carat weights (e.g., 0.90 ct instead 
                      of 1.00 ct, or 1.80 ct instead of 2.00 ct). The size difference is virtually imperceptible 
                      to the eye, but you can save 10-20% or more on price.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      A 0.95 carat diamond looks nearly identical to a 1.00 carat diamond but costs significantly 
                      less due to psychological pricing thresholds. Combined with smart choices in color and 
                      clarity, you can maximize value without sacrificing beauty.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <Card className="text-center">
                  <CardHeader>
                    <CardTitle className="text-base">Small but Mighty</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-primary mb-2">0.50 ct</p>
                    <p className="text-sm text-muted-foreground">Popular choice for delicate designs and stacking</p>
                  </CardContent>
                </Card>
                <Card className="text-center">
                  <CardHeader>
                    <CardTitle className="text-base">Classic Choice</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-primary mb-2">1.00 ct</p>
                    <p className="text-sm text-muted-foreground">Traditional engagement ring weight</p>
                  </CardContent>
                </Card>
                <Card className="text-center">
                  <CardHeader>
                    <CardTitle className="text-base">Statement Size</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-primary mb-2">2.00+ ct</p>
                    <p className="text-sm text-muted-foreground">Impressive presence and rarity</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

        </div>
      </section>

      {/* Summary Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold font-serif text-center mb-8">Putting It All Together</h2>
            <Card>
              <CardContent className="pt-6 space-y-4">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The 4Cs work together to determine a diamond's overall quality and value. There's no single 
                  "perfect" combination—the best diamond for you depends on your priorities and budget.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Many experts recommend prioritizing <strong>Cut</strong> first (for maximum brilliance), then 
                  finding the best balance of Color and Clarity that's eye-clean, and finally selecting a Carat 
                  weight that fits your budget and preferences.
                </p>
                <div className="bg-muted/50 rounded-lg p-6 mt-6">
                  <h3 className="font-semibold text-lg mb-4">The "Sweet Spot" for Value</h3>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-semibold mb-2">Maximum Value:</p>
                      <ul className="space-y-1 text-muted-foreground">
                        <li>• Cut: Excellent to Very Good</li>
                        <li>• Color: G - I</li>
                        <li>• Clarity: VS2 - SI1 (eye-clean)</li>
                        <li>• Carat: Just below popular weights</li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold mb-2">Premium Quality:</p>
                      <ul className="space-y-1 text-muted-foreground">
                        <li>• Cut: Excellent</li>
                        <li>• Color: D - F</li>
                        <li>• Clarity: VVS1 - VS1</li>
                        <li>• Carat: Your preference</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}