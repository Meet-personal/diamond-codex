"use client"

import Navigation from "@/components/Navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Shield, Leaf, Users, Globe, CheckCircle, AlertTriangle, Info } from "lucide-react"

export default function EthicsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge className="mb-4" variant="secondary">
              <Heart className="mr-2 h-4 w-4" />
              Ethical Sourcing
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif">
              Ethics & Sustainability
            </h1>
            <p className="text-xl text-muted-foreground">
              Understanding conflict diamonds, ethical certification, and sustainable practices 
              in the diamond industry—past, present, and future.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <p className="text-lg text-muted-foreground leading-relaxed">
              The diamond industry has faced significant ethical challenges throughout history. 
              Today, increased transparency, certification programs, and technological advances 
              are helping consumers make informed, ethical choices.
            </p>
          </div>
        </div>
      </section>

      {/* Conflict Diamonds Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-12">Understanding Conflict Diamonds</h2>
          
          <Card className="mb-8 border-red-500/20 bg-gradient-to-br from-red-500/5 to-red-500/10">
            <CardHeader>
              <CardTitle className="text-2xl font-serif flex items-center">
                <AlertTriangle className="h-6 w-6 mr-3 text-red-600 dark:text-red-400" />
                What Are Conflict Diamonds?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Conflict diamonds, also known as "blood diamonds," are diamonds mined in war zones and 
                sold to finance armed conflict against legitimate governments. During the 1990s and early 2000s, 
                diamonds from countries like Sierra Leone, Angola, Liberia, and the Democratic Republic of Congo 
                fueled brutal civil wars, causing immense human suffering.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                These diamonds were often mined using forced labor, with profits funding weapons purchases 
                and perpetuating violence. The trade in conflict diamonds became a major international concern, 
                prompting the global community to take action.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-serif">Historical Context</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                    <span><strong>1990s:</strong> Sierra Leone's brutal civil war funded by diamond sales; Revolutionary United Front (RUF) controlled diamond mines</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                    <span><strong>1998-2002:</strong> Angola's UNITA rebels earned $4 billion from diamond sales to fund 27-year civil war</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                    <span><strong>Late 1990s:</strong> Global advocacy campaigns (Global Witness, Partnership Africa Canada) expose the issue</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                    <span><strong>2006:</strong> Film "Blood Diamond" starring Leonardo DiCaprio brings mainstream awareness</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-serif">Current Status</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Today, conflict diamonds represent less than 1% of the global diamond trade, thanks to 
                  certification programs and increased industry oversight.
                </p>
                <p className="text-sm text-muted-foreground mb-3">
                  However, challenges remain in certain regions, and continued vigilance is necessary to 
                  ensure diamonds don't fund violence or human rights abuses.
                </p>
                <p className="text-sm text-muted-foreground">
                  Modern concerns include artisanal mining conditions, environmental degradation, and 
                  ensuring fair wages and working conditions for miners.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Kimberley Process */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-12">The Kimberley Process Certification Scheme</h2>
          
          <Card className="mb-8">
            <div className="relative h-64">
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/a23313d6-32a0-4bd2-8cba-5a8eae55fc35/generated_images/kimberley-process-certification-diamond--e9e61e16-20251008145230.jpg"
                alt="Kimberley Process certification"
                className="w-full h-full object-cover rounded-t-lg"
              />
            </div>
            <CardHeader>
              <CardTitle className="text-2xl font-serif flex items-center">
                <Shield className="h-6 w-6 mr-3 text-primary" />
                About the Kimberley Process
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Established in 2003, the Kimberley Process (KP) is an international certification scheme designed 
                to prevent conflict diamonds from entering the mainstream rough diamond market. It requires that 
                all rough diamond shipments across international borders be accompanied by a government-issued 
                Kimberley Process certificate.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 pt-4">
                <div>
                  <h3 className="font-semibold mb-3 flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                    Achievements
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• 85 participating countries representing 99.8% of global diamond production</li>
                    <li>• Reduced conflict diamond trade from ~15% to less than 1%</li>
                    <li>• Tracked over $500 billion in rough diamond shipments</li>
                    <li>• Helped end conflicts in Sierra Leone, Angola, and Liberia</li>
                    <li>• Created framework for international cooperation</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-3 flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2 text-amber-600" />
                    Criticisms & Limitations
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Narrow definition excludes human rights abuses not funding rebels</li>
                    <li>• No independent monitoring or enforcement mechanism</li>
                    <li>• Certificates can be forged or circumvented</li>
                    <li>• Doesn't address environmental or labor issues</li>
                    <li>• Only applies to rough diamonds, not polished stones</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Info className="h-5 w-5 mr-2 text-blue-600 dark:text-blue-400" />
                What the Kimberley Process Does NOT Guarantee
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                While the Kimberley Process prevents diamonds from funding rebel movements, it does not certify 
                that diamonds were mined ethically, with fair labor practices, or with minimal environmental 
                impact. For comprehensive ethical sourcing, additional certifications and supply chain 
                transparency are needed.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Beyond Kimberley Process */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-12">Modern Ethical Standards</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Responsible Jewelry Council (RJC)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  The RJC is an international organization that certifies responsible business practices 
                  throughout the diamond and jewelry supply chain.
                </p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>Human rights standards</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>Labor practices auditing</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>Environmental responsibility</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>Supply chain transparency</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Globe className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Blockchain Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Companies like Everledger and De Beers' Tracr use blockchain technology to create 
                  immutable records of diamond origin and journey.
                </p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>Complete provenance tracking</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>Prevents fraud and mixing</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>Consumer verification access</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>Transparent supply chain</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Leaf className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Lab-Grown Alternative</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Laboratory-grown diamonds offer guaranteed conflict-free origin and no mining-related 
                  ethical concerns.
                </p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>100% conflict-free by nature</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>No human rights concerns</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>Controlled working conditions</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>Transparent production</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Environmental Sustainability */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-12">Environmental Sustainability</h2>
          
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-serif flex items-center">
                <Leaf className="h-6 w-6 mr-3 text-green-600 dark:text-green-400" />
                Environmental Impact of Diamond Mining
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Diamond mining has significant environmental impacts that the industry is working to minimize 
                through improved practices and technological innovation.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 pt-4">
                <div>
                  <h3 className="font-semibold mb-3 text-red-600 dark:text-red-400">Environmental Challenges</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-red-600 mt-2 mr-3 flex-shrink-0" />
                      <span><strong>Land Disruption:</strong> Open-pit mines create large craters; 1 carat of diamond moves ~250 tons of earth</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-red-600 mt-2 mr-3 flex-shrink-0" />
                      <span><strong>Water Usage:</strong> Mining requires significant water for processing and dust suppression</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-red-600 mt-2 mr-3 flex-shrink-0" />
                      <span><strong>Carbon Emissions:</strong> Heavy machinery, transportation, and processing generate CO₂</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-red-600 mt-2 mr-3 flex-shrink-0" />
                      <span><strong>Ecosystem Impact:</strong> Habitat destruction and wildlife displacement</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-red-600 mt-2 mr-3 flex-shrink-0" />
                      <span><strong>Waste Production:</strong> Tailings and waste rock require long-term management</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-3 text-green-600 dark:text-green-400">Sustainable Solutions</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-green-600 mt-2 mr-3 flex-shrink-0" />
                      <span><strong>Rehabilitation:</strong> Post-mining land restoration and ecosystem recovery programs</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-green-600 mt-2 mr-3 flex-shrink-0" />
                      <span><strong>Water Recycling:</strong> Closed-loop water systems reduce consumption by 50-80%</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-green-600 mt-2 mr-3 flex-shrink-0" />
                      <span><strong>Renewable Energy:</strong> Solar and wind power for mining operations</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-green-600 mt-2 mr-3 flex-shrink-0" />
                      <span><strong>Biodiversity Programs:</strong> Protected areas and wildlife conservation initiatives</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-green-600 mt-2 mr-3 flex-shrink-0" />
                      <span><strong>Carbon Offsetting:</strong> Reforestation and carbon credit programs</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-serif">Lab-Grown Environmental Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Lab-grown diamonds eliminate mining-related environmental damage but require significant 
                  energy for production.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>No land disruption or habitat destruction</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>Minimal water usage</span>
                  </li>
                  <li className="flex items-center">
                    <AlertTriangle className="h-3 w-3 mr-2 text-amber-600" />
                    <span>High energy requirements (improving with renewable sources)</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    <span>Smaller overall carbon footprint (if renewable energy used)</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-serif">Responsible Mining Initiatives</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Leading mining companies are investing in sustainability programs and community development.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                    <span><strong>De Beers:</strong> Building Forever initiative, carbon neutrality by 2030</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                    <span><strong>Rio Tinto:</strong> Biodiversity and water stewardship programs</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                    <span><strong>Alrosa:</strong> Forest restoration and wildlife conservation</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Consumer Guidance */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-12">How to Buy Ethically</h2>
          
          <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-background">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Questions to Ask Retailers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                When purchasing a diamond, ask these questions to ensure ethical sourcing:
              </p>
              
              <div className="space-y-3">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <p className="font-semibold mb-2">1. What is the origin of this diamond?</p>
                  <p className="text-sm text-muted-foreground">
                    Retailers should be able to provide country of origin. Reputable sellers can often trace 
                    diamonds to specific mines.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg">
                  <p className="font-semibold mb-2">2. Is this diamond Kimberley Process certified?</p>
                  <p className="text-sm text-muted-foreground">
                    All natural diamonds should come with KP certification confirming conflict-free status.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg">
                  <p className="font-semibold mb-2">3. What additional ethical certifications do you have?</p>
                  <p className="text-sm text-muted-foreground">
                    Look for RJC certification, blockchain tracking, or participation in industry ethical initiatives.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg">
                  <p className="font-semibold mb-2">4. Can you provide supply chain transparency?</p>
                  <p className="text-sm text-muted-foreground">
                    Best-in-class retailers can provide detailed information about the diamond's journey from 
                    mine to market.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg">
                  <p className="font-semibold mb-2">5. What is your company's ethical sourcing policy?</p>
                  <p className="text-sm text-muted-foreground">
                    Reputable jewelers have written policies on conflict-free diamonds, fair labor, and 
                    environmental responsibility.
                  </p>
                </div>
              </div>
              
              <Card className="mt-6 border-blue-500/20 bg-blue-500/5">
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground">
                    <strong>Red Flags:</strong> If a retailer cannot or will not answer these questions, consider 
                    shopping elsewhere. Ethical sourcing should be transparent and verifiable.
                  </p>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Positive Impact */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-8">The Positive Side: Diamonds Supporting Communities</h2>
          
          <Card>
            <CardContent className="pt-6 space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                While the diamond industry has faced serious ethical challenges, it's important to recognize 
                that responsible diamond mining also provides significant economic and social benefits to 
                many developing nations.
              </p>
              
              <div className="grid md:grid-cols-3 gap-4 pt-4">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h3 className="font-semibold mb-2">Economic Development</h3>
                  <p className="text-sm text-muted-foreground">
                    In Botswana, diamonds account for 80% of export revenue. The country has used diamond 
                    wealth to build infrastructure, education, and healthcare systems.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h3 className="font-semibold mb-2">Employment</h3>
                  <p className="text-sm text-muted-foreground">
                    The diamond industry employs over 10 million people globally, providing livelihoods 
                    for families in diamond-producing countries.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h3 className="font-semibold mb-2">Community Investment</h3>
                  <p className="text-sm text-muted-foreground">
                    Many mining companies invest in local schools, hospitals, roads, and skills training programs 
                    that benefit entire regions.
                  </p>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground pt-4 italic">
                Responsible, ethical diamond sourcing can be a force for good when proper oversight, fair wages, 
                environmental protections, and community benefit-sharing are in place.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <Card className="text-center">
            <CardContent className="pt-8 space-y-4">
              <h2 className="text-2xl font-bold font-serif">Your Ethical Choice Matters</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                As a consumer, your purchasing decisions influence industry practices. By choosing ethically 
                sourced diamonds—whether natural with proper certification or lab-grown—and asking retailers 
                the right questions, you contribute to a more responsible and transparent diamond industry.
              </p>
              <p className="text-muted-foreground">
                Knowledge is power. Use the information in The Diamond Codex to make informed, ethical choices 
                that align with your values.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

    </div>
  )
}