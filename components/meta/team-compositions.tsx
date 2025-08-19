"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, Target, Zap, Shield, Sword } from "lucide-react"

const teamDetails = {
  name: "Arcane Dominator",
  tier: "S+",
  winRate: 68.5,
  playRate: 12.3,
  avgPlacement: 3.2,
  cost: 45,
  difficulty: "Medium",
  description:
    "Đội hình mạnh mẽ tập trung vào việc kích hoạt trait Arcane và Dominator để tạo ra sát thương khủng khiếp trong team fight.",

  champions: [
    {
      name: "Jayce",
      cost: 5,
      stars: 2,
      items: ["Infinity Edge", "Last Whisper", "Bloodthirster"],
      position: { x: 3, y: 1 },
      role: "Carry",
    },
    {
      name: "Viktor",
      cost: 5,
      stars: 2,
      items: ["Archangel's Staff", "Rabadon's Deathcap", "Blue Buff"],
      position: { x: 1, y: 3 },
      role: "Carry",
    },
    {
      name: "Jinx",
      cost: 4,
      stars: 2,
      items: ["Guinsoo's Rageblade", "Runaan's Hurricane"],
      position: { x: 6, y: 2 },
      role: "Support Carry",
    },
    {
      name: "Vi",
      cost: 3,
      stars: 2,
      items: ["Gargoyle Stoneplate", "Warmog's Armor"],
      position: { x: 2, y: 1 },
      role: "Tank",
    },
    { name: "Caitlyn", cost: 2, stars: 2, items: [], position: { x: 5, y: 3 }, role: "Support" },
    { name: "Ezreal", cost: 1, stars: 2, items: [], position: { x: 4, y: 3 }, role: "Support" },
    { name: "Powder", cost: 1, stars: 2, items: [], position: { x: 1, y: 2 }, role: "Support" },
  ],

  traits: [
    { name: "Arcane", level: 5, description: "Tăng 40% sát thương phép cho toàn đội", active: true },
    { name: "Dominator", level: 3, description: "Tăng 25% sát thương khi HP thấp", active: true },
    { name: "Enforcer", level: 2, description: "Tăng 15% armor và magic resist", active: true },
    { name: "Sniper", level: 2, description: "Tăng 20% tầm đánh", active: false },
  ],

  positioning: {
    frontline: ["Vi", "Jayce"],
    backline: ["Viktor", "Jinx", "Caitlyn", "Ezreal", "Powder"],
  },

  gameplan: {
    early: "Tập trung farm gold và tìm kiếm các champion 1-2 cost để kích hoạt trait cơ bản. Không roll quá nhiều.",
    mid: "Level lên 7-8 và bắt đầu tìm kiếm Jayce và Viktor. Có thể chơi tạm với các champion thay thế.",
    late: "All-in để tìm Jayce và Viktor 2 sao. Tối ưu positioning và items cho team fight cuối game.",
  },

  itemPriority: [
    { champion: "Jayce", items: ["Infinity Edge", "Last Whisper", "Bloodthirster"], priority: "Cao nhất" },
    { champion: "Viktor", items: ["Archangel's Staff", "Rabadon's Deathcap", "Blue Buff"], priority: "Cao" },
    { champion: "Vi", items: ["Gargoyle Stoneplate", "Warmog's Armor", "Dragon's Claw"], priority: "Trung bình" },
  ],
}

