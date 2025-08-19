"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calculator, Plus, Star, Zap, Shield, Heart } from "lucide-react"

const baseItems = [
  { name: "B.F. Sword", type: "AD", description: "+10 Attack Damage", image: "/items/bf-sword-icon.png", icon: "⚔️" },
  {
    name: "Recurve Bow",
    type: "AS",
    description: "+10% Attack Speed",
    image: "/items/recurve-bow-icon.png",
    icon: "🏹",
  },
  {
    name: "Needlessly Large Rod",
    type: "AP",
    description: "+10 Ability Power",
    image: "/items/large-rod-icon.png",
    icon: "🔮",
  },
  { name: "Tear of the Goddess", type: "Mana", description: "+15 Mana", image: "/items/tear-icon.png", icon: "💧" },
  { name: "Chain Vest", type: "Armor", description: "+20 Armor", image: "/items/chain-vest-icon.png", icon: "🛡️" },
  {
    name: "Negatron Cloak",
    type: "MR",
    description: "+20 Magic Resist",
    image: "/items/negatron-icon.png",
    icon: "🌟",
  },
  { name: "Giant's Belt", type: "HP", description: "+150 Health", image: "/items/giants-belt-icon.png", icon: "❤️" },
  {
    name: "Spatula",
    type: "Special",
    description: "Trait item component",
    image: "/items/spatula-icon.png",
    icon: "🥄",
  },
]

const combinedItems = [
  {
    name: "Infinity Edge",
    components: ["B.F. Sword", "B.F. Sword"],
    tier: "S+",
    description: "Abilities can critically strike. +75% Critical Strike Damage.",
    bestOn: ["Jayce", "Jinx", "Caitlyn", "Graves"],
    stats: "+20 AD, +20% Crit Chance",
    image: "/items/infinity-edge-icon.png",
    priority: 95,
    synergy: ["AD Carry", "Crit Build"],
  },
  {
    name: "Rabadon's Deathcap",
    components: ["Needlessly Large Rod", "Needlessly Large Rod"],
    tier: "S+",
    description: "+50% Ability Power. Massively increases magic damage output.",
    bestOn: ["Viktor", "LeBlanc", "Cassiopeia", "Ziggs"],
    stats: "+20 AP, +50% AP Amplification",
    image: "/items/rabadons-icon.png",
    priority: 98,
    synergy: ["AP Carry", "Burst Damage"],
  },
  {
    name: "Guinsoo's Rageblade",
    components: ["Recurve Bow", "Needlessly Large Rod"],
    tier: "S",
    description: "Attacks grant +5% Attack Speed. Stacks infinitely. Perfect for on-hit builds.",
    bestOn: ["Jinx", "Kogmaw", "Varus", "Azir"],
    stats: "+10% AS, +10 AP, Infinite Scaling",
    image: "/items/guinsoos-icon.png",
    priority: 90,
    synergy: ["Hybrid Carry", "On-Hit"],
  },
  {
    name: "Archangel's Staff",
    components: ["Tear of the Goddess", "Needlessly Large Rod"],
    tier: "S",
    description: "Combat start: Gain 20 Ability Power every 4 seconds. Scales throughout fight.",
    bestOn: ["Viktor", "Ziggs", "Xerath", "Brand"],
    stats: "+15 Mana, +10 AP, +20 AP per 4s",
    image: "/items/archangels-icon.png",
    priority: 88,
    synergy: ["AP Carry", "Scaling"],
  },
  {
    name: "Gargoyle Stoneplate",
    components: ["Chain Vest", "Negatron Cloak"],
    tier: "A+",
    description: "Gain 18 Armor and 18 Magic Resist for each enemy targeting you.",
    bestOn: ["Vi", "Leona", "Braum", "Sion"],
    stats: "+20 Armor, +20 MR, Scaling Resistances",
    image: "/items/gargoyle-icon.png",
    priority: 85,
    synergy: ["Tank", "Frontline"],
  },
  {
    name: "Warmog's Armor",
    components: ["Giant's Belt", "Giant's Belt"],
    tier: "A+",
    description: "Grants 8% max Health healing per second. Incredible sustain.",
    bestOn: ["Vi", "Sion", "Mundo", "Garen"],
    stats: "+300 HP, +8% HP Regen/sec",
    image: "/items/warmogs-icon.png",
    priority: 82,
    synergy: ["Tank", "Sustain"],
  },
  {
    name: "Blue Buff",
    components: ["Tear of the Goddess", "Tear of the Goddess"],
    tier: "S",
    description: "After casting ability, gain 20 mana. Enables spam casting.",
    bestOn: ["Viktor", "Ziggs", "Brand", "Cassiopeia"],
    stats: "+30 Mana, +20 Mana per cast",
    image: "/items/blue-buff-icon.png",
    priority: 92,
    synergy: ["AP Carry", "Mana Battery"],
  },
  {
    name: "Last Whisper",
    components: ["B.F. Sword", "Recurve Bow"],
    tier: "A+",
    description: "Physical damage reduces target's Armor by 30% for 3 seconds.",
    bestOn: ["Jayce", "Caitlyn", "Graves", "Jinx"],
    stats: "+10 AD, +10% AS, -30% Enemy Armor",
    image: "/items/last-whisper-icon.png",
    priority: 87,
    synergy: ["AD Carry", "Armor Shred"],
  },
  {
    name: "Guardian Angel",
    components: ["B.F. Sword", "Chain Vest"],
    tier: "S",
    description: "Upon death, revive with 500 Health after 2 seconds.",
    bestOn: ["Jayce", "Viktor", "Jinx", "Vi"],
    stats: "+10 AD, +20 Armor, Revive",
    image: "/items/guardian-angel-icon.png",
    priority: 89,
    synergy: ["Carry Protection", "Survivability"],
  },
  {
    name: "Hextech Gunblade",
    components: ["B.F. Sword", "Needlessly Large Rod"],
    tier: "A",
    description: "Heal for 25% of all damage dealt. Hybrid damage and sustain.",
    bestOn: ["Akali", "Katarina", "Gwen", "Mordekaiser"],
    stats: "+10 AD, +10 AP, 25% Omnivamp",
    image: "/items/gunblade-icon.png",
    priority: 78,
    synergy: ["Hybrid Carry", "Sustain"],
  },
]

