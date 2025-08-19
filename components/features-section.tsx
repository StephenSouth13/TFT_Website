import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart3, Wrench, Trophy, Users, Target, Calculator, Gamepad2 } from "lucide-react"

const features = [
  {
    icon: BarChart3,
    title: "Meta Tracker",
    description: "Theo dõi real-time các đội hình meta mạnh nhất với tỉ lệ thắng và độ phổ biến chi tiết.",
    color: "tft-cyan",
    items: ["Bảng xếp hạng đội hình", "Tỉ lệ thắng theo rank", "Độ phổ biến champion"],
  },
  {
    icon: Wrench,
    title: "Team Builder",
    description: "Xây dựng và tối ưu đội hình với công cụ tính toán sát thương và synergy thông minh.",
    color: "tft-gold",
    items: ["Drag & drop builder", "Tính toán sát thương", "Gợi ý trang bị"],
  },
  {
    icon: Calculator,
    title: "Item Calculator",
    description: "Tìm kiếm và tối ưu các combo trang bị tốt nhất cho từng champion và đội hình.",
    color: "tft-cyan",
    items: ["Database trang bị", "Combo suggestions", "Tier list items"],
  },
  {
    icon: Trophy,
    title: "Giải đấu & Sự kiện",
    description: "Tham gia các giải đấu hàng tuần và sự kiện đặc biệt với giải thưởng hấp dẫn.",
    color: "tft-gold",
    items: ["Giải đấu hàng tuần", "Sự kiện đặc biệt", "Leaderboard toàn cầu"],
  },
  {
    icon: Users,
    title: "Cộng đồng",
    description: "Kết nối với hàng nghìn người chơi TFT, chia sẻ chiến thuật và học hỏi từ cao thủ.",
    color: "tft-cyan",
    items: ["Forum thảo luận", "Chat real-time", "Theo dõi cao thủ"],
  },
  {
    icon: Target,
    title: "Match Analysis",
    description: "Phân tích chi tiết các trận đấu của bạn để cải thiện kỹ năng và leo rank hiệu quả.",
    color: "tft-gold",
    items: ["Replay system", "Performance stats", "Improvement tips"],
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Tính năng <span className="text-tft-cyan">Đỉnh cao</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Bộ công cụ hoàn chỉnh giúp bạn trở thành chiến lược gia hàng đầu trong Đấu Trường Chân Lý
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`group hover:shadow-xl transition-all duration-300 hover:border-${feature.color}/40 hover:glow-${feature.color === "tft-cyan" ? "cyan" : "gold"}`}
            >
              <CardHeader className="pb-4">
                <div
                  className={`w-12 h-12 rounded-lg bg-${feature.color}/20 flex items-center justify-center mb-4 group-hover:bg-${feature.color}/30 transition-colors`}
                >
                  <feature.icon className={`h-6 w-6 text-${feature.color}`} />
                </div>
                <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">{feature.description}</p>
                <ul className="space-y-2 mb-6">
                  {feature.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center text-sm">
                      <div className={`w-1.5 h-1.5 rounded-full bg-${feature.color} mr-3`} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="ghost"
                  className={`w-full text-${feature.color} hover:bg-${feature.color}/10 hover:text-${feature.color}`}
                >
                  Khám phá ngay
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-tft-cyan/10 via-transparent to-tft-gold/10 rounded-2xl p-12 border border-tft-cyan/20">
            <Gamepad2 className="h-16 w-16 text-tft-gold mx-auto mb-6" />
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Sẵn sàng chinh phục <span className="text-tft-gold">Đấu Trường Chân Lý</span>?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Tham gia cộng đồng TFT Arena Hub ngay hôm nay và trải nghiệm những công cụ mạnh mẽ nhất để nâng cao kỹ
              năng chơi game của bạn.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-tft-cyan hover:bg-tft-cyan/80 text-black font-semibold px-8 py-6 glow-cyan"
              >
                Đăng ký miễn phí
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-tft-gold text-tft-gold hover:bg-tft-gold hover:text-black px-8 py-6 bg-transparent"
              >
                Xem demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
