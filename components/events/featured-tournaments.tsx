"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Users, Calendar, Clock, Star } from "lucide-react"

const featuredTournaments = [
  {
    id: 1,
    name: "TFT Summer Cup 2025",
    description: "Giải đấu lớn nhất mùa hè với tổng giải thưởng 10,000 RP và skin Huyền Thoại độc quyền",
    status: "ongoing",
    startDate: "2025-08-15",
    endDate: "2025-08-20",
    maxParticipants: 128,
    currentParticipants: 96,
    prizePool: "10,000 RP + Skin",
    format: "Single Elimination",
    tier: "Premium",
    image: "/tournaments/summer-cup.png",
    requirements: ["Rank Platinum+", "Verified Riot Account"],
    schedule: [
      { round: "Vòng loại", date: "15/08", time: "19:00" },
      { round: "Tứ kết", date: "17/08", time: "19:00" },
      { round: "Bán kết", date: "19/08", time: "19:00" },
      { round: "Chung kết", date: "20/08", time: "20:00" },
    ],
  },
  {
    id: 2,
    name: "Weekly Meta Challenge",
    description: "Thử thách hàng tuần với đội hình meta mới nhất. Thắng 5 trận liên tiếp để nhận thưởng",
    status: "upcoming",
    startDate: "2025-08-18",
    endDate: "2025-08-25",
    maxParticipants: 500,
    currentParticipants: 234,
    prizePool: "2,000 RP",
    format: "Swiss System",
    tier: "Standard",
    image: "/tournaments/meta-challenge.png",
    requirements: ["Rank Gold+", "Active Account"],
    schedule: [
      { round: "Ngày 1-3", date: "18-20/08", time: "Tự do" },
      { round: "Ngày 4-6", date: "21-23/08", time: "Tự do" },
      { round: "Chung kết", date: "25/08", time: "19:00" },
    ],
  },
  {
    id: 3,
    name: "Rookie Tournament",
    description: "Giải đấu dành cho người chơi mới, cơ hội tuyệt vời để học hỏi và nhận thưởng",
    status: "registration",
    startDate: "2025-08-22",
    endDate: "2025-08-24",
    maxParticipants: 64,
    currentParticipants: 28,
    prizePool: "1,500 RP",
    format: "Round Robin",
    tier: "Beginner",
    image: "/tournaments/rookie-cup.png",
    requirements: ["Rank Bronze-Gold", "New Player"],
    schedule: [
      { round: "Vòng bảng", date: "22/08", time: "19:00" },
      { round: "Playoff", date: "23/08", time: "19:00" },
      { round: "Chung kết", date: "24/08", time: "20:00" },
    ],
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

const getStatusText = (status: string) => {
  switch (status) {
    case "ongoing":
      return "Đang diễn ra"
    case "upcoming":
      return "Sắp diễn ra"
    case "registration":
      return "Đang mở đăng ký"
    case "ended":
      return "Đã kết thúc"
    default:
      return "Unknown"
  }
}

const getTierColor = (tier: string) => {
  switch (tier) {
    case "Premium":
      return "text-tft-gold border-tft-gold bg-tft-gold/10"
    case "Standard":
      return "text-tft-cyan border-tft-cyan bg-tft-cyan/10"
    case "Beginner":
      return "text-green-400 border-green-400 bg-green-400/10"
    default:
      return "text-muted-foreground border-muted-foreground bg-muted/10"
  }
}

export function FeaturedTournaments() {
  const [selectedTournament, setSelectedTournament] = useState(featuredTournaments[0])

  return (
    <div className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Giải đấu <span className="text-tft-gold">Nổi bật</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Tham gia các giải đấu hấp dẫn nhất với giải thưởng khủng và cơ hội thể hiện kỹ năng
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Tournament List */}
        <div className="space-y-4">
          {featuredTournaments.map((tournament) => (
            <Card
              key={tournament.id}
              className={`cursor-pointer transition-all duration-300 ${
                selectedTournament.id === tournament.id
                  ? "border-tft-gold/60 bg-tft-gold/5 glow-gold"
                  : "hover:border-tft-cyan/40"
              }`}
              onClick={() => setSelectedTournament(tournament)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold text-lg">{tournament.name}</h3>
                      <Badge className={getTierColor(tournament.tier)}>{tournament.tier}</Badge>
                    </div>
                    <Badge className={getStatusColor(tournament.status)}>{getStatusText(tournament.status)}</Badge>
                  </div>
                  <Trophy className="h-6 w-6 text-tft-gold" />
                </div>

                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{tournament.description}</p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Người tham gia:</span>
                    <span className="font-medium">
                      {tournament.currentParticipants}/{tournament.maxParticipants}
                    </span>
                  </div>
                  <Progress
                    value={(tournament.currentParticipants / tournament.maxParticipants) * 100}
                    className="h-2"
                  />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Giải thưởng:</span>
                    <span className="font-medium text-tft-gold">{tournament.prizePool}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tournament Details */}
        <div className="lg:col-span-2">
          <Card className="border-tft-gold/20">
            <div className="aspect-video overflow-hidden rounded-t-lg">
              <img
                src={selectedTournament.image || "/placeholder.svg"}
                alt={selectedTournament.name}
                className="w-full h-full object-cover"
              />
            </div>

            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl mb-2">{selectedTournament.name}</CardTitle>
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusColor(selectedTournament.status)}>
                      {getStatusText(selectedTournament.status)}
                    </Badge>
                    <Badge className={getTierColor(selectedTournament.tier)}>{selectedTournament.tier}</Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-tft-gold">{selectedTournament.prizePool}</div>
                  <div className="text-sm text-muted-foreground">Tổng giải thưởng</div>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <p className="text-muted-foreground mb-6">{selectedTournament.description}</p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-tft-cyan" />
                    Thông tin giải đấu
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Thể thức:</span>
                      <span>{selectedTournament.format}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bắt đầu:</span>
                      <span>{new Date(selectedTournament.startDate).toLocaleDateString("vi-VN")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Kết thúc:</span>
                      <span>{new Date(selectedTournament.endDate).toLocaleDateString("vi-VN")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Số người:</span>
                      <span>
                        {selectedTournament.currentParticipants}/{selectedTournament.maxParticipants}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 flex items-center">
                    <Star className="h-4 w-4 mr-2 text-tft-gold" />
                    Yêu cầu tham gia
                  </h4>
                  <div className="space-y-2">
                    {selectedTournament.requirements.map((req, index) => (
                      <div key={index} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-tft-gold mr-2" />
                        {req}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold mb-3 flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-tft-cyan" />
                  Lịch thi đấu
                </h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {selectedTournament.schedule.map((round, index) => (
                    <Card key={index} className="bg-muted/30">
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-sm">{round.round}</div>
                            <div className="text-xs text-muted-foreground">{round.date}</div>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {round.time}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-tft-gold hover:bg-tft-gold/80 text-black font-semibold flex-1"
                  disabled={selectedTournament.status === "ended"}
                >
                  <Trophy className="h-4 w-4 mr-2" />
                  {selectedTournament.status === "registration" ? "Đăng ký ngay" : "Xem chi tiết"}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-tft-cyan text-tft-cyan hover:bg-tft-cyan/10 bg-transparent"
                >
                  <Users className="h-4 w-4 mr-2" />
                  Danh sách tham gia
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
