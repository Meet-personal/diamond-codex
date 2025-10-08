"use client"

import Navigation from "@/components/Navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Crown, MapPin, Calendar, Scale, Gem, History, DollarSign, AlertCircle } from "lucide-react"
import { useState } from "react"

const famousDiamonds = [
  {
    id: "hope",
    name: "The Hope Diamond",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/a23313d6-32a0-4bd2-8cba-5a8eae55fc35/generated_images/photorealistic-image-of-the-famous-hope--e9fbc9bf-20251008143202.jpg",
    carat: 45.52,
    color: "Fancy Deep Grayish Blue",
    clarity: "VS1",
    cut: "Cushion",
    origin: "India (Golconda mines)",
    currentLocation: "Smithsonian Natural History Museum, Washington D.C.",
    estimatedValue: "$200-250 million",
    yearDiscovered: "1600s",
    story: "Perhaps the most famous diamond in the world, the Hope Diamond is renowned for its rare deep blue color and alleged curse. Originally part of a much larger stone called the Tavernier Blue (112 carats), it was purchased by French gem merchant Jean-Baptiste Tavernier from India in the 1660s. King Louis XIV of France acquired it and had it recut to 67 carats, naming it the 'Blue Diamond of the Crown.' After being stolen during the French Revolution, it mysteriously reappeared in London in 1839, smaller and recut to its current cushion shape. The diamond passed through several owners, each allegedly suffering misfortune, giving rise to the 'Hope Diamond curse' legend. Harry Winston donated it to the Smithsonian in 1958, where it remains one of the most visited museum objects in the world.",
    legend: "Supposedly cursed, bringing misfortune to its owners—though most historians dismiss this as marketing folklore.",
    scientificNote: "The Hope Diamond's blue color is caused by trace amounts of boron atoms in its crystal structure. Under ultraviolet light, it glows a brilliant red phosphorescence for several seconds after the UV source is removed—an extremely rare property."
  },
  {
    id: "koh-i-noor",
    name: "The Koh-i-Noor",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/a23313d6-32a0-4bd2-8cba-5a8eae55fc35/generated_images/photorealistic-image-of-a-large-colorles-7f8cd741-20251008143211.jpg",
    carat: 105.6,
    color: "D (Colorless)",
    clarity: "Internally Flawless",
    cut: "Oval Brilliant",
    origin: "India (Andhra Pradesh)",
    currentLocation: "Tower of London, part of the British Crown Jewels",
    estimatedValue: "Priceless (not for sale)",
    yearDiscovered: "13th century or earlier",
    story: "The Koh-i-Noor, meaning 'Mountain of Light' in Persian, is one of the oldest and most controversial diamonds in history. First mentioned in 1306, it passed through the hands of various Mughal emperors, Persian shahs, Afghan rulers, and Sikh maharajas before being presented to Queen Victoria in 1849 after the British annexation of Punjab. Originally weighing 186 carats in its Mughal cut, Prince Albert had it recut in 1852 to improve its brilliance, reducing it to 105.6 carats. The diamond has been mounted in several crowns, most recently in Queen Elizabeth The Queen Mother's crown, created for the 1937 coronation. According to legend, the diamond brings misfortune to any male who wears it but not to female wearers, which is why it has only been worn by British queens and queen consorts.",
    legend: "An ancient Hindu text states: 'He who owns this diamond will own the world, but will also know all its misfortunes. Only God or woman can wear it with impunity.'",
    scientificNote: "The Koh-i-Noor is currently the subject of ownership disputes, with India, Pakistan, Iran, and Afghanistan all claiming rightful ownership. It has become a symbol of colonial history and cultural heritage debates."
  },
  {
    id: "cullinan",
    name: "The Cullinan Diamond",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/a23313d6-32a0-4bd2-8cba-5a8eae55fc35/generated_images/photorealistic-image-of-an-enormous-roug-ddfc11fc-20251008143222.jpg",
    carat: 3106.75,
    color: "D (Colorless)",
    clarity: "Internally Flawless (rough)",
    cut: "Rough (later cut into 105 stones)",
    origin: "South Africa (Premier Mine)",
    currentLocation: "British Crown Jewels and private collections",
    estimatedValue: "$2+ billion (if sold today)",
    yearDiscovered: "1905",
    story: "The Cullinan Diamond is the largest gem-quality rough diamond ever found, weighing an astounding 3,106.75 carats (over 1.3 pounds). Discovered on January 26, 1905, by Thomas Evan Powell at the Premier Mine in South Africa, it was named after the mine's owner, Sir Thomas Cullinan. The Transvaal government purchased it and presented it to King Edward VII in 1907 as a birthday gift. The cutting of this magnificent stone was entrusted to Joseph Asscher & Co. in Amsterdam. After months of study, Joseph Asscher cleaved the diamond on February 10, 1908—a moment so tense that he reportedly fainted after the successful first strike. The rough was cut into 9 major stones and 96 smaller brilliants. The two largest are Cullinan I (530.2 carats, the Great Star of Africa), now mounted in the Sovereign's Sceptre, and Cullinan II (317.4 carats, the Second Star of Africa), set in the Imperial State Crown.",
    legend: "Legend says the Cullinan might have been only part of a much larger crystal that broke apart naturally, and that the other half has never been found.",
    scientificNote: "The Cullinan's exceptional size and quality suggest it formed deeper in the Earth's mantle than most diamonds. The fact it could be cleaved so successfully indicates it had remarkably few internal stress points despite its enormous size."
  },
  {
    id: "pink-star",
    name: "The Pink Star",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/a23313d6-32a0-4bd2-8cba-5a8eae55fc35/generated_images/photorealistic-image-of-a-stunning-large-89da7267-20251008143230.jpg",
    carat: 59.60,
    color: "Fancy Vivid Pink",
    clarity: "Internally Flawless",
    cut: "Oval Mixed",
    origin: "South Africa (De Beers mine)",
    currentLocation: "Private collection",
    estimatedValue: "$71.2 million (2017 auction price)",
    yearDiscovered: "1999",
    story: "The Pink Star, formerly known as the Steinmetz Pink, is the largest Internally Flawless Fancy Vivid Pink diamond ever graded by the GIA. The rough diamond, mined by De Beers in South Africa in 1999, weighed 132.5 carats and took 20 months to cut and polish. Its extraordinary color and size make it one of the most valuable diamonds ever discovered. In November 2013, Sotheby's auctioned it for a record-breaking $83 million, but the buyer defaulted. It was auctioned again in April 2017 at Sotheby's Hong Kong, where it sold for $71.2 million to Chow Tai Fook Jewellery. The buyer renamed it 'CTF Pink Star.' The diamond represents the pinnacle of pink diamond rarity—large pink diamonds of this quality are extraordinarily scarce, with only a handful ever discovered.",
    legend: "Pink diamonds are so rare that the famous Argyle mine in Australia, which produced most of the world's pink diamonds, has now closed, making existing pink diamonds even more valuable.",
    scientificNote: "The cause of pink color in diamonds is still not fully understood. Unlike blue (boron) or yellow (nitrogen) diamonds, pink diamonds don't contain trace elements. Scientists believe the color results from intense pressure that distorted the crystal lattice during formation, altering how light is absorbed."
  },
  {
    id: "dresden-green",
    name: "The Dresden Green",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
    carat: 41,
    color: "Fancy Deep Green",
    clarity: "VS1",
    cut: "Pear Brilliant",
    origin: "India (likely Golconda)",
    currentLocation: "Dresden Castle, Germany",
    estimatedValue: "$200+ million",
    yearDiscovered: "Early 18th century",
    story: "The Dresden Green is the largest and finest natural green diamond ever found. Named after Dresden, Germany, where it has been on display for over 200 years, this extraordinary diamond likely originated from the legendary Golconda mines in India. It was purchased at the Leipzig Fair in 1743 by Friedrich Augustus II of Saxony. The diamond's natural green color makes it exceptionally rare—most green diamonds are treated to achieve their color, but the Dresden Green's color is entirely natural, caused by natural radiation exposure over millions of years. It survived the bombing of Dresden during World War II and was taken to Moscow by Soviet troops, returning to Dresden in 1958. Today, it's displayed in the Albertinum museum's Grünes Gewölbe (Green Vault).",
    legend: "During its evaluation, the GIA temporarily brought together the Dresden Green and the Hope Diamond—the only time these two legendary colored diamonds have been seen side by side.",
    scientificNote: "Natural green diamonds get their color from millions of years of exposure to natural radiation (usually from uranium deposits nearby). The radiation displaces carbon atoms in the crystal structure, creating color centers that absorb red and yellow light, leaving green."
  },
  {
    id: "great-chrysanthemum",
    name: "The Golden Jubilee",
    image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800&q=80",
    carat: 545.67,
    color: "Fancy Yellow-Brown",
    clarity: "VS2",
    cut: "Cushion",
    origin: "South Africa (Premier Mine)",
    currentLocation: "Royal Thai Palace",
    estimatedValue: "$4-12 million",
    yearDiscovered: "1985",
    story: "The Golden Jubilee is the largest faceted diamond in the world, weighing 545.67 carats. Discovered in the Premier Mine in South Africa in 1985 (the same mine that produced the Cullinan), the rough stone weighed 755.5 carats. It was initially used to test new cutting tools and techniques, earning it the nickname 'Unnamed Brown.' Master cutter Gabriel Tolkowsky spent two years transforming it into its current fire-rose cushion cut. Thai businessmen purchased the diamond and presented it to King Bhumibol Adulyadej of Thailand in 1997 for his 50th coronation anniversary (Golden Jubilee), hence its current name. The diamond's golden-brown color, while less valuable than colorless or fancy colored diamonds, doesn't diminish its significance as a cutting achievement and historical artifact.",
    legend: "The Golden Jubilee was cut using revolutionary new techniques, including a process where diamonds were bombarded with sound waves to assess internal structure.",
    scientificNote: "Brown diamonds get their color from structural defects in the crystal lattice rather than chemical impurities. While historically less valued, recent marketing has rebranded high-quality brown diamonds as 'champagne' or 'cognac' diamonds."
  }
]

