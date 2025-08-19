"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Trophy, Medal, Award, Crown, Star, TrendingUp } from "lucide-react"

const leaderboardData = {
  monthly: [
    {
      rank: 1,
      player: "TFT_Master_VN",
      points: 2847,
      wins: 28,
      tournaments: 12,
      winRate: 85.2,
      avatar: "/avatars/player1.png",
      title: "Grandmaster",
      trend: "up",
      trendValue: 3,
    },
    {
      rank: 2,
      player: "StrategicGamer",
      points: 2634,
      wins: 24,
      tournaments: 11,
      winRate: 78.9,
      avatar: "/avatars/player2.png",
      title: "Master",
      trend: "up",
      trendValue: 1,
    },
    {
      rank: 3,
      player: "MetaHunter2025",
      points: 2456,
      wins: 22,
      tournaments: 10,
      winRate: 76.3,
      avatar: "/avatars/player3.png",
      title: "Diamond I",
      trend: "stable",
      trendValue: 0,
    },
    {
      rank: 4,
      player: "TacticsLord",
      points: 2298,
      wins: 19,
      tournaments: 9,
      winRate: 73.1,
      avatar: "/avatars/player4.png",
      title: "Diamond II",
      trend: "down",
      trendValue: -2,
    },
    {
      rank: 5,
      player: "ChessboardKing",
      points: 2156,
      wins: 18,
      tournaments: 8,
      winRate: 71.8,
      avatar: "/avatars/player5.png",
      title: "Diamond III",
      trend: "up",
      trendValue: 2,
    },
  ],
  weekly: [
    {
      rank: 1,
      player: "WeeklyChamp",
      points: 456,
      wins: 8,
      tournaments: 3,
      winRate: 88.9,
      avatar: "/avatars/weekly1.png",
      title: "Master",
      trend: "up",
      trendValue: 5,
    },
    {
      rank: 2,
      player: "FastClimber",
      points: 398,
      wins: 7,
      tournaments: 3,
      winRate: 82.4,
      avatar: "/avatars/weekly2.png",
      title: "Diamond I",
      trend: "up",
      trendValue: 3,
    },
    {
      rank: 3,
      player: "ConsistentWin",
      points: 367,
      wins: 6,
      tournaments: 2,
      winRate: 85.7,
      avatar: "/avatars/weekly3.png",
      title: "Diamond II",
      trend: "stable",
      trendValue: 0,
    },
  ],
  allTime: [
    {
      rank: 1,
      player: "LegendaryTFT",
      points: 15847,
      wins: 156,
      tournaments: 67,
      winRate: 89.2,
      avatar: "/avatars/legend1.png",
      title: "Challenger",
      trend: "up",
      trendValue: 1,
    },
    {
      rank: 2,
      player: "EternalChampion",
      points: 14923,
      wins: 142,
      tournaments: 63,
      winRate: 87.8,
      avatar: "/avatars/legend2.png",
      title: "Grandmaster",
      trend: "stable",
      trendValue: 0,
    },
    {
      rank: 3,
      player: "TFT_Immortal",
      points: 13756,
      wins: 134,
      tournaments: 59,
      winRate: 86.4,
      avatar: "/avatars/legend3.png",
      title: "Grandmaster",
      trend: "up",
      trendValue: 2,
    },
  ],
}

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="h-6 w-6 text-tft-gold" />
    case 2:
      return <Trophy className="h-6 w-6 text-gray-400" />
    case 3:
      return <Medal className="h-6 w-6 text-amber-600" />
    default:
      return <Award className="h-5 w-5 text-muted-foreground" />
  }
}

const getRankColor = (rank: number) => {
  switch (rank) {
    case 1:
      return "text-tft-gold"
    case 2:
      return "text-gray-400"
    case 3:
      return "text-amber-600"
    default:
      return "text-muted-foreground"
  }
}

