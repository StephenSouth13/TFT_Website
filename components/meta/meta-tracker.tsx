"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Minus, Eye, Star } from "lucide-react"

const metaComps = [
  {
    id: 1,
    name: "Arcane Dominator",
    tier: "S+",
    winRate: 68.5,
    playRate: 12.3,
    avgPlacement: 3.2,
    trend: "up",
    trendValue: 5.2,
    champions: ["Jayce", "Viktor", "Jinx", "Vi", "Caitlyn"],
    traits: ["Arcane", "Dominator", "Enforcer"],
    cost: 45,
    difficulty: "Medium",
  },
  {
    id: 2,
    name: "Black Rose Sorcerer",
    tier: "S",
    winRate: 64.2,
    playRate: 8.7,
    avgPlacement: 3.4,
    trend: "up",
    trendValue: 2.1,
    champions: ["LeBlanc", "Cassiopeia", "Elise", "Vladimir", "Swain"],
    traits: ["Black Rose", "Sorcerer", "Conqueror"],
    cost: 52,
    difficulty: "Hard",
  },
  {
    id: 3,
    name: "Pit Fighter Bruiser",
    tier: "A",
    winRate: 61.8,
    playRate: 15.6,
    avgPlacement: 3.8,
    trend: "stable",
    trendValue: 0.3,
    champions: ["Vi", "Jinx", "Sevika", "Scar", "Steb"],
    traits: ["Pit Fighter", "Bruiser", "Rebel"],
    cost: 38,
    difficulty: "Easy",
  },
  {
    id: 4,
    name: "Firelight Quickstriker",
    tier: "A",
    winRate: 59.4,
    playRate: 11.2,
    avgPlacement: 4.1,
    trend: "down",
    trendValue: -1.8,
    champions: ["Ekko", "Zeri", "Akali", "Garen", "Leona"],
    traits: ["Firelight", "Quickstriker", "Watcher"],
    cost: 41,
    difficulty: "Medium",
  },
  {
    id: 5,
    name: "Sniper Rebel",
    tier: "B+",
    winRate: 56.7,
    playRate: 9.8,
    avgPlacement: 4.3,
    trend: "up",
    trendValue: 3.4,
    champions: ["Caitlyn", "Jinx", "Powder", "Mylo", "Claggor"],
    traits: ["Sniper", "Rebel", "Family"],
    cost: 35,
    difficulty: "Easy",
  },
]

const getTierColor = (tier: string) => {
  switch (tier) {
    case "S+":
      return "text-tft-gold border-tft-gold bg-tft-gold/10"
    case "S":
      return "text-tft-cyan border-tft-cyan bg-tft-cyan/10"
    case "A":
      return "text-green-400 border-green-400 bg-green-400/10"
    case "B+":
      return "text-blue-400 border-blue-400 bg-blue-400/10"
    default:
      return "text-muted-foreground border-muted-foreground bg-muted/10"
  }
}

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Easy":
      return "text-green-400"
    case "Medium":
      return "text-yellow-400"
    case "Hard":
      return "text-red-400"
    default:
      return "text-muted-foreground"
  }
}

export function MetaTracker() {
  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Bảng xếp hạng Meta</h2>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <div className="w-2 h-2 rounded-full bg-green-400"></div>
          <span>Cập nhật 5 phút trước</span>
        </div>
      </div>

      <div className="grid gap-4">
        {metaComps.map((comp, index) => (
          <Card key={comp.id} className="hover:border-tft-cyan/40 transition-all duration-300">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-12 gap-4 items-center">
                {/* Rank & Tier */}
                <div className="md:col-span-1 flex items-center space-x-3">
                  <div className="text-2xl font-bold text-muted-foreground">#{index + 1}</div>
                  <Badge className={getTierColor(comp.tier)}>{comp.tier}</Badge>
                </div>

                {/* Composition Info */}
                <div className="md:col-span-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold">{comp.name}</h3>
                    <div className="flex items-center">
                      {comp.trend === "up" && <TrendingUp className="h-4 w-4 text-green-400" />}
                      {comp.trend === "down" && <TrendingDown className="h-4 w-4 text-red-400" />}
                      {comp.trend === "stable" && <Minus className="h-4 w-4 text-yellow-400" />}
                      <span
                        className={`text-xs ml-1 ${
                          comp.trend === "up"
                            ? "text-green-400"
                            : comp.trend === "down"
                              ? "text-red-400"
                              : "text-yellow-400"
                        }`}
                      >
                        {comp.trend === "stable" ? "±" : comp.trend === "up" ? "+" : ""}
                        {comp.trendValue}%
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-2">
                    {comp.traits.map((trait) => (
                      <Badge key={trait} variant="secondary" className="text-xs">
                        {trait}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span>
                      Cost: <span className="text-tft-gold">{comp.cost}g</span>
                    </span>
                    <span>
                      Độ khó: <span className={getDifficultyColor(comp.difficulty)}>{comp.difficulty}</span>
                    </span>
                  </div>
                </div>

                {/* Champions */}
                <div className="md:col-span-3">
                  <div className="flex flex-wrap gap-1">
                    {comp.champions.map((champion) => (
                      <div key={champion} className="flex items-center space-x-1 bg-muted/50 rounded px-2 py-1">
                        <div className="w-6 h-6 bg-tft-cyan/20 rounded border border-tft-cyan/40 flex items-center justify-center">
                          <span className="text-xs font-medium">{champion[0]}</span>
                        </div>
                        <span className="text-xs">{champion}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="md:col-span-3">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-tft-cyan">{comp.winRate}%</div>
                      <div className="text-xs text-muted-foreground">Tỉ lệ thắng</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-tft-gold">{comp.playRate}%</div>
                      <div className="text-xs text-muted-foreground">Độ phổ biến</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold">{comp.avgPlacement}</div>
                      <div className="text-xs text-muted-foreground">Vị trí TB</div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="md:col-span-1 flex flex-col space-y-2">
                  <Button size="sm" variant="ghost" className="text-tft-cyan hover:text-tft-cyan/80">
                    <Eye className="h-4 w-4 mr-1" />
                    Xem
                  </Button>
                  <Button size="sm" variant="ghost" className="text-tft-gold hover:text-tft-gold/80">
                    <Star className="h-4 w-4 mr-1" />
                    Lưu
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center mt-8">
        <Button variant="outline" className="border-tft-cyan text-tft-cyan hover:bg-tft-cyan/10 bg-transparent">
          Xem thêm đội hình
        </Button>
      </div>
    </div>
  )
}
