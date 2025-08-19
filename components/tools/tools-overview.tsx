import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wrench, Calculator, TrendingUp, Play } from "lucide-react"

const tools = [
  {
    icon: Wrench,
    title: "Team Builder",
    description: "Xây dựng đội hình với drag & drop, tính toán synergy và sát thương real-time",
    features: ["Drag & Drop Interface", "Synergy Calculator", "Damage Simulation"],
    color: "tft-cyan",
  },
  {
    icon: Calculator,
    title: "Item Calculator",
    description: "Tìm kiếm combo items tối ưu cho từng champion và đội hình",
    features: ["Item Database", "Combo Suggestions", "Tier List Items"],
    color: "tft-gold",
  },
  {
    icon: TrendingUp,
    title: "Economy Simulator",
    description: "Mô phỏng quản lý gold, tính toán lợi tức và tỉ lệ roll champion",
    features: ["Gold Management", "Roll Probability", "Level Optimization"],
    color: "tft-cyan",
  },
  {
    icon: Play,
    title: "Match Replay",
    description: "Lưu trữ và phân tích các trận đấu để cải thiện kỹ năng",
    features: ["Replay System", "Performance Analysis", "Share Matches"],
    color: "tft-gold",
  },
]

export function ToolsOverview() {
  return (
    <div className="mb-12">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map((tool, index) => (
          <Card
            key={index}
            className={`group hover:shadow-xl transition-all duration-300 hover:border-${tool.color}/40 hover:glow-${tool.color === "tft-cyan" ? "cyan" : "gold"}`}
          >
            <CardHeader className="pb-4">
              <div
                className={`w-12 h-12 rounded-lg bg-${tool.color}/20 flex items-center justify-center mb-4 group-hover:bg-${tool.color}/30 transition-colors`}
              >
                <tool.icon className={`h-6 w-6 text-${tool.color}`} />
              </div>
              <CardTitle className="text-lg">{tool.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{tool.description}</p>
              <ul className="space-y-1 mb-4">
                {tool.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-xs">
                    <div className={`w-1.5 h-1.5 rounded-full bg-${tool.color} mr-2`} />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                variant="ghost"
                size="sm"
                className={`w-full text-${tool.color} hover:bg-${tool.color}/10 hover:text-${tool.color}`}
              >
                Sử dụng ngay
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
