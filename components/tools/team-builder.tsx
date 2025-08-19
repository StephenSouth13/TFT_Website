"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash2, Save, Share, Zap, Shield, Sword, Star, Wrench, Crown, Target } from "lucide-react"

const champions = [
  {
    name: "Jayce",
    cost: 5,
    traits: ["Arcane", "Dominator"],
    role: "Carry",
    image: "/champions/jayce.png",
    hp: 950,
    ad: 85,
    ap: 0,
    armor: 45,
    mr: 45,
    range: 1,
  },
  {
    name: "Viktor",
    cost: 5,
    traits: ["Arcane", "Sorcerer"],
    role: "Carry",
    image: "/champions/viktor.png",
    hp: 850,
    ad: 50,
    ap: 100,
    armor: 35,
    mr: 35,
    range: 4,
  },
  {
    name: "Jinx",
    cost: 4,
    traits: ["Rebel", "Sniper"],
    role: "Carry",
    image: "/champions/jinx.png",
    hp: 700,
    ad: 75,
    ap: 0,
    armor: 30,
    mr: 30,
    range: 5,
  },
  {
    name: "Vi",
    cost: 3,
    traits: ["Enforcer", "Pit Fighter"],
    role: "Tank",
    image: "/champions/vi.png",
    hp: 800,
    ad: 60,
    ap: 0,
    armor: 50,
    mr: 50,
    range: 1,
  },
  {
    name: "Caitlyn",
    cost: 2,
    traits: ["Enforcer", "Sniper"],
    role: "Support",
    image: "/champions/caitlyn.png",
    hp: 550,
    ad: 55,
    ap: 0,
    armor: 25,
    mr: 25,
    range: 4,
  },
  {
    name: "Ezreal",
    cost: 1,
    traits: ["Arcane", "Sniper"],
    role: "Support",
    image: "/champions/ezreal.png",
    hp: 500,
    ad: 45,
    ap: 20,
    armor: 20,
    mr: 20,
    range: 4,
  },
  {
    name: "Powder",
    cost: 1,
    traits: ["Family", "Rebel"],
    role: "Support",
    image: "/champions/powder.png",
    hp: 450,
    ad: 40,
    ap: 15,
    armor: 15,
    mr: 15,
    range: 3,
  },
  {
    name: "LeBlanc",
    cost: 5,
    traits: ["Black Rose", "Sorcerer"],
    role: "Carry",
    image: "/champions/leblanc.png",
    hp: 750,
    ad: 45,
    ap: 95,
    armor: 30,
    mr: 30,
    range: 3,
  },
  {
    name: "Cassiopeia",
    cost: 4,
    traits: ["Black Rose", "Sorcerer"],
    role: "Carry",
    image: "/champions/cassiopeia.png",
    hp: 650,
    ad: 50,
    ap: 80,
    armor: 35,
    mr: 35,
    range: 3,
  },
  {
    name: "Elise",
    cost: 3,
    traits: ["Black Rose", "Form Swapper"],
    role: "Tank",
    image: "/champions/elise.png",
    hp: 750,
    ad: 55,
    ap: 40,
    armor: 45,
    mr: 45,
    range: 2,
  },
  {
    name: "Ambessa",
    cost: 5,
    traits: ["Conqueror", "Dominator"],
    role: "Carry",
    image: "/champions/ambessa.png",
    hp: 900,
    ad: 90,
    ap: 0,
    armor: 50,
    mr: 50,
    range: 1,
  },
  {
    name: "Mel",
    cost: 4,
    traits: ["Conqueror", "Sorcerer"],
    role: "Support",
    image: "/champions/mel.png",
    hp: 600,
    ad: 40,
    ap: 75,
    armor: 30,
    mr: 30,
    range: 3,
  },
]