const championDatabase = [
  { name: "Jayce", cost: 4, traits: ["Piltover", "Enforcer"], image: "/champions/jayce-portrait.png" },
  { name: "Viktor", cost: 5, traits: ["Zaun", "Visionary"], image: "/champions/viktor-portrait.png" },
  { name: "Jinx", cost: 4, traits: ["Zaun", "Rebel"], image: "/champions/jinx-portrait.png" },
  { name: "Vi", cost: 3, traits: ["Piltover", "Enforcer"], image: "/champions/vi-portrait.png" },
  { name: "Caitlyn", cost: 2, traits: ["Piltover", "Sniper"], image: "/champions/caitlyn-portrait.png" },
  { name: "LeBlanc", cost: 4, traits: ["Noxus", "Deceiver"], image: "/champions/leblanc-portrait.png" },
  { name: "Ziggs", cost: 3, traits: ["Zaun", "Demolitionist"], image: "/champions/ziggs-portrait.png" },
]

const getTierColor = (tier: string) => {
  switch (tier) {
    case "S+":
      return "text-tft-gold border-tft-gold bg-gradient-to-r from-tft-gold/20 to-yellow-500/10"
    case "S":
      return "text-tft-cyan border-tft-cyan bg-gradient-to-r from-tft-cyan/20 to-blue-500/10"
    case "A+":
      return "text-green-400 border-green-400 bg-gradient-to-r from-green-400/20 to-green-500/10"
    case "A":
      return "text-blue-400 border-blue-400 bg-gradient-to-r from-blue-400/20 to-blue-500/10"
    default:
      return "text-muted-foreground border-muted-foreground bg-muted/10"
  }
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case "AD":
      return <Zap className="h-4 w-4 text-red-400" />
    case "AP":
      return <Star className="h-4 w-4 text-blue-400" />
    case "AS":
      return <Zap className="h-4 w-4 text-yellow-400" />
    case "Armor":
      return <Shield className="h-4 w-4 text-gray-400" />
    case "MR":
      return <Shield className="h-4 w-4 text-purple-400" />
    case "HP":
      return <Heart className="h-4 w-4 text-green-400" />
    case "Mana":
      return <Star className="h-4 w-4 text-cyan-400" />
    default:
      return <Star className="h-4 w-4 text-tft-gold" />
  }
}

