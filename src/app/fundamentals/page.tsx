import Navigation from "@/components/Navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Atom, Mountain, Sparkles, ArrowRight } from "lucide-react"

export default function FundamentalsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge className="mb-4" variant="secondary">
              <Atom className="mr-2 h-4 w-4" />
              The Science of Diamonds
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif">
              Diamond Fundamentals
            </h1>
            <p className="text-xl text-muted-foreground">
              Discover the fascinating science, geology, and journey of Earth's hardest natural material—
              from carbon atoms to brilliant gemstones.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          
          {/* What is a Diamond */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold font-serif mb-6">What is a Diamond?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  A diamond is a solid form of pure carbon with atoms arranged in a crystal structure called 
                  diamond cubic. This unique arrangement gives diamonds their exceptional hardness—making them 
                  the hardest known natural material on Earth.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Each carbon atom in a diamond is covalently bonded to four other carbon atoms in a tetrahedral 
                  arrangement, creating an incredibly strong three-dimensional network. This atomic structure is 
                  what makes diamonds so durable and gives them their remarkable optical properties.
                </p>
                <div className="bg-muted/50 rounded-lg p-6 space-y-2">
                  <h3 className="font-semibold text-lg">Key Facts</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start">
                      <ArrowRight className="h-5 w-5 mr-2 mt-0.5 text-primary flex-shrink-0" />
                      <span><strong>Chemical Formula:</strong> C (pure carbon)</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="h-5 w-5 mr-2 mt-0.5 text-primary flex-shrink-0" />
                      <span><strong>Hardness:</strong> 10 on Mohs scale (hardest natural material)</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="h-5 w-5 mr-2 mt-0.5 text-primary flex-shrink-0" />
                      <span><strong>Crystal Structure:</strong> Diamond cubic (face-centered cubic)</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="h-5 w-5 mr-2 mt-0.5 text-primary flex-shrink-0" />
                      <span><strong>Refractive Index:</strong> 2.417 (exceptional light dispersion)</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/a23313d6-32a0-4bd2-8cba-5a8eae55fc35/generated_images/scientific-diagram-showing-diamond-cryst-41c28e49-20251008142543.jpg"
                  alt="Diamond crystal structure"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
                <p className="text-sm text-muted-foreground text-center mt-3">
                  Diamond's tetrahedral crystal lattice structure
                </p>
              </div>
            </div>
          </div>

          <Separator className="my-16" />

          {/* Geological Formation */}
          <div className="mb-16">
            <div className="flex items-center mb-6">
              <Mountain className="h-8 w-8 text-primary mr-3" />
              <h2 className="text-3xl font-bold font-serif">Geological Formation</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="relative order-2 md:order-1">
                <img
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/a23313d6-32a0-4bd2-8cba-5a8eae55fc35/generated_images/geological-cross-section-illustration-sh-89f520b0-20251008142553.jpg"
                  alt="Earth's geological layers showing diamond formation"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
                <p className="text-sm text-muted-foreground text-center mt-3">
                  Diamond formation zone in Earth's mantle
                </p>
              </div>
              <div className="space-y-4 order-1 md:order-2">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Natural diamonds form deep within the Earth's mantle, approximately 90 to 150 miles 
                  (140-240 km) below the surface. The extreme conditions required for diamond formation 
                  are found only at these depths.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  This process requires billions of years and very specific conditions. Most natural 
                  diamonds we see today were formed between 1 and 3.5 billion years ago, when Earth's 
                  mantle was hotter than it is today.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Temperature</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary mb-2">900-1300°C</p>
                  <p className="text-sm text-muted-foreground">
                    Extreme heat required for carbon crystallization
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Pressure</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary mb-2">45-60 kbar</p>
                  <p className="text-sm text-muted-foreground">
                    Approximately 725,000 pounds per square inch
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Depth</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary mb-2">90-150 mi</p>
                  <p className="text-sm text-muted-foreground">
                    Deep within the Earth's upper mantle
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary mb-2">1-3.5 billion</p>
                  <p className="text-sm text-muted-foreground">
                    Years for natural diamond formation
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-8 bg-muted/30">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Sparkles className="h-5 w-5 mr-2 text-primary" />
                  How Do Diamonds Reach the Surface?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Diamonds are brought to the Earth's surface through volcanic eruptions. Deep volcanic 
                  events create <strong>kimberlite pipes</strong>—narrow, carrot-shaped formations that 
                  shoot from the mantle to the surface at incredible speeds.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  These violent eruptions can reach speeds of up to 400 km/h, transporting diamonds and 
                  other mantle materials to the surface in a matter of hours. The rapid ascent prevents 
                  diamonds from converting back to graphite (the stable form of carbon at lower pressures).
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Once at the surface, diamonds are found in kimberlite or lamproite rock formations, or 
                  in alluvial deposits where they've been transported by rivers and erosion over millions 
                  of years.
                </p>
              </CardContent>
            </Card>
          </div>

          <Separator className="my-16" />

          {/* Rough to Polished Journey */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold font-serif mb-6">From Rough to Polished</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              The transformation of a rough diamond into a brilliant gemstone is an intricate process 
              combining art, science, and centuries of expertise. This journey involves multiple stages, 
              each requiring skill and precision.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/a23313d6-32a0-4bd2-8cba-5a8eae55fc35/generated_images/rough-uncut-diamond-in-natural-form-next-c8f86695-20251008142603.jpg"
                alt="Rough and polished diamond comparison"
                className="w-full h-auto rounded-lg shadow-lg"
              />
              <div className="flex items-center">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  A rough diamond may look unimpressive—often appearing like a piece of broken glass or 
                  cloudy crystal. The skilled diamond cutter must evaluate the rough stone's potential, 
                  considering its size, shape, clarity, and internal structure to determine the best way 
                  to maximize its beauty and value.
                </p>
              </div>
            </div>

            <Tabs defaultValue="planning" className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5">
                <TabsTrigger value="planning">Planning</TabsTrigger>
                <TabsTrigger value="cleaving">Cleaving</TabsTrigger>
                <TabsTrigger value="bruting">Bruting</TabsTrigger>
                <TabsTrigger value="polishing">Polishing</TabsTrigger>
                <TabsTrigger value="inspection">Inspection</TabsTrigger>
              </TabsList>

              <TabsContent value="planning" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>1. Planning & Analysis</CardTitle>
                    <CardDescription>Mapping the diamond's potential</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-muted-foreground leading-relaxed">
                      Master cutters examine the rough diamond using specialized equipment including 
                      magnification and advanced scanning technology. They map internal inclusions, 
                      natural planes, and crystal orientation.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      The goal is to determine how to cut the diamond to maximize yield, beauty, and 
                      value. Sometimes a single large diamond may be split into multiple smaller stones 
                      if inclusions or structural weaknesses are present.
                    </p>
                    <div className="bg-muted/50 rounded-lg p-4 mt-4">
                      <p className="text-sm">
                        <strong>Modern Technology:</strong> Computer modeling and 3D scanning now assist 
                        in planning, allowing cutters to visualize multiple cutting scenarios before 
                        making the first cut.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="cleaving" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>2. Cleaving or Sawing</CardTitle>
                    <CardDescription>Dividing the rough stone</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-muted-foreground leading-relaxed">
                      <strong>Cleaving</strong> involves splitting the diamond along its natural crystal 
                      planes. The cutter creates a small groove and inserts a steel blade, then strikes 
                      it with a single sharp blow to split the stone.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      <strong>Sawing</strong> uses a phosphor-bronze disk (thinner than a human hair) 
                      impregnated with diamond dust, rotating at approximately 15,000 RPM. Sawing a 
                      one-carat diamond can take 4-8 hours.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      Modern laser sawing technology has revolutionized this process, offering greater 
                      precision and reducing the risk of stone fracture.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="bruting" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>3. Bruting (Girdling)</CardTitle>
                    <CardDescription>Shaping the diamond's outline</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-muted-foreground leading-relaxed">
                      Bruting creates the basic rounded shape of the diamond. Two diamonds are placed 
                      in a lathe spinning in opposite directions, and they grind against each other to 
                      create the girdle—the widest perimeter of the stone.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      This process establishes the diamond's diameter and overall proportions. The 
                      girdle serves as the reference point for all subsequent faceting work.
                    </p>
                    <div className="bg-muted/50 rounded-lg p-4 mt-4">
                      <p className="text-sm">
                        <strong>Fun Fact:</strong> Since diamond is the hardest natural material, only 
                        another diamond can effectively shape it.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="polishing" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>4. Polishing (Faceting)</CardTitle>
                    <CardDescription>Creating the brilliant facets</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-muted-foreground leading-relaxed">
                      Polishing creates and finishes all the individual facets on the diamond. The 
                      polisher places the diamond in a mechanical arm (dop) and polishes it against a 
                      rotating wheel charged with diamond dust and oil.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      This stage is divided into two operations: <strong>blocking</strong> creates the 
                      main facets (table, culet, and pavilion), while <strong>brillianteering</strong> 
                      adds the remaining facets for maximum light reflection.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      A standard round brilliant cut has 58 facets (including the culet). The exact 
                      angles and proportions of these facets are critical to the diamond's brilliance, 
                      fire, and scintillation.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="inspection" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>5. Final Inspection & Grading</CardTitle>
                    <CardDescription>Quality assessment and certification</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-muted-foreground leading-relaxed">
                      The finished diamond undergoes rigorous inspection to ensure all facets are 
                      properly placed, polished, and symmetrical. Any remaining marks or imperfections 
                      are carefully cleaned.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      The diamond is then sent to independent gemological laboratories (such as GIA, 
                      AGS, or IGI) for official grading. These labs evaluate the diamond using the 4Cs: 
                      Cut, Color, Clarity, and Carat weight.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      A detailed grading report is issued, which serves as the diamond's "fingerprint" 
                      and provides buyers with objective, unbiased information about the stone's quality 
                      and characteristics.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Did You Know Section */}
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Did You Know?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start">
                  <Sparkles className="h-5 w-5 mr-3 mt-1 text-primary flex-shrink-0" />
                  <p className="text-muted-foreground">
                    <strong>Diamonds are ancient:</strong> Most natural diamonds are between 1 and 3.5 
                    billion years old—making them older than nearly all life on Earth.
                  </p>
                </div>
                <div className="flex items-start">
                  <Sparkles className="h-5 w-5 mr-3 mt-1 text-primary flex-shrink-0" />
                  <p className="text-muted-foreground">
                    <strong>Weight loss in cutting:</strong> On average, cutting a rough diamond into a 
                    polished gem results in about 50% weight loss. Sometimes more than 60% of the rough 
                    is lost to achieve ideal proportions.
                  </p>
                </div>
                <div className="flex items-start">
                  <Sparkles className="h-5 w-5 mr-3 mt-1 text-primary flex-shrink-0" />
                  <p className="text-muted-foreground">
                    <strong>Diamond recycling:</strong> All the diamond dust created during cutting and 
                    polishing is carefully collected and reused for industrial applications and future 
                    diamond processing.
                  </p>
                </div>
                <div className="flex items-start">
                  <Sparkles className="h-5 w-5 mr-3 mt-1 text-primary flex-shrink-0" />
                  <p className="text-muted-foreground">
                    <strong>Not forever indestructible:</strong> While diamonds are the hardest natural 
                    material, they can still chip or break if struck at the right angle along a cleavage 
                    plane. Hardness and toughness are different properties!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </section>
    </div>
  )
}