const items = [
  {
    name: "Infinity Edge",
    components: ["B.F. Sword", "Glove"],
    effect: "+75% Crit Damage",
    image: "/items/infinity-edge.png",
  },
  { name: "Rabadon's Deathcap", components: ["Rod", "Rod"], effect: "+80 AP", image: "/items/rabadons.png" },
  {
    name: "Guardian Angel",
    components: ["B.F. Sword", "Chain Vest"],
    effect: "Revive with 500 HP",
    image: "/items/guardian-angel.png",
  },
  {
    name: "Hextech Gunblade",
    components: ["B.F. Sword", "Rod"],
    effect: "Heal for 33% damage dealt",
    image: "/items/hextech-gunblade.png",
  },
  {
    name: "Morellonomicon",
    components: ["Rod", "Giant's Belt"],
    effect: "Burn enemies for 1% max HP",
    image: "/items/morello.png",
  },
  {
    name: "Bramble Vest",
    components: ["Chain Vest", "Chain Vest"],
    effect: "Reflect 100 damage",
    image: "/items/bramble-vest.png",
  },
]

const traits = [
  { name: "Arcane", levels: [3, 5, 7], description: "Tăng sát thương phép cho toàn đội", color: "text-purple-400" },
  { name: "Dominator", levels: [2, 4, 6], description: "Tăng sát thương khi HP thấp", color: "text-red-400" },
  { name: "Enforcer", levels: [2, 4, 6], description: "Tăng armor và magic resist", color: "text-blue-400" },
  { name: "Black Rose", levels: [3, 5, 7, 10], description: "Triệu hồi minion hỗ trợ", color: "text-pink-400" },
  { name: "Sorcerer", levels: [2, 4, 6, 8], description: "Tăng ability power", color: "text-cyan-400" },
  { name: "Rebel", levels: [3, 5, 7], description: "Tăng max HP và regen", color: "text-orange-400" },
  { name: "Sniper", levels: [2, 4, 6], description: "Tăng tầm đánh và crit chance", color: "text-green-400" },
  { name: "Conqueror", levels: [2, 4, 6], description: "Tăng AD và AS sau khi giết địch", color: "text-yellow-400" },
]

interface TeamSlot {
  champion: (typeof champions)[0] | null
  position: { x: number; y: number }
  items: string[]
  stars: number
}