const getTrendIcon = (trend: string, value: number) => {
  if (trend === "up") {
    return <TrendingUp className="h-3 w-3 text-green-400" />
  } else if (trend === "down") {
    return <TrendingUp className="h-3 w-3 text-red-400 rotate-180" />
  }
  return <div className="w-3 h-3 rounded-full bg-yellow-400" />
}

export function Leaderboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly")

  return (
    <div className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Bảng xếp hạng <span className="text-tft-gold">Cao thủ</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Theo dõi thành tích của những chiến lược gia hàng đầu và học hỏi từ các cao thủ
        </p>
      </div>

      <Card className="border-tft-gold/20">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center">
            <Trophy className="h-6 w-6 mr-2 text-tft-gold" />
            Leaderboard
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Tabs value={selectedPeriod} onValueChange={setSelectedPeriod} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="weekly">Tuần này</TabsTrigger>
              <TabsTrigger value="monthly">Tháng này</TabsTrigger>
              <TabsTrigger value="allTime">Mọi thời đại</TabsTrigger>
            </TabsList>

            {Object.entries(leaderboardData).map(([period, players]) => (
              <TabsContent key={period} value={period} className="mt-6">
                <div className="space-y-4">
                  {players.map((player, index) => (
                    <Card
                      key={player.rank}
                      className={`transition-all duration-300 ${
                        player.rank <= 3
                          ? "border-tft-gold/40 bg-tft-gold/5 hover:glow-gold"
                          : "hover:border-tft-cyan/40"
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            {/* Rank */}
                            <div className="flex items-center space-x-2">
                              <div className={`text-2xl font-bold ${getRankColor(player.rank)}`}>#{player.rank}</div>
                              {getRankIcon(player.rank)}
                            </div>

                            {/* Player Info */}
                            <div className="flex items-center space-x-3">
                              <Avatar className="h-12 w-12">
                                <AvatarImage src={player.avatar || "/placeholder.svg"} alt={player.player} />
                                <AvatarFallback>{player.player[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="flex items-center space-x-2">
                                  <h3 className="font-semibold text-lg">{player.player}</h3>
                                  <div className="flex items-center space-x-1">
                                    {getTrendIcon(player.trend, player.trendValue)}
                                    <span
                                      className={`text-xs ${
                                        player.trend === "up"
                                          ? "text-green-400"
                                          : player.trend === "down"
                                            ? "text-red-400"
                                            : "text-yellow-400"
                                      }`}
                                    >
                                      {player.trend === "stable" ? "±" : player.trend === "up" ? "+" : ""}
                                      {player.trendValue}
                                    </span>
                                  </div>
                                </div>
                                <Badge variant="outline" className="text-xs">
                                  {player.title}
                                </Badge>
                              </div>
                            </div>
                          </div>

                          {/* Stats */}
                          <div className="grid grid-cols-4 gap-6 text-center">
                            <div>
                              <div className="text-lg font-bold text-tft-gold">{player.points.toLocaleString()}</div>
                              <div className="text-xs text-muted-foreground">Điểm</div>
                            </div>
                            <div>
                              <div className="text-lg font-bold text-tft-cyan">{player.wins}</div>
                              <div className="text-xs text-muted-foreground">Thắng</div>
                            </div>
                            <div>
                              <div className="text-lg font-bold">{player.tournaments}</div>
                              <div className="text-xs text-muted-foreground">Giải đấu</div>
                            </div>
                            <div>
                              <div className="text-lg font-bold text-green-400">{player.winRate}%</div>
                              <div className="text-xs text-muted-foreground">Tỉ lệ thắng</div>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex space-x-2">
                            <Button size="sm" variant="ghost" className="text-tft-cyan hover:text-tft-cyan/80">
                              <Star className="h-4 w-4 mr-1" />
                              Theo dõi
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="text-center mt-8">
                  <Button
                    variant="outline"
                    className="border-tft-cyan text-tft-cyan hover:bg-tft-cyan/10 bg-transparent"
                  >
                    Xem thêm
                  </Button>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