export function TeamCompositions() {
  const [selectedTeam, setSelectedTeam] = useState(teamDetails)

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold mb-6">Chi tiết đội hình</h2>

      <Card className="border-tft-cyan/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <CardTitle className="text-2xl">{selectedTeam.name}</CardTitle>
              <Badge className="bg-tft-gold text-black">{selectedTeam.tier}</Badge>
              <Badge variant="outline" className="text-tft-cyan border-tft-cyan">
                {selectedTeam.difficulty}
              </Badge>
            </div>
            <div className="flex items-center space-x-4 text-sm">
              <div className="text-center">
                <div className="text-lg font-bold text-tft-cyan">{selectedTeam.winRate}%</div>
                <div className="text-muted-foreground">Win Rate</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-tft-gold">{selectedTeam.playRate}%</div>
                <div className="text-muted-foreground">Play Rate</div>
              </div>
            </div>
          </div>
          <p className="text-muted-foreground">{selectedTeam.description}</p>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="champions" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="champions">Champions</TabsTrigger>
              <TabsTrigger value="traits">Traits</TabsTrigger>
              <TabsTrigger value="positioning">Positioning</TabsTrigger>
              <TabsTrigger value="items">Items</TabsTrigger>
              <TabsTrigger value="gameplan">Game Plan</TabsTrigger>
            </TabsList>

            <TabsContent value="champions" className="mt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {selectedTeam.champions.map((champion) => (
                  <Card key={champion.name} className="bg-muted/30">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-10 h-10 bg-tft-cyan/20 rounded border border-tft-cyan/40 flex items-center justify-center">
                            <span className="font-medium">{champion.name[0]}</span>
                          </div>
                          <div>
                            <h4 className="font-semibold">{champion.name}</h4>
                            <div className="flex items-center space-x-1">
                              <Badge variant="secondary" className="text-xs">
                                {champion.cost} cost
                              </Badge>
                              <div className="flex">
                                {Array.from({ length: champion.stars }).map((_, i) => (
                                  <Star key={i} className="h-3 w-3 fill-tft-gold text-tft-gold" />
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        <Badge
                          variant="outline"
                          className={
                            champion.role === "Carry"
                              ? "text-tft-gold border-tft-gold"
                              : champion.role === "Tank"
                                ? "text-blue-400 border-blue-400"
                                : "text-muted-foreground border-muted-foreground"
                          }
                        >
                          {champion.role}
                        </Badge>
                      </div>

                      {champion.items.length > 0 && (
                        <div>
                          <h5 className="text-sm font-medium mb-2">Items:</h5>
                          <div className="space-y-1">
                            {champion.items.map((item) => (
                              <div key={item} className="text-xs bg-background/50 rounded px-2 py-1">
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="traits" className="mt-6">
              <div className="grid md:grid-cols-2 gap-4">
                {selectedTeam.traits.map((trait) => (
                  <Card key={trait.name} className={`${trait.active ? "border-tft-cyan/40" : "border-muted"}`}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold flex items-center space-x-2">
                          <span>{trait.name}</span>
                          <Badge className={trait.active ? "bg-tft-cyan text-black" : "bg-muted"}>{trait.level}</Badge>
                        </h4>
                        {trait.active && <Zap className="h-4 w-4 text-tft-gold" />}
                      </div>
                      <p className="text-sm text-muted-foreground">{trait.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="positioning" className="mt-6">
              <div className="space-y-6">
                <div className="bg-muted/30 rounded-lg p-6">
                  <h4 className="font-semibold mb-4 flex items-center">
                    <Target className="h-5 w-5 mr-2 text-tft-cyan" />
                    Sơ đồ đặt quân
                  </h4>

                  {/* Positioning Grid */}
                  <div className="grid grid-cols-7 gap-2 max-w-md mx-auto mb-6">
                    {Array.from({ length: 28 }).map((_, index) => {
                      const row = Math.floor(index / 7)
                      const col = index % 7
                      const champion = selectedTeam.champions.find((c) => c.position.x === col && c.position.y === row)

                      return (
                        <div
                          key={index}
                          className={`aspect-square border-2 rounded flex items-center justify-center text-xs font-medium ${
                            champion
                              ? champion.role === "Carry"
                                ? "bg-tft-gold/20 border-tft-gold text-tft-gold"
                                : champion.role === "Tank"
                                  ? "bg-blue-400/20 border-blue-400 text-blue-400"
                                  : "bg-tft-cyan/20 border-tft-cyan text-tft-cyan"
                              : "border-muted bg-muted/10"
                          }`}
                        >
                          {champion ? champion.name[0] : ""}
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <h5 className="font-semibold mb-2 flex items-center">
                        <Shield className="h-4 w-4 mr-2 text-blue-400" />
                        Frontline
                      </h5>
                      <div className="space-y-1">
                        {selectedTeam.positioning.frontline.map((champion) => (
                          <div key={champion} className="text-sm bg-blue-400/10 rounded px-2 py-1">
                            {champion}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <h5 className="font-semibold mb-2 flex items-center">
                        <Sword className="h-4 w-4 mr-2 text-tft-gold" />
                        Backline
                      </h5>
                      <div className="space-y-1">
                        {selectedTeam.positioning.backline.map((champion) => (
                          <div key={champion} className="text-sm bg-tft-gold/10 rounded px-2 py-1">
                            {champion}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="items" className="mt-6">
              <div className="space-y-4">
                {selectedTeam.itemPriority.map((item) => (
                  <Card key={item.champion}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold">{item.champion}</h4>
                        <Badge
                          className={
                            item.priority === "Cao nhất"
                              ? "bg-red-500"
                              : item.priority === "Cao"
                                ? "bg-orange-500"
                                : "bg-yellow-500"
                          }
                        >
                          {item.priority}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.items.map((itemName) => (
                          <div key={itemName} className="bg-muted/50 rounded px-3 py-1 text-sm">
                            {itemName}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="gameplan" className="mt-6">
              <div className="grid md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center mr-2">
                        <span className="text-green-400 font-bold">E</span>
                      </div>
                      Early Game
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{selectedTeam.gameplan.early}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center mr-2">
                        <span className="text-yellow-400 font-bold">M</span>
                      </div>
                      Mid Game
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{selectedTeam.gameplan.mid}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center mr-2">
                        <span className="text-red-400 font-bold">L</span>
                      </div>
                      Late Game
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{selectedTeam.gameplan.late}</p>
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