export function TeamBuilder() {
  const [team, setTeam] = useState<TeamSlot[]>(
    Array.from({ length: 9 }, (_, i) => ({
      champion: null,
      position: { x: i % 3, y: Math.floor(i / 3) },
      items: [],
      stars: 1,
    })),
  )
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCost, setSelectedCost] = useState("all")
  const [selectedRole, setSelectedRole] = useState("all")
  const [teamName, setTeamName] = useState("My Team Comp")

  const filteredChampions = champions.filter((champion) => {
    const matchesSearch = champion.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCost = selectedCost === "all" || champion.cost.toString() === selectedCost
    const matchesRole = selectedRole === "all" || champion.role === selectedRole
    return matchesSearch && matchesCost && matchesRole
  })

  const addChampionToTeam = (champion: (typeof champions)[0]) => {
    const emptySlot = team.find((slot) => slot.champion === null)
    if (emptySlot) {
      setTeam((prev) => prev.map((slot) => (slot === emptySlot ? { ...slot, champion, stars: 1, items: [] } : slot)))
    }
  }

  const removeChampionFromTeam = (index: number) => {
    setTeam((prev) => prev.map((slot, i) => (i === index ? { ...slot, champion: null, items: [], stars: 1 } : slot)))
  }

  const updateChampionStars = (index: number, stars: number) => {
    setTeam((prev) => prev.map((slot, i) => (i === index ? { ...slot, stars } : slot)))
  }

  const getActiveTraits = () => {
    const traitCounts: Record<string, number> = {}
    team.forEach((slot) => {
      if (slot.champion) {
        slot.champion.traits.forEach((trait) => {
          traitCounts[trait] = (traitCounts[trait] || 0) + 1
        })
      }
    })

    return traits
      .map((trait) => {
        const count = traitCounts[trait.name] || 0
        const activeLevel = trait.levels.filter((level) => count >= level).pop() || 0
        return {
          ...trait,
          count,
          activeLevel,
          isActive: activeLevel > 0,
        }
      })
      .filter((trait) => trait.count > 0)
  }

  const getTotalCost = () => {
    return team.reduce((total, slot) => {
      if (slot.champion) {
        return total + slot.champion.cost * slot.stars
      }
      return total
    }, 0)
  }

  const getTeamPower = () => {
    const activeTraits = getActiveTraits()
    const basePower = getTotalCost() * 10
    const traitBonus = activeTraits.reduce((bonus, trait) => bonus + trait.activeLevel * 50, 0)
    return basePower + traitBonus
  }

  const getTeamStats = () => {
    const totalHP = team.reduce((sum, slot) => (slot.champion ? sum + slot.champion.hp * slot.stars : sum), 0)
    const totalAD = team.reduce((sum, slot) => (slot.champion ? sum + slot.champion.ad * slot.stars : sum), 0)
    const totalAP = team.reduce((sum, slot) => (slot.champion ? sum + slot.champion.ap * slot.stars : sum), 0)
    const totalArmor = team.reduce((sum, slot) => (slot.champion ? sum + slot.champion.armor : sum), 0)
    const totalMR = team.reduce((sum, slot) => (slot.champion ? sum + slot.champion.mr : sum), 0)

    return { totalHP, totalAD, totalAP, totalArmor, totalMR }
  }

  const getRoleDistribution = () => {
    const roles = { Carry: 0, Tank: 0, Support: 0 }
    team.forEach((slot) => {
      if (slot.champion) {
        roles[slot.champion.role as keyof typeof roles]++
      }
    })
    return roles
  }

  return (
    <div className="mb-12">
      <Card className="border-tft-cyan/20 bg-gradient-to-br from-background via-background/95 to-tft-cyan/5">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-3xl flex items-center bg-gradient-to-r from-tft-cyan to-tft-gold bg-clip-text text-transparent">
              <Wrench className="h-8 w-8 mr-3 text-tft-cyan" />
              Team Builder Pro
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                className="border-tft-gold text-tft-gold hover:bg-tft-gold/10 bg-transparent"
              >
                <Save className="h-4 w-4 mr-1" />
                Lưu
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-tft-cyan text-tft-cyan hover:bg-tft-cyan/10 bg-transparent"
              >
                <Share className="h-4 w-4 mr-1" />
                Chia sẻ
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="builder" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-background/50">
              <TabsTrigger value="builder" className="data-[state=active]:bg-tft-cyan/20">
                Team Builder
              </TabsTrigger>
              <TabsTrigger value="analysis" className="data-[state=active]:bg-tft-gold/20">
                Phân tích
              </TabsTrigger>
              <TabsTrigger value="positioning" className="data-[state=active]:bg-purple-500/20">
                Positioning
              </TabsTrigger>
              <TabsTrigger value="items" className="data-[state=active]:bg-green-500/20">
                Items
              </TabsTrigger>
            </TabsList>

            <TabsContent value="builder" className="mt-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Champion Pool */}
                <div className="lg:col-span-1">
                  <div className="mb-4 space-y-2">
                    <Input
                      placeholder="Tìm champion..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-background/50 border-tft-cyan/30"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <Select value={selectedCost} onValueChange={setSelectedCost}>
                        <SelectTrigger className="bg-background/50 border-tft-cyan/30">
                          <SelectValue placeholder="Cost" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Tất cả cost</SelectItem>
                          <SelectItem value="1">1 cost</SelectItem>
                          <SelectItem value="2">2 cost</SelectItem>
                          <SelectItem value="3">3 cost</SelectItem>
                          <SelectItem value="4">4 cost</SelectItem>
                          <SelectItem value="5">5 cost</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={selectedRole} onValueChange={setSelectedRole}>
                        <SelectTrigger className="bg-background/50 border-tft-cyan/30">
                          <SelectValue placeholder="Role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Tất cả role</SelectItem>
                          <SelectItem value="Carry">Carry</SelectItem>
                          <SelectItem value="Tank">Tank</SelectItem>
                          <SelectItem value="Support">Support</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="max-h-96 overflow-y-auto space-y-2">
                    {filteredChampions.map((champion) => (
                      <Card
                        key={champion.name}
                        className="cursor-pointer hover:border-tft-cyan/40 transition-all hover:shadow-lg hover:shadow-tft-cyan/20 bg-background/80"
                        onClick={() => addChampionToTeam(champion)}
                      >
                        <CardContent className="p-3">
                          <div className="flex items-center space-x-3">
                            <div className="relative">
                              <img
                                src={`/abstract-geometric-shapes.png?height=48&width=48&query=${champion.name} TFT champion portrait`}
                                alt={champion.name}
                                className="w-12 h-12 rounded border-2 border-tft-cyan/40"
                              />
                              <div className="absolute -top-1 -right-1 bg-tft-gold text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                {champion.cost}
                              </div>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h4 className="font-semibold text-sm">{champion.name}</h4>
                                <Badge
                                  variant="secondary"
                                  className={`text-xs ${
                                    champion.role === "Carry"
                                      ? "bg-red-500/20 text-red-400"
                                      : champion.role === "Tank"
                                        ? "bg-blue-500/20 text-blue-400"
                                        : "bg-green-500/20 text-green-400"
                                  }`}
                                >
                                  {champion.role}
                                </Badge>
                              </div>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {champion.traits.map((trait) => {
                                  const traitInfo = traits.find((t) => t.name === trait)
                                  return (
                                    <Badge
                                      key={trait}
                                      variant="outline"
                                      className={`text-xs ${traitInfo?.color || "text-muted-foreground"}`}
                                    >
                                      {trait}
                                    </Badge>
                                  )
                                })}
                              </div>
                              <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                <span>HP: {champion.hp}</span>
                                <span>AD: {champion.ad}</span>
                                {champion.ap > 0 && <span>AP: {champion.ap}</span>}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Team Composition */}
                <div className="lg:col-span-2">
                  <div className="mb-4">
                    <Input
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      className="text-lg font-semibold bg-background/50 border-tft-gold/30"
                      placeholder="Tên đội hình..."
                    />
                  </div>

                  {/* Team Stats */}
                  <div className="grid grid-cols-4 gap-3 mb-6">
                    <Card className="bg-gradient-to-br from-tft-cyan/10 to-tft-cyan/5 border-tft-cyan/20">
                      <CardContent className="p-3 text-center">
                        <div className="text-xl font-bold text-tft-cyan">{getTotalCost()}g</div>
                        <div className="text-xs text-muted-foreground">Tổng cost</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-tft-gold/10 to-tft-gold/5 border-tft-gold/20">
                      <CardContent className="p-3 text-center">
                        <div className="text-xl font-bold text-tft-gold">{getTeamPower()}</div>
                        <div className="text-xs text-muted-foreground">Power</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
                      <CardContent className="p-3 text-center">
                        <div className="text-xl font-bold text-green-400">
                          {team.filter((s) => s.champion).length}/9
                        </div>
                        <div className="text-xs text-muted-foreground">Champions</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border-purple-500/20">
                      <CardContent className="p-3 text-center">
                        <div className="text-xl font-bold text-purple-400">
                          {getActiveTraits().filter((t) => t.isActive).length}
                        </div>
                        <div className="text-xs text-muted-foreground">Traits</div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Team Grid */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {team.map((slot, index) => (
                      <Card
                        key={index}
                        className={`aspect-square ${
                          slot.champion
                            ? "border-tft-cyan/40 bg-gradient-to-br from-tft-cyan/10 to-tft-cyan/5 shadow-lg shadow-tft-cyan/10"
                            : "border-dashed border-muted-foreground/30 bg-muted/10 hover:bg-muted/20 transition-colors"
                        }`}
                      >
                        <CardContent className="p-2 h-full flex flex-col">
                          {slot.champion ? (
                            <>
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex">
                                  {Array.from({ length: 3 }).map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`h-3 w-3 cursor-pointer transition-colors ${
                                        i < slot.stars
                                          ? "fill-tft-gold text-tft-gold"
                                          : "text-muted-foreground hover:text-tft-gold/50"
                                      }`}
                                      onClick={() => updateChampionStars(index, i + 1)}
                                    />
                                  ))}
                                </div>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-6 w-6 p-0 text-red-400 hover:text-red-300 hover:bg-red-500/10"
                                  onClick={() => removeChampionFromTeam(index)}
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>

                              <div className="flex-1 flex flex-col items-center justify-center">
                                <div className="relative mb-2">
                                  <img
                                    src={`/abstract-geometric-shapes.png?height=40&width=40&query=${slot.champion.name} TFT champion portrait`}
                                    alt={slot.champion.name}
                                    className="w-10 h-10 rounded border-2 border-tft-cyan/40"
                                  />
                                  {slot.stars > 1 && (
                                    <div className="absolute -top-1 -right-1">
                                      <Crown className="h-3 w-3 text-tft-gold" />
                                    </div>
                                  )}
                                </div>
                                <div className="text-xs font-semibold text-center">{slot.champion.name}</div>
                                <Badge
                                  variant="secondary"
                                  className={`text-xs mt-1 ${
                                    slot.champion.cost >= 4
                                      ? "bg-tft-gold/20 text-tft-gold"
                                      : "bg-tft-cyan/20 text-tft-cyan"
                                  }`}
                                >
                                  {slot.champion.cost}g
                                </Badge>
                              </div>
                            </>
                          ) : (
                            <div className="h-full flex items-center justify-center">
                              <Plus className="h-8 w-8 text-muted-foreground/50" />
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Active Traits */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center">
                      <Zap className="h-4 w-4 mr-2 text-tft-gold" />
                      Active Traits
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {getActiveTraits().map((trait) => (
                        <Card
                          key={trait.name}
                          className={`${
                            trait.isActive
                              ? "border-tft-cyan/40 bg-gradient-to-br from-tft-cyan/10 to-tft-cyan/5 shadow-md shadow-tft-cyan/10"
                              : "border-muted bg-muted/5"
                          }`}
                        >
                          <CardContent className="p-3">
                            <div className="flex items-center justify-between mb-1">
                              <span className={`font-medium text-sm ${trait.color}`}>{trait.name}</span>
                              <Badge className={`${trait.isActive ? "bg-tft-cyan text-black" : "bg-muted"}`}>
                                {trait.count}/{trait.activeLevel || trait.levels[0]}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{trait.description}</p>
                            {trait.isActive && (
                              <div className="mt-1">
                                <Badge variant="outline" className="text-xs text-tft-gold border-tft-gold/50">
                                  Level {trait.activeLevel}
                                </Badge>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="analysis" className="mt-6">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
                  <CardHeader>
                    <CardTitle className="flex items-center text-blue-400">
                      <Shield className="h-5 w-5 mr-2" />
                      Phòng thủ
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Tổng HP:</span>
                        <span className="font-semibold text-blue-400">{getTeamStats().totalHP.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tổng Armor:</span>
                        <span className="font-semibold text-blue-400">{getTeamStats().totalArmor}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Magic Resist:</span>
                        <span className="font-semibold text-blue-400">{getTeamStats().totalMR}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Điểm phòng thủ:</span>
                        <Badge className="bg-tft-gold text-black font-bold">
                          {getTeamStats().totalHP > 5000 ? "S" : getTeamStats().totalHP > 3000 ? "A" : "B"}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20">
                  <CardHeader>
                    <CardTitle className="flex items-center text-red-400">
                      <Sword className="h-5 w-5 mr-2" />
                      Tấn công
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Tổng AD:</span>
                        <span className="font-semibold text-red-400">{getTeamStats().totalAD}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tổng AP:</span>
                        <span className="font-semibold text-red-400">{getTeamStats().totalAP}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>DPS ước tính:</span>
                        <span className="font-semibold text-red-400">
                          {(getTeamStats().totalAD * 1.5 + getTeamStats().totalAP * 2).toFixed(0)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Điểm tấn công:</span>
                        <Badge className="bg-tft-gold text-black font-bold">
                          {getTeamStats().totalAD + getTeamStats().totalAP > 600
                            ? "S"
                            : getTeamStats().totalAD + getTeamStats().totalAP > 400
                              ? "A"
                              : "B"}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border-purple-500/20">
                  <CardHeader>
                    <CardTitle className="flex items-center text-purple-400">
                      <Target className="h-5 w-5 mr-2" />
                      Cân bằng
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {Object.entries(getRoleDistribution()).map(([role, count]) => (
                        <div key={role} className="flex justify-between">
                          <span>{role}:</span>
                          <span
                            className={`font-semibold ${
                              role === "Carry" ? "text-red-400" : role === "Tank" ? "text-blue-400" : "text-green-400"
                            }`}
                          >
                            {count}
                          </span>
                        </div>
                      ))}
                      <div className="flex justify-between">
                        <span>Cân bằng:</span>
                        <Badge className="bg-tft-gold text-black font-bold">
                          {getRoleDistribution().Carry >= 2 && getRoleDistribution().Tank >= 1
                            ? "Tốt"
                            : "Cần cải thiện"}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Champion Stats */}
              <Card className="mt-6 bg-gradient-to-br from-background via-background/95 to-tft-gold/5">
                <CardHeader>
                  <CardTitle>Chi tiết Champions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {team
                      .filter((slot) => slot.champion)
                      .map((slot, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-background/50 rounded-lg border border-tft-cyan/20"
                        >
                          <div className="flex items-center space-x-3">
                            <img
                              src={`/abstract-geometric-shapes.png?height=32&width=32&query=${slot.champion!.name} TFT champion portrait`}
                              alt={slot.champion!.name}
                              className="w-8 h-8 rounded border border-tft-cyan/40"
                            />
                            <div>
                              <div className="font-semibold">{slot.champion!.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {slot.stars}⭐ • {slot.champion!.role}
                              </div>
                            </div>
                          </div>
                          <div className="text-right text-sm">
                            <div>HP: {(slot.champion!.hp * slot.stars).toLocaleString()}</div>
                            <div>
                              AD: {slot.champion!.ad * slot.stars} • AP: {slot.champion!.ap * slot.stars}
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="positioning" className="mt-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-4">Positioning Grid - Hexagon Board</h3>
                <div className="grid grid-cols-7 gap-2 max-w-md mx-auto mb-6">
                  {Array.from({ length: 28 }).map((_, index) => {
                    const row = Math.floor(index / 7)
                    const col = index % 7
                    const teamSlot = team.find((slot) => slot.position.x === col && slot.position.y === row)
                    const isPlayerSide = row >= 4

                    return (
                      <div
                        key={index}
                        className={`aspect-square border-2 rounded flex items-center justify-center text-xs font-medium transition-all ${
                          teamSlot?.champion
                            ? "bg-tft-cyan/20 border-tft-cyan text-tft-cyan shadow-lg shadow-tft-cyan/20"
                            : isPlayerSide
                              ? "border-tft-gold/30 bg-tft-gold/5 hover:bg-tft-gold/10"
                              : "border-muted bg-muted/10"
                        }`}
                      >
                        {teamSlot?.champion ? (
                          <div className="text-center">
                            <div>{teamSlot.champion.name[0]}</div>
                            <div className="text-xs">★{teamSlot.stars}</div>
                          </div>
                        ) : isPlayerSide ? (
                          <Plus className="h-4 w-4 text-tft-gold/50" />
                        ) : (
                          ""
                        )}
                      </div>
                    )
                  })}
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Positioning Tips</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm space-y-2">
                      <p>• Đặt Carry ở hàng sau để tránh bị tập trung</p>
                      <p>• Tank đứng đầu để hấp thụ sát thương</p>
                      <p>• Support ở giữa để buff toàn đội</p>
                      <p>• Tránh đặt quá nhiều unit cùng 1 hàng</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Counter Positioning</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm space-y-2">
                      <p>• Chống Assassin: Spread formation</p>
                      <p>• Chống AOE: Avoid clustering</p>
                      <p>• Chống Backline: Tank wall</p>
                      <p>• Flexible positioning theo meta</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="items" className="mt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recommended Items</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {items.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center space-x-3 p-3 bg-background/50 rounded-lg border border-tft-cyan/20"
                        >
                          <img
                            src={`/abstract-geometric-shapes.png?height=32&width=32&query=${item.name} TFT item icon`}
                            alt={item.name}
                            className="w-8 h-8 rounded border border-tft-gold/40"
                          />
                          <div className="flex-1">
                            <div className="font-semibold text-sm">{item.name}</div>
                            <div className="text-xs text-muted-foreground">{item.components.join(" + ")}</div>
                            <div className="text-xs text-tft-gold">{item.effect}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Item Priority</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                        <div className="font-semibold text-red-400 text-sm">Carry Items (Ưu tiên cao)</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Infinity Edge, Rabadon's, Hextech Gunblade
                        </div>
                      </div>
                      <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                        <div className="font-semibold text-blue-400 text-sm">Tank Items (Ưu tiên trung)</div>
                        <div className="text-xs text-muted-foreground mt-1">Guardian Angel, Bramble Vest, Warmog's</div>
                      </div>
                      <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                        <div className="font-semibold text-green-400 text-sm">Utility Items (Ưu tiên thấp)</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Morellonomicon, Zephyr, Shroud of Stillness
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