export default function FamousDiamondsPage() {
  const [selectedDiamond, setSelectedDiamond] = useState(famousDiamonds[0])

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge className="mb-4" variant="secondary">
              <Crown className="mr-2 h-4 w-4" />
              Legendary Gems
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif">
              Famous Diamonds
            </h1>
            <p className="text-xl text-muted-foreground">
              Explore the legendary diamonds that have shaped history, inspired myths, and captivated 
              humanity for centuries. Each stone carries a unique story of power, beauty, and intrigue.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Throughout history, certain diamonds have transcended their material value to become symbols 
              of power, romance, and mystery. These extraordinary gems have witnessed empires rise and fall, 
              sparked wars, changed hands through conquest and diplomacy, and inspired countless legends.
            </p>
          </div>
        </div>
      </section>

      {/* Diamond Gallery */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          
          <h2 className="text-3xl font-bold font-serif text-center mb-12">The World's Most Legendary Diamonds</h2>

          <Tabs defaultValue="hope" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 mb-8">
              {famousDiamonds.map((diamond) => (
                <TabsTrigger 
                  key={diamond.id} 
                  value={diamond.id}
                  onClick={() => setSelectedDiamond(diamond)}
                  className="text-sm"
                >
                  {diamond.name.split(' ').slice(1).join(' ')}
                </TabsTrigger>
              ))}
            </TabsList>

            {famousDiamonds.map((diamond) => (
              <TabsContent key={diamond.id} value={diamond.id} className="space-y-8">
                
                {/* Main Diamond Card */}
                <Card className="overflow-hidden">
                  <div className="grid lg:grid-cols-2 gap-0">
                    {/* Image Section */}
                    <div className="relative h-[400px] lg:h-auto">
                      <img
                        src={diamond.image}
                        alt={diamond.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge variant="secondary" className="text-lg px-4 py-2">
                          {diamond.carat} carats
                        </Badge>
                      </div>
                    </div>

                    {/* Details Section */}
                    <CardContent className="p-8 space-y-6">
                      <div>
                        <h2 className="text-4xl font-bold font-serif mb-2">{diamond.name}</h2>
                        <p className="text-muted-foreground">Discovered: {diamond.yearDiscovered}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Scale className="h-4 w-4 mr-2" />
                            Weight
                          </div>
                          <p className="font-semibold">{diamond.carat} carats</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Gem className="h-4 w-4 mr-2" />
                            Color
                          </div>
                          <p className="font-semibold">{diamond.color}</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Gem className="h-4 w-4 mr-2" />
                            Clarity
                          </div>
                          <p className="font-semibold">{diamond.clarity}</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Gem className="h-4 w-4 mr-2" />
                            Cut
                          </div>
                          <p className="font-semibold">{diamond.cut}</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4 mr-2" />
                            Origin
                          </div>
                          <p className="font-semibold text-sm">{diamond.origin}</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <DollarSign className="h-4 w-4 mr-2" />
                            Value
                          </div>
                          <p className="font-semibold text-sm">{diamond.estimatedValue}</p>
                        </div>
                      </div>

                      <div className="pt-4">
                        <div className="flex items-center text-sm text-muted-foreground mb-2">
                          <MapPin className="h-4 w-4 mr-2" />
                          Current Location
                        </div>
                        <p className="font-medium">{diamond.currentLocation}</p>
                      </div>
                    </CardContent>
                  </div>
                </Card>

                {/* Story Section */}
                <div className="grid lg:grid-cols-3 gap-6">
                  <Card className="lg:col-span-2">
                    <CardHeader>
                      <CardTitle className="flex items-center text-2xl">
                        <History className="h-6 w-6 mr-3 text-primary" />
                        Historical Journey
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed">{diamond.story}</p>
                    </CardContent>
                  </Card>

                  <div className="space-y-6">
                    <Card className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border-amber-500/20">
                      <CardHeader>
                        <CardTitle className="flex items-center text-lg">
                          <Crown className="h-5 w-5 mr-2 text-amber-600 dark:text-amber-400" />
                          Legend & Lore
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {diamond.legend}
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
                      <CardHeader>
                        <CardTitle className="flex items-center text-lg">
                          <Gem className="h-5 w-5 mr-2 text-blue-600 dark:text-blue-400" />
                          Scientific Note
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {diamond.scientificNote}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

              </TabsContent>
            ))}
          </Tabs>

        </div>
      </section>

      {/* Quick Reference Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-12">Quick Comparison</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {famousDiamonds.map((diamond) => (
              <Card key={diamond.id} className="hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <img
                    src={diamond.image}
                    alt={diamond.name}
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="font-serif">{diamond.name}</CardTitle>
                  <CardDescription>{diamond.color}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Weight:</span>
                    <span className="font-semibold">{diamond.carat} ct</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Origin:</span>
                    <span className="font-semibold text-xs">{diamond.origin.split('(')[0].trim()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Value:</span>
                    <span className="font-semibold text-xs">{diamond.estimatedValue.split('(')[0].trim()}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Did You Know Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl font-serif flex items-center">
                <AlertCircle className="h-6 w-6 mr-3 text-primary" />
                Fascinating Facts About Famous Diamonds
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">
                      <strong>The Oppenheimer Blue</strong> set the record for the most expensive jewel ever 
                      sold at auction in 2016, fetching $57.5 million.
                    </p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">
                      <strong>The Regent Diamond</strong> (140.64 ct) was found by a slave in India who hid it 
                      in a wound in his leg to smuggle it out.
                    </p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">
                      <strong>The Millennium Star</strong> (203.04 ct) is one of only a few diamonds with 
                      no visible imperfections under 10x magnification.
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">
                      <strong>The Taylor-Burton Diamond</strong> was purchased by Richard Burton for Elizabeth 
                      Taylor for $1.1 million in 1969 (about $9 million today).
                    </p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">
                      <strong>The Orlov Diamond</strong> (189.62 ct) was allegedly stolen from a Hindu temple 
                      where it served as the eye of a sacred statue.
                    </p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">
                      <strong>The Lesotho Promise</strong> (603 ct rough) was discovered in 2006 and cut into 
                      26 individually named stones.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Historical Context */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-8">Historical Significance</h2>
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
              Famous diamonds are more than just valuable stones—they're tangible links to history. They've 
              adorned royalty, funded wars, been stolen in heists, sparked international disputes, and served 
              as diplomatic gifts between nations.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Royal Heritage</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Many famous diamonds have been owned by royalty and incorporated into crown jewels, 
                    symbolizing power and divine right to rule.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Scientific Value</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    These exceptional specimens help scientists understand diamond formation, color causes, 
                    and the Earth's deep geological history.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Cultural Impact</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Famous diamonds have inspired art, literature, films, and legends, becoming part of our 
                    collective cultural consciousness.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}