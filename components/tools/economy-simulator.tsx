"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, DollarSign, Target, Calculator, Info, Trophy, Zap, BarChart3 } from "lucide-react"

const championOdds = {
  2: { 1: 100, 2: 0, 3: 0, 4: 0, 5: 0 },
  3: { 1: 75, 2: 25, 3: 0, 4: 0, 5: 0 },
  4: { 1: 55, 2: 30, 3: 15, 4: 0, 5: 0 },
  5: { 1: 45, 2: 33, 3: 20, 4: 2, 5: 0 },
  6: { 1: 30, 2: 40, 3: 25, 4: 5, 5: 0 },
  7: { 1: 19, 2: 30, 3: 40, 4: 10, 5: 1 },
  8: { 1: 17, 2: 24, 3: 32, 4: 24, 5: 3 },
  9: { 1: 15, 2: 18, 3: 25, 4: 30, 5: 12 },
  10: { 1: 5, 2: 10, 3: 20, 4: 40, 5: 25 },
  11: { 1: 1, 2: 2, 3: 12, 4: 50, 5: 35 },
}

const championPool = {
  1: { total: 30, copies: 22, maxStars: 3 },
  2: { total: 25, copies: 20, maxStars: 2 },
  3: { total: 18, copies: 17, maxStars: 2 },
  4: { total: 10, copies: 10, maxStars: 1 },
  5: { total: 9, copies: 9, maxStars: 1 },
}

const interestTable = [
  { gold: "0-9", interest: 0 },
  { gold: "10-19", interest: 1 },
  { gold: "20-29", interest: 2 },
  { gold: "30-39", interest: 3 },
  { gold: "40-49", interest: 4 },
  { gold: "50+", interest: 5 },
]

const streakRewards = [
  { streak: "1 trận", gold: 0 },
  { streak: "2 trận", gold: 1 },
  { streak: "3 trận", gold: 1 },
  { streak: "4 trận", gold: 1 },
  { streak: "5 trận", gold: 2 },
  { streak: "6+ trận", gold: 3 },
]

const roundRewards = [
  { round: "1-2, 1-3", gold: 2 },
  { round: "1-4", gold: 3 },
  { round: "2-1", gold: 4 },
  { round: "2-2+", gold: 5 },
]

const expTable = [
  { level: 1, totalExp: 0, expNeeded: 0 },
  { level: 2, totalExp: 0, expNeeded: 0 },
  { level: 3, totalExp: 2, expNeeded: 2 },
  { level: 4, totalExp: 6, expNeeded: 4 },
  { level: 5, totalExp: 10, expNeeded: 4 },
  { level: 6, totalExp: 20, expNeeded: 10 },
  { level: 7, totalExp: 36, expNeeded: 16 },
  { level: 8, totalExp: 56, expNeeded: 20 },
  { level: 9, totalExp: 80, expNeeded: 24 },
  { level: 10, totalExp: 80, expNeeded: 0 },
  { level: 11, totalExp: 80, expNeeded: 0 },
]

export function EconomySimulator() {
  const [currentLevel, setCurrentLevel] = useState(5)
  const [currentGold, setCurrentGold] = useState(50)
  const [currentExp, setCurrentExp] = useState(10)
  const [targetChampion, setTargetChampion] = useState({ cost: 4, stars: 2 })
  const [rollCount, setRollCount] = useState(10)
  const [winStreak, setWinStreak] = useState(0)
  const [loseStreak, setLoseStreak] = useState(0)

  const calculateRollProbability = () => {
    const odds = championOdds[currentLevel as keyof typeof championOdds]
    const costOdds = odds[targetChampion.cost as keyof typeof odds] || 0
    const singleRollChance = costOdds / 100
    const noHitChance = Math.pow(1 - singleRollChance, rollCount)
    const hitChance = (1 - noHitChance) * 100

    const expectedRollsToHit = 1 / singleRollChance
    const expectedCost = Math.min(expectedRollsToHit * 2, rollCount * 2)

    return {
      singleRoll: costOdds,
      multipleRolls: hitChance,
      expectedCost: Math.round(expectedCost),
      expectedRolls: Math.round(expectedRollsToHit),
    }
  }

  const calculateLevelingCost = (fromLevel: number, toLevel: number) => {
    let totalCost = 0
    for (let i = fromLevel; i < toLevel && i < expTable.length; i++) {
      const expNeeded = expTable[i]?.expNeeded || 0
      totalCost += Math.ceil(expNeeded / 4) * 4 // 4 gold = 4 exp
    }
    return totalCost
  }

  const calculateInterest = (gold: number) => {
    return Math.min(Math.floor(gold / 10), 5)
  }

  const getStreakGold = () => {
    const maxStreak = Math.max(winStreak, loseStreak)
    if (maxStreak <= 1) return 0
    if (maxStreak <= 4) return 1
    if (maxStreak === 5) return 2
    return 3
  }

  const getOptimalStrategy = () => {
    const rollProb = calculateRollProbability()
    const levelCost = calculateLevelingCost(currentLevel, currentLevel + 1)
    const interest = calculateInterest(currentGold)
    const nextLevelOdds = championOdds[(currentLevel + 1) as keyof typeof championOdds]
    const nextLevelChance = nextLevelOdds ? nextLevelOdds[targetChampion.cost as keyof typeof nextLevelOdds] || 0 : 0

    if (currentLevel < 10 && nextLevelChance > rollProb.singleRoll * 1.5 && currentGold >= levelCost + 20) {
      return {
        action: "Level Up",
        reason: `Tăng tỉ lệ từ ${rollProb.singleRoll}% lên ${nextLevelChance}%`,
        priority: "Cao",
        color: "bg-blue-500",
      }
    } else if (rollProb.singleRoll >= 20 && currentGold >= 30) {
      return {
        action: "Roll",
        reason: `Tỉ lệ ${rollProb.singleRoll}% khá tốt, dự kiến ${rollProb.expectedRolls} rolls`,
        priority: "Trung bình",
        color: "bg-yellow-500",
      }
    } else if (currentGold < 50 && interest < 5) {
      return {
        action: "Eco",
        reason: `Tích lũy gold để tối đa interest (hiện tại: ${interest}g)`,
        priority: "Cao",
        color: "bg-green-500",
      }
    } else {
      return {
        action: "Hold",
        reason: "Giữ gold, chờ timing tốt hơn",
        priority: "Thấp",
        color: "bg-gray-500",
      }
    }
  }

  const rollProb = calculateRollProbability()
  const strategy = getOptimalStrategy()

  return (
    <div className="mb-12">
      <Card className="border-tft-cyan/20 bg-gradient-to-br from-slate-900/50 to-slate-800/50">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center">
            <TrendingUp className="h-6 w-6 mr-2 text-tft-cyan" />
            Economy Simulator Pro
            <Badge className="ml-2 bg-tft-gold text-black text-xs">DTCL Mùa 15</Badge>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Hệ thống mô phỏng economy hoàn chỉnh với dữ liệu chính thức - Bể tướng: 30★ | 25★★ | 18★★★ | 10★★★★ | 9★★★★★
          </p>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="simulator" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-slate-800/50">
              <TabsTrigger value="simulator" className="data-[state=active]:bg-tft-cyan/20">
                <Calculator className="h-4 w-4 mr-2" />
                Simulator
              </TabsTrigger>
              <TabsTrigger value="odds" className="data-[state=active]:bg-tft-gold/20">
                <Target className="h-4 w-4 mr-2" />
                Tỉ lệ Roll
              </TabsTrigger>
              <TabsTrigger value="economy" className="data-[state=active]:bg-green-500/20">
                <DollarSign className="h-4 w-4 mr-2" />
                Economy
              </TabsTrigger>
              <TabsTrigger value="experience" className="data-[state=active]:bg-purple-500/20">
                <Zap className="h-4 w-4 mr-2" />
                Experience
              </TabsTrigger>
            </TabsList>

            <TabsContent value="simulator" className="mt-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Input Controls */}
                <div className="space-y-6">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Level hiện tại</Label>
                    <Slider
                      value={[currentLevel]}
                      onValueChange={(value) => setCurrentLevel(value[0])}
                      min={2}
                      max={11}
                      step={1}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Level 2</span>
                      <span className="font-semibold text-tft-cyan">Level {currentLevel}</span>
                      <span>Level 11</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="gold" className="text-sm font-medium mb-2 block">
                        Gold hiện tại
                      </Label>
                      <Input
                        id="gold"
                        type="number"
                        value={currentGold}
                        onChange={(e) => setCurrentGold(Number(e.target.value))}
                        min={0}
                        max={100}
                        className="bg-slate-800/50 border-slate-600"
                      />
                    </div>
                    <div>
                      <Label htmlFor="exp" className="text-sm font-medium mb-2 block">
                        EXP hiện tại
                      </Label>
                      <Input
                        id="exp"
                        type="number"
                        value={currentExp}
                        onChange={(e) => setCurrentExp(Number(e.target.value))}
                        min={0}
                        max={80}
                        className="bg-slate-800/50 border-slate-600"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium mb-2 block">Champion mục tiêu</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Label className="text-xs text-muted-foreground">Cost</Label>
                        <Input
                          type="number"
                          value={targetChampion.cost}
                          onChange={(e) => setTargetChampion((prev) => ({ ...prev, cost: Number(e.target.value) }))}
                          min={1}
                          max={5}
                          className="bg-slate-800/50 border-slate-600"
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Stars</Label>
                        <Input
                          type="number"
                          value={targetChampion.stars}
                          onChange={(e) => setTargetChampion((prev) => ({ ...prev, stars: Number(e.target.value) }))}
                          min={1}
                          max={3}
                          className="bg-slate-800/50 border-slate-600"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium mb-2 block">Win Streak</Label>
                      <Input
                        type="number"
                        value={winStreak}
                        onChange={(e) => setWinStreak(Number(e.target.value))}
                        min={0}
                        max={10}
                        className="bg-slate-800/50 border-slate-600"
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-medium mb-2 block">Lose Streak</Label>
                      <Input
                        type="number"
                        value={loseStreak}
                        onChange={(e) => setLoseStreak(Number(e.target.value))}
                        min={0}
                        max={10}
                        className="bg-slate-800/50 border-slate-600"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium mb-2 block">Số lần roll</Label>
                    <Slider
                      value={[rollCount]}
                      onValueChange={(value) => setRollCount(value[0])}
                      min={1}
                      max={50}
                      step={1}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>1 roll</span>
                      <span className="font-semibold text-tft-gold">{rollCount} rolls</span>
                      <span>50 rolls</span>
                    </div>
                  </div>
                </div>

                {/* Results */}
                <div className="space-y-4">
                  <Card className="bg-gradient-to-br from-tft-cyan/20 to-tft-cyan/10 border-tft-cyan/30">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center">
                        <Target className="h-5 w-5 mr-2 text-tft-cyan" />
                        Tỉ lệ thành công
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm">1 roll:</span>
                          <Badge className="bg-tft-cyan text-black font-bold">{rollProb.singleRoll}%</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">{rollCount} rolls:</span>
                          <Badge className="bg-tft-gold text-black font-bold">
                            {rollProb.multipleRolls.toFixed(1)}%
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Dự kiến cần:</span>
                          <Badge variant="outline" className="text-tft-gold border-tft-gold">
                            {rollProb.expectedRolls} rolls
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Chi phí dự kiến:</span>
                          <Badge variant="outline" className="text-orange-400 border-orange-400">
                            {rollProb.expectedCost}g
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-tft-gold/20 to-tft-gold/10 border-tft-gold/30">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center">
                        <DollarSign className="h-5 w-5 mr-2 text-tft-gold" />
                        Thu nhập mỗi turn
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm">Interest:</span>
                          <Badge className="bg-green-500 font-bold">{calculateInterest(currentGold)}g</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Streak bonus:</span>
                          <Badge className="bg-purple-500 font-bold">{getStreakGold()}g</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Round bonus:</span>
                          <Badge className="bg-blue-500 font-bold">2-5g</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">PvP win:</span>
                          <Badge className="bg-orange-500 font-bold">+1g</Badge>
                        </div>
                        <hr className="border-slate-600" />
                        <div className="flex justify-between font-bold">
                          <span className="text-sm">Tổng thu nhập:</span>
                          <Badge className="bg-tft-gold text-black font-bold">
                            {calculateInterest(currentGold) + getStreakGold() + 3}g+
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-green-500/20 to-green-600/10 border-green-500/30">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center">
                        <Calculator className="h-5 w-5 mr-2 text-green-400" />
                        Chiến lược AI
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Hành động:</span>
                          <Badge className={`${strategy.color} text-white font-bold`}>{strategy.action}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground bg-slate-800/50 p-2 rounded">{strategy.reason}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Độ ưu tiên:</span>
                          <Badge variant="outline" className="border-green-400 text-green-400">
                            {strategy.priority}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions */}
                <div>
                  <Card className="bg-slate-800/30 border-slate-600/50">
                    <CardHeader>
                      <CardTitle className="text-lg">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-tft-cyan text-tft-cyan hover:bg-tft-cyan/20 bg-transparent transition-all"
                          onClick={() => setCurrentGold(Math.max(0, currentGold - rollCount * 2))}
                        >
                          Simulate {rollCount} Rolls (-{rollCount * 2}g)
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-tft-gold text-tft-gold hover:bg-tft-gold/20 bg-transparent transition-all"
                          onClick={() => {
                            const cost = calculateLevelingCost(currentLevel, currentLevel + 1)
                            if (currentGold >= cost && currentLevel < 11) {
                              setCurrentGold(currentGold - cost)
                              setCurrentLevel(currentLevel + 1)
                            }
                          }}
                          disabled={currentLevel >= 11}
                        >
                          Level Up (-{currentLevel < 11 ? calculateLevelingCost(currentLevel, currentLevel + 1) : 0}g)
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full bg-transparent hover:bg-slate-700/50 transition-all"
                          onClick={() => {
                            setCurrentLevel(5)
                            setCurrentGold(50)
                            setCurrentExp(10)
                            setRollCount(10)
                            setWinStreak(0)
                            setLoseStreak(0)
                          }}
                        >
                          Reset Simulation
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="mt-4 bg-slate-800/30 border-slate-600/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm flex items-center">
                        <Info className="h-4 w-4 mr-2 text-tft-cyan" />
                        Thông tin bể tướng
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="text-xs space-y-1">
                        <div className="flex justify-between">
                          <span>Tướng {targetChampion.cost}★:</span>
                          <span className="text-tft-gold">
                            {championPool[targetChampion.cost as keyof typeof championPool]?.total || 0} tướng
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Bản sao mỗi tướng:</span>
                          <span className="text-tft-cyan">
                            {championPool[targetChampion.cost as keyof typeof championPool]?.copies || 0} bản
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tối đa 3★ trên sân:</span>
                          <span className="text-orange-400">
                            {championPool[targetChampion.cost as keyof typeof championPool]?.maxStars || 0} tướng
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="odds" className="mt-6">
              <Card className="bg-slate-800/30 border-slate-600/50">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-tft-cyan" />
                    Bảng tỉ lệ roll DTCL Mùa 15
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">Dữ liệu chính thức từ Riot Games</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="grid grid-cols-6 gap-1 text-xs font-medium text-muted-foreground">
                      <span>Level</span>
                      <span>1★ (30)</span>
                      <span>2★ (25)</span>
                      <span>3★ (18)</span>
                      <span>4★ (10)</span>
                      <span>5★ (9)</span>
                    </div>
                    {Object.entries(championOdds).map(([level, odds]) => (
                      <div
                        key={level}
                        className={`grid grid-cols-6 gap-1 text-xs p-2 rounded transition-all ${
                          Number(level) === currentLevel
                            ? "bg-gradient-to-r from-tft-cyan/30 to-tft-gold/20 border border-tft-cyan/60 shadow-lg"
                            : "hover:bg-slate-700/30"
                        }`}
                      >
                        <span className="font-bold text-tft-gold">Level {level}</span>
                        <span className={odds[1] > 0 ? "text-white" : "text-gray-500"}>{odds[1]}%</span>
                        <span className={odds[2] > 0 ? "text-white" : "text-gray-500"}>{odds[2]}%</span>
                        <span className={odds[3] > 0 ? "text-white" : "text-gray-500"}>{odds[3]}%</span>
                        <span className={odds[4] > 0 ? "text-white" : "text-gray-500"}>{odds[4]}%</span>
                        <span className={odds[5] > 0 ? "text-white" : "text-gray-500"}>{odds[5]}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="economy" className="mt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-slate-800/30 border-slate-600/50">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <DollarSign className="h-5 w-5 mr-2 text-green-400" />
                      Bảng lợi tức vàng
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-4 text-xs font-medium text-muted-foreground">
                        <span>Số vàng hiện có</span>
                        <span>Lợi tức vàng</span>
                      </div>
                      {interestTable.map((item, index) => (
                        <div
                          key={index}
                          className={`grid grid-cols-2 gap-4 text-xs p-2 rounded transition-all ${
                            currentGold >= index * 10 && currentGold < (index + 1) * 10
                              ? "bg-gradient-to-r from-green-500/30 to-green-600/20 border border-green-500/60"
                              : "hover:bg-slate-700/30"
                          }`}
                        >
                          <span>{item.gold} vàng</span>
                          <span className="text-green-400 font-bold">+{item.interest} vàng</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/30 border-slate-600/50">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <Trophy className="h-5 w-5 mr-2 text-purple-400" />
                      Thưởng chuỗi thắng/thua
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-4 text-xs font-medium text-muted-foreground">
                        <span>Chuỗi trận</span>
                        <span>Thưởng vàng</span>
                      </div>
                      {streakRewards.map((item, index) => (
                        <div
                          key={index}
                          className={`grid grid-cols-2 gap-4 text-xs p-2 rounded transition-all ${
                            Math.max(winStreak, loseStreak) === index + 1
                              ? "bg-gradient-to-r from-purple-500/30 to-purple-600/20 border border-purple-500/60"
                              : "hover:bg-slate-700/30"
                          }`}
                        >
                          <span>{item.streak}</span>
                          <span className="text-purple-400 font-bold">+{item.gold} vàng</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/30 border-slate-600/50">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2 text-blue-400" />
                      Thưởng vàng theo vòng
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-4 text-xs font-medium text-muted-foreground">
                        <span>Vòng đấu</span>
                        <span>Thưởng vàng</span>
                      </div>
                      {roundRewards.map((item, index) => (
                        <div key={index} className="grid grid-cols-2 gap-4 text-xs p-2 rounded hover:bg-slate-700/30">
                          <span>{item.round}</span>
                          <span className="text-blue-400 font-bold">+{item.gold} vàng</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="experience" className="mt-6">
              <Card className="bg-slate-800/30 border-slate-600/50">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-yellow-400" />
                    Bảng kinh nghiệm cần để lên cấp
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">Mỗi vòng đấu: +2 XP | Mua XP: 4 vàng = 4 XP</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="grid grid-cols-3 gap-4 text-xs font-medium text-muted-foreground">
                      <span>Cấp độ</span>
                      <span>Tổng XP cần</span>
                      <span>XP để lên cấp</span>
                    </div>
                    {expTable.map((item) => (
                      <div
                        key={item.level}
                        className={`grid grid-cols-3 gap-4 text-xs p-2 rounded transition-all ${
                          item.level === currentLevel
                            ? "bg-gradient-to-r from-yellow-500/30 to-yellow-600/20 border border-yellow-500/60"
                            : "hover:bg-slate-700/30"
                        }`}
                      >
                        <span className="font-bold text-yellow-400">Level {item.level}</span>
                        <span>{item.totalExp} XP</span>
                        <span className="text-orange-400">{item.expNeeded > 0 ? `+${item.expNeeded} XP` : "Max"}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
