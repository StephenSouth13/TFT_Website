import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Gift, Star, Crown, Trophy, Zap } from "lucide-react"

const rewardTiers = [
  {
    tier: "Champion",
    rank: "1st Place",
    icon: Crown,
    color: "tft-gold",
    rewards: [
      { type: "RP", amount: "5,000", icon: "💎" },
      { type: "Skin", name: "Huyền Thoại độc quyền", icon: "🎭" },
      { type: "Title", name: "TFT Champion 2025", icon: "👑" },
      { type: "Badge", name: "Golden Crown", icon: "🏆" },
    ],
    description: "Giải thưởng cao nhất dành cho nhà vô địch",
  },
  {
    tier: "Runner-up",
    rank: "2nd Place",
    icon: Trophy,
    color: "gray-400",
    rewards: [
      { type: "RP", amount: "3,000", icon: "💎" },
      { type: "Skin", name: "Epic Skin", icon: "🎭" },
      { type: "Title", name: "TFT Master", icon: "⭐" },
      { type: "Badge", name: "Silver Trophy", icon: "🥈" },
    ],
    description: "Phần thưởng xứng đáng cho á quân",
  },
  {
    tier: "Third Place",
    rank: "3rd Place",
    icon: Star,
    color: "amber-600",
    rewards: [
      { type: "RP", amount: "2,000", icon: "💎" },
      { type: "Skin", name: "Rare Skin", icon: "🎭" },
      { type: "Title", name: "TFT Expert", icon: "⚡" },
      { type: "Badge", name: "Bronze Medal", icon: "🥉" },
    ],
    description: "Ghi nhận thành tích xuất sắc",
  },
  {
    tier: "Top 10",
    rank: "4th-10th Place",
    icon: Zap,
    color: "tft-cyan",
    rewards: [
      { type: "RP", amount: "1,000", icon: "💎" },
      { type: "Title", name: "TFT Competitor", icon: "⚡" },
      { type: "Badge", name: "Top 10 Badge", icon: "🎖️" },
    ],
    description: "Khuyến khích tinh thần thi đấu",
  },
]

const specialRewards = [
  {
    name: "Perfect Game Achievement",
    description: "Thắng giải đấu mà không thua một trận nào",
    reward: "1,500 RP + Special Title",
    icon: "🎯",
    rarity: "Legendary",
  },
  {
    name: "Comeback King",
    description: "Lội ngược từ vị trí cuối lên top 3",
    reward: "800 RP + Badge",
    icon: "🔄",
    rarity: "Epic",
  },
  {
    name: "Meta Breaker",
    description: "Thắng với đội hình không thuộc top 5 meta",
    reward: "1,200 RP + Title",
    icon: "💥",
    rarity: "Rare",
  },
  {
    name: "Consistency Master",
    description: "Top 4 trong 5 giải đấu liên tiếp",
    reward: "2,000 RP + Exclusive Skin",
    icon: "📈",
    rarity: "Legendary",
  },
]

const monthlyRewards = [
  {
    requirement: "Tham gia 5 giải đấu",
    reward: "500 RP",
    progress: "3/5",
    icon: "🎮",
  },
  {
    requirement: "Thắng 3 trận trong tuần",
    reward: "300 RP + Badge",
    progress: "2/3",
    icon: "🏆",
  },
  {
    requirement: "Đạt top 3 trong 2 giải",
    reward: "1,000 RP",
    progress: "1/2",
    icon: "🥉",
  },
  {
    requirement: "Hoàn thành 10 nhiệm vụ",
    reward: "Rare Skin",
    progress: "7/10",
    icon: "✅",
  },
]

export function RewardsSection() {
  return (
    <div className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Phần thưởng & <span className="text-tft-gold">Danh hiệu</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Nhận những phần thưởng giá trị và danh hiệu danh giá khi tham gia các giải đấu
        </p>
      </div>

      {/* Tournament Rewards */}
      <div className="mb-16">
        <h3 className="text-2xl font-bold mb-8 text-center">Phần thưởng giải đấu</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rewardTiers.map((tier, index) => (
            <Card
              key={index}
              className={`border-${tier.color}/20 hover:border-${tier.color}/40 transition-all duration-300 hover:glow-${tier.color === "tft-gold" ? "gold" : tier.color === "tft-cyan" ? "cyan" : "gold"}`}
            >
              <CardHeader className="text-center pb-4">
                <div
                  className={`w-16 h-16 mx-auto rounded-full bg-${tier.color}/20 flex items-center justify-center mb-4`}
                >
                  <tier.icon className={`h-8 w-8 text-${tier.color}`} />
                </div>
                <CardTitle className="text-lg">{tier.tier}</CardTitle>
                <Badge className={`bg-${tier.color}/20 text-${tier.color} border-${tier.color}/30`}>{tier.rank}</Badge>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 text-center">{tier.description}</p>
                <div className="space-y-3">
                  {tier.rewards.map((reward, rewardIndex) => (
                    <div key={rewardIndex} className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <span>{reward.icon}</span>
                        <span>{reward.type}</span>
                      </div>
                      <span className="font-medium">{reward.amount || reward.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Special Achievements */}
      <div className="mb-16">
        <h3 className="text-2xl font-bold mb-8 text-center">Thành tựu đặc biệt</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {specialRewards.map((achievement, index) => (
            <Card key={index} className="hover:border-tft-cyan/40 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-lg">{achievement.name}</h4>
                      <Badge
                        className={
                          achievement.rarity === "Legendary"
                            ? "bg-tft-gold/20 text-tft-gold border-tft-gold/30"
                            : achievement.rarity === "Epic"
                              ? "bg-purple-500/20 text-purple-400 border-purple-500/30"
                              : "bg-blue-500/20 text-blue-400 border-blue-500/30"
                        }
                      >
                        {achievement.rarity}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{achievement.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-tft-gold">Phần thưởng: {achievement.reward}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Monthly Challenges */}
      <div>
        <h3 className="text-2xl font-bold mb-8 text-center">Thử thách tháng này</h3>
        <Card className="border-tft-gold/20">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Gift className="h-6 w-6 mr-2 text-tft-gold" />
              Nhiệm vụ hàng tháng
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {monthlyRewards.map((challenge, index) => (
                <Card key={index} className="bg-muted/30">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="text-2xl">{challenge.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm">{challenge.requirement}</h4>
                        <p className="text-xs text-muted-foreground">Phần thưởng: {challenge.reward}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-muted-foreground">Tiến độ:</div>
                      <Badge variant="outline" className="text-xs">
                        {challenge.progress}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <Button className="bg-tft-gold hover:bg-tft-gold/80 text-black font-semibold">
                <Gift className="h-4 w-4 mr-2" />
                Nhận thưởng
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
