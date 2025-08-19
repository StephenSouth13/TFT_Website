"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Users, Trophy, Search, Filter } from "lucide-react"

const allTournaments = [
  {
    id: 4,
    name: "Daily Ranked Challenge",
    type: "daily",
    status: "ongoing",
    participants: "45/100",
    prizePool: "500 RP",
    startTime: "19:00",
    date: "Hôm nay",
    tier: "Standard",
    format: "Best of 3",
  },
  {
    id: 5,
    name: "Weekend Warriors",
    type: "weekly",
    status: "registration",
    participants: "128/200",
    prizePool: "3,000 RP",
    startTime: "20:00",
    date: "19/08/2025",
    tier: "Premium",
    format: "Swiss System",
  },
  {
    id: 6,
    name: "Midnight Madness",
    type: "special",
    status: "upcoming",
    participants: "67/150",
    prizePool: "2,500 RP + Skin",
    startTime: "00:00",
    date: "21/08/2025",
    tier: "Special",
    format: "Single Elimination",
  },
  {
    id: 7,
    name: "Bronze to Gold Climb",
    type: "weekly",
    status: "registration",
    participants: "89/120",
    prizePool: "1,800 RP",
    startTime: "18:00",
    date: "22/08/2025",
    tier: "Beginner",
    format: "Round Robin",
  },
  {
    id: 8,
    name: "Master Class Tournament",
    type: "monthly",
    status: "upcoming",
    participants: "24/32",
    prizePool: "8,000 RP + Title",
    startTime: "19:30",
    date: "25/08/2025",
    tier: "Elite",
    format: "Double Elimination",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "ongoing":
      return "bg-green-500 text-white"
    case "upcoming":
      return "bg-blue-500 text-white"
    case "registration":
      return "bg-tft-gold text-black"
    case "ended":
      return "bg-gray-500 text-white"
    default:
      return "bg-muted"
  }
}

const getTierColor = (tier: string) => {
  switch (tier) {
    case "Elite":
      return "text-purple-400 border-purple-400 bg-purple-400/10"
    case "Premium":
      return "text-tft-gold border-tft-gold bg-tft-gold/10"
    case "Special":
      return "text-pink-400 border-pink-400 bg-pink-400/10"
    case "Standard":
      return "text-tft-cyan border-tft-cyan bg-tft-cyan/10"
    case "Beginner":
      return "text-green-400 border-green-400 bg-green-400/10"
    default:
      return "text-muted-foreground border-muted-foreground bg-muted/10"
  }
}

export function TournamentList() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTier, setSelectedTier] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  const filteredTournaments = allTournaments.filter((tournament) => {
    const matchesSearch = tournament.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTier = selectedTier === "all" || tournament.tier.toLowerCase() === selectedTier
    const matchesStatus = selectedStatus === "all" || tournament.status === selectedStatus
    return matchesSearch && matchesTier && matchesStatus
  })

  const groupedTournaments = {
    daily: filteredTournaments.filter((t) => t.type === "daily"),
    weekly: filteredTournaments.filter((t) => t.type === "weekly"),
    monthly: filteredTournaments.filter((t) => t.type === "monthly"),
    special: filteredTournaments.filter((t) => t.type === "special"),
  }

  return (
    <div className="py-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">
            Tất cả <span className="text-tft-cyan">Giải đấu</span>
          </h2>
          <p className="text-muted-foreground">Tìm kiếm và tham gia các giải đấu phù hợp với trình độ của bạn</p>
        </div>
      </div>

      {/* Filters */}
      <Card className="mb-8 border-tft-cyan/20">
        <CardContent className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="h-5 w-5 text-tft-cyan" />
            <h3 className="text-lg font-semibold">Bộ lọc</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Tìm kiếm</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Tên giải đấu..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Tier</label>
              <Select value={selectedTier} onValueChange={setSelectedTier}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả tier</SelectItem>
                  <SelectItem value="elite">Elite</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                  <SelectItem value="special">Special</SelectItem>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="beginner">Beginner</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Trạng thái</label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả trạng thái</SelectItem>
                  <SelectItem value="registration">Đang mở đăng ký</SelectItem>
                  <SelectItem value="upcoming">Sắp diễn ra</SelectItem>
                  <SelectItem value="ongoing">Đang diễn ra</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tournament Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">Tất cả</TabsTrigger>
          <TabsTrigger value="daily">Hàng ngày</TabsTrigger>
          <TabsTrigger value="weekly">Hàng tuần</TabsTrigger>
          <TabsTrigger value="monthly">Hàng tháng</TabsTrigger>
          <TabsTrigger value="special">Đặc biệt</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTournaments.map((tournament) => (
              <TournamentCard key={tournament.id} tournament={tournament} />
            ))}
          </div>
        </TabsContent>

        {Object.entries(groupedTournaments).map(([type, tournaments]) => (
          <TabsContent key={type} value={type} className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tournaments.map((tournament) => (
                <TournamentCard key={tournament.id} tournament={tournament} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

function TournamentCard({ tournament }: { tournament: (typeof allTournaments)[0] }) {
  return (
    <Card className="hover:border-tft-cyan/40 transition-all duration-300">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-2">
          <Badge className={getTierColor(tournament.tier)}>{tournament.tier}</Badge>
          <Badge className={getStatusColor(tournament.status)}>
            {tournament.status === "ongoing"
              ? "Đang diễn ra"
              : tournament.status === "upcoming"
                ? "Sắp diễn ra"
                : tournament.status === "registration"
                  ? "Mở đăng ký"
                  : "Đã kết thúc"}
          </Badge>
        </div>
        <CardTitle className="text-lg">{tournament.name}</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground flex items-center">
              <Calendar className="h-3 w-3 mr-1" />
              Ngày:
            </span>
            <span className="font-medium">{tournament.date}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground flex items-center">
              <Users className="h-3 w-3 mr-1" />
              Người chơi:
            </span>
            <span className="font-medium">{tournament.participants}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground flex items-center">
              <Trophy className="h-3 w-3 mr-1" />
              Giải thưởng:
            </span>
            <span className="font-medium text-tft-gold">{tournament.prizePool}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Thể thức:</span>
            <span className="font-medium">{tournament.format}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Giờ bắt đầu:</span>
            <span className="font-medium">{tournament.startTime}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            size="sm"
            className="flex-1 bg-tft-cyan hover:bg-tft-cyan/80 text-black font-semibold"
            disabled={tournament.status === "ended"}
          >
            {tournament.status === "registration" ? "Đăng ký" : "Xem chi tiết"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="border-tft-gold text-tft-gold hover:bg-tft-gold/10 bg-transparent"
          >
            <Users className="h-3 w-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