export function ItemCalculator() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTier, setSelectedTier] = useState("all")
  const [selectedChampion, setSelectedChampion] = useState("all")
  const [selectedComponents, setSelectedComponents] = useState<string[]>([])
  const [selectedItem, setSelectedItem] = useState<(typeof combinedItems)[0] | null>(null)

  const filteredItems = combinedItems
    .filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesTier = selectedTier === "all" || item.tier === selectedTier
      const matchesChampion =
        selectedChampion === "all" || item.bestOn.some((champ) => champ.toLowerCase().includes(selectedChampion))
      const matchesComponents =
        selectedComponents.length === 0 || selectedComponents.every((component) => item.components.includes(component))

      return matchesSearch && matchesTier && matchesChampion && matchesComponents
    })
    .sort((a, b) => b.priority - a.priority)

  const toggleComponent = (component: string) => {
    setSelectedComponents((prev) =>
      prev.includes(component) ? prev.filter((c) => c !== component) : [...prev, component],
    )
  }

  const getItemCombinations = (component: string) => {
    return combinedItems.filter((item) => item.components.includes(component)).sort((a, b) => b.priority - a.priority)
  }

  const getOptimalBuild = (championName: string) => {
    return combinedItems
      .filter((item) => item.bestOn.includes(championName))
      .sort((a, b) => b.priority - a.priority)
      .slice(0, 3)
  }

  return (
    <div className="mb-12">
      <Card className="border-tft-gold/20 bg-gradient-to-br from-slate-900/50 to-slate-800/50">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center">
            <Calculator className="h-6 w-6 mr-2 text-tft-gold" />
            Item Calculator
            <Badge className="ml-2 bg-tft-gold text-black text-xs">DTCL Mùa 15</Badge>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Tính toán items tối ưu với database đầy đủ và AI recommendations
          </p>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="calculator" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-slate-800/50">
              <TabsTrigger
                value="calculator"
                className="data-[state=active]:bg-tft-gold data-[state=active]:text-black"
              >
                Calculator
              </TabsTrigger>
              <TabsTrigger
                value="combinations"
                className="data-[state=active]:bg-tft-cyan data-[state=active]:text-black"
              >
                Combinations
              </TabsTrigger>
              <TabsTrigger value="tierlist" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
                Tier List
              </TabsTrigger>
              <TabsTrigger value="builds" className="data-[state=active]:bg-purple-500 data-[state=active]:text-black">
                Champion Builds
              </TabsTrigger>
            </TabsList>

            <TabsContent value="calculator" className="mt-6">
              <div className="grid lg:grid-cols-4 gap-6">
                {/* Enhanced Filters */}
                <div className="lg:col-span-1">
                  <div className="space-y-4">
                    <Card className="bg-slate-800/30 border-slate-600/50">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Bộ lọc thông minh</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">Tìm kiếm item</label>
                          <Input
                            placeholder="Tên item hoặc hiệu ứng..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-slate-700/50 border-slate-600"
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-2 block">Tier</label>
                          <Select value={selectedTier} onValueChange={setSelectedTier}>
                            <SelectTrigger className="bg-slate-700/50 border-slate-600">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">Tất cả tier</SelectItem>
                              <SelectItem value="S+">S+ Tier (Meta)</SelectItem>
                              <SelectItem value="S">S Tier (Mạnh)</SelectItem>
                              <SelectItem value="A+">A+ Tier (Tốt)</SelectItem>
                              <SelectItem value="A">A Tier (Khả dụng)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-2 block">Champion</label>
                          <Select value={selectedChampion} onValueChange={setSelectedChampion}>
                            <SelectTrigger className="bg-slate-700/50 border-slate-600">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">Tất cả champion</SelectItem>
                              {championDatabase.map((champ) => (
                                <SelectItem key={champ.name} value={champ.name.toLowerCase()}>
                                  {champ.name} ({champ.cost}★)
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-2 block">Components có sẵn</label>
                          <div className="grid grid-cols-2 gap-2">
                            {baseItems.map((item) => (
                              <Button
                                key={item.name}
                                variant={selectedComponents.includes(item.name) ? "default" : "outline"}
                                size="sm"
                                className={`text-xs h-auto p-2 flex flex-col items-center ${
                                  selectedComponents.includes(item.name)
                                    ? "bg-tft-gold text-black border-tft-gold"
                                    : "hover:bg-tft-gold/10 border-slate-600"
                                }`}
                                onClick={() => toggleComponent(item.name)}
                              >
                                <span className="text-lg mb-1">{item.icon}</span>
                                <span className="text-xs leading-tight">{item.name.split(" ")[0]}</span>
                              </Button>
                            ))}
                          </div>
                        </div>

                        {selectedComponents.length > 0 && (
                          <div className="pt-2 border-t border-slate-600">
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full text-xs bg-transparent"
                              onClick={() => setSelectedComponents([])}
                            >
                              Clear Components
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Enhanced Items Grid */}
                <div className="lg:col-span-3">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">
                      Hiển thị {filteredItems.length} items (sắp xếp theo độ ưu tiên)
                    </p>
                    {selectedComponents.length > 0 && (
                      <Badge className="bg-tft-cyan text-black">{selectedComponents.length} components selected</Badge>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {filteredItems.map((item) => (
                      <Card
                        key={item.name}
                        className={`hover:border-tft-gold/60 transition-all cursor-pointer transform hover:scale-[1.02] ${
                          selectedItem?.name === item.name ? "border-tft-gold bg-tft-gold/5" : ""
                        }`}
                        onClick={() => setSelectedItem(item)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-tft-gold/30 to-tft-gold/10 rounded-lg border border-tft-gold/40 flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20"></div>
                                <span className="font-bold text-tft-gold text-lg relative z-10">{item.name[0]}</span>
                              </div>
                              <div>
                                <h4 className="font-semibold text-white">{item.name}</h4>
                                <div className="flex items-center space-x-2">
                                  <Badge className={getTierColor(item.tier)} variant="outline">
                                    {item.tier}
                                  </Badge>
                                  <Badge className="bg-slate-700 text-xs">#{item.priority}</Badge>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="mb-3">
                            <div className="flex items-center space-x-2 mb-2">
                              <span className="text-sm text-muted-foreground">Components:</span>
                              {item.components.map((component, index) => (
                                <div key={index} className="flex items-center">
                                  <Badge variant="secondary" className="text-xs bg-slate-700 border-slate-600">
                                    {baseItems.find((b) => b.name === component)?.icon} {component.split(" ")[0]}
                                  </Badge>
                                  {index < item.components.length - 1 && (
                                    <Plus className="h-3 w-3 mx-1 text-muted-foreground" />
                                  )}
                                </div>
                              ))}
                            </div>
                            <p className="text-xs text-tft-cyan font-medium">{item.stats}</p>
                          </div>

                          <p className="text-sm mb-3 text-gray-300 leading-relaxed">{item.description}</p>

                          <div className="space-y-2">
                            <div>
                              <span className="text-sm text-muted-foreground">Tốt nhất cho: </span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {item.bestOn.slice(0, 3).map((champion) => (
                                  <Badge
                                    key={champion}
                                    variant="outline"
                                    className="text-xs border-tft-gold/50 text-tft-gold"
                                  >
                                    {champion}
                                  </Badge>
                                ))}
                                {item.bestOn.length > 3 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{item.bestOn.length - 3} more
                                  </Badge>
                                )}
                              </div>
                            </div>

                            <div>
                              <span className="text-sm text-muted-foreground">Synergy: </span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {item.synergy.map((syn) => (
                                  <Badge
                                    key={syn}
                                    className="text-xs bg-purple-500/20 text-purple-300 border-purple-500/30"
                                  >
                                    {syn}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="combinations" className="mt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {baseItems.map((baseItem) => (
                  <Card
                    key={baseItem.name}
                    className="hover:border-tft-cyan/40 transition-all bg-slate-800/30 border-slate-600/50"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-tft-cyan/30 to-tft-cyan/10 rounded-lg border border-tft-cyan/40 flex items-center justify-center">
                          <span className="text-lg">{baseItem.icon}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm text-white">{baseItem.name}</h4>
                          <div className="flex items-center space-x-1">
                            {getTypeIcon(baseItem.type)}
                            <Badge variant="secondary" className="text-xs bg-slate-700">
                              {baseItem.type}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-2">
                        {getItemCombinations(baseItem.name)
                          .slice(0, 4)
                          .map((combo) => (
                            <div
                              key={combo.name}
                              className="flex items-center justify-between text-xs p-2 rounded bg-slate-700/30 hover:bg-slate-700/50 transition-colors"
                            >
                              <span className="text-white font-medium">{combo.name}</span>
                              <Badge className={getTierColor(combo.tier)} variant="outline">
                                {combo.tier}
                              </Badge>
                            </div>
                          ))}
                        {getItemCombinations(baseItem.name).length === 0 && (
                          <p className="text-xs text-muted-foreground italic">Không có combo nào</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="tierlist" className="mt-6">
              <div className="space-y-6">
                {["S+", "S", "A+", "A"].map((tier) => {
                  const tierItems = combinedItems.filter((item) => item.tier === tier)
                  return (
                    <div key={tier}>
                      <h3 className="text-lg font-semibold mb-3 flex items-center">
                        <Badge className={getTierColor(tier)} variant="outline">
                          {tier} Tier
                        </Badge>
                        <span className="ml-2 text-muted-foreground">({tierItems.length} items)</span>
                        <div className="ml-auto text-sm text-muted-foreground">
                          Avg Priority:{" "}
                          {Math.round(tierItems.reduce((acc, item) => acc + item.priority, 0) / tierItems.length)}
                        </div>
                      </h3>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {tierItems
                          .sort((a, b) => b.priority - a.priority)
                          .map((item) => (
                            <Card
                              key={item.name}
                              className="hover:border-tft-gold/40 transition-all bg-slate-800/30 border-slate-600/50"
                            >
                              <CardContent className="p-3">
                                <div className="flex items-center space-x-3">
                                  <div className="w-10 h-10 bg-gradient-to-br from-tft-gold/30 to-tft-gold/10 rounded-lg border border-tft-gold/40 flex items-center justify-center">
                                    <span className="text-sm font-bold text-tft-gold">{item.name[0]}</span>
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                      <h4 className="font-semibold text-sm text-white">{item.name}</h4>
                                      <Badge className="text-xs bg-slate-700">#{item.priority}</Badge>
                                    </div>
                                    <p className="text-xs text-muted-foreground line-clamp-1">{item.description}</p>
                                    <div className="flex items-center space-x-1 mt-1">
                                      {item.synergy.slice(0, 2).map((syn) => (
                                        <Badge key={syn} className="text-xs bg-purple-500/20 text-purple-300">
                                          {syn}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </TabsContent>

            <TabsContent value="builds" className="mt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {championDatabase.map((champion) => {
                  const optimalItems = getOptimalBuild(champion.name)
                  return (
                    <Card
                      key={champion.name}
                      className="hover:border-tft-gold/40 transition-all bg-slate-800/30 border-slate-600/50"
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-tft-gold/30 to-tft-gold/10 rounded-lg border border-tft-gold/40 flex items-center justify-center">
                            <span className="font-bold text-tft-gold">{champion.name[0]}</span>
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">{champion.name}</h4>
                            <div className="flex items-center space-x-2">
                              <Badge className="bg-tft-gold text-black text-xs">{champion.cost}★</Badge>
                              {champion.traits.map((trait) => (
                                <Badge
                                  key={trait}
                                  variant="outline"
                                  className="text-xs border-tft-cyan/50 text-tft-cyan"
                                >
                                  {trait}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="space-y-2">
                          <h5 className="text-sm font-medium text-muted-foreground">Optimal Items:</h5>
                          {optimalItems.length > 0 ? (
                            optimalItems.map((item, index) => (
                              <div
                                key={item.name}
                                className="flex items-center justify-between text-xs p-2 rounded bg-slate-700/30"
                              >
                                <div className="flex items-center space-x-2">
                                  <span className="text-tft-gold font-bold">#{index + 1}</span>
                                  <span className="text-white">{item.name}</span>
                                </div>
                                <Badge className={getTierColor(item.tier)} variant="outline">
                                  {item.tier}
                                </Badge>
                              </div>
                            ))
                          ) : (
                            <p className="text-xs text-muted-foreground italic">Chưa có build tối ưu</p>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
