import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Play, Target, Zap, Users, Trophy, ArrowRight } from "lucide-react"

export default function GuidePage() {
  const guideCategories = [
    {
      title: "Hướng dẫn cơ bản",
      description: "Tìm hiểu những kiến thức nền tảng về TFT",
      icon: BookOpen,
      color: "from-blue-500 to-cyan-500",
      guides: [
        { title: "Cách chơi TFT cho người mới", difficulty: "Dễ", time: "10 phút" },
        { title: "Hiểu về Economy và Gold Management", difficulty: "Dễ", time: "15 phút" },
        { title: "Tộc và Hệ trong TFT", difficulty: "Trung bình", time: "20 phút" },
        { title: "Positioning cơ bản", difficulty: "Trung bình", time: "25 phút" },
      ],
    },
    {
      title: "Chiến thuật nâng cao",
      description: "Nâng cao kỹ năng và leo rank hiệu quả",
      icon: Target,
      color: "from-purple-500 to-pink-500",
      guides: [
        { title: "Flexible Play và Pivot", difficulty: "Khó", time: "30 phút" },
        { title: "Advanced Positioning", difficulty: "Khó", time: "35 phút" },
        { title: "Scouting và Counter Play", difficulty: "Khó", time: "25 phút" },
        { title: "Late Game Strategies", difficulty: "Khó", time: "40 phút" },
      ],
    },
    {
      title: "Meta & Đội hình",
      description: "Cập nhật meta mới nhất và đội hình mạnh",
      icon: Zap,
      color: "from-yellow-500 to-orange-500",
      guides: [
        { title: "Top Meta Comps Set 13", difficulty: "Trung bình", time: "20 phút" },
        { title: "Reroll Strategies", difficulty: "Trung bình", time: "25 phút" },
        { title: "Fast 8 và Slow Roll", difficulty: "Khó", time: "30 phút" },
        { title: "Augment Tier List", difficulty: "Dễ", time: "15 phút" },
      ],
    },
    {
      title: "Công cụ & Tính năng",
      description: "Sử dụng hiệu quả các công cụ trên website",
      icon: Users,
      color: "from-green-500 to-teal-500",
      guides: [
        { title: "Sử dụng Team Builder", difficulty: "Dễ", time: "10 phút" },
        { title: "Item Calculator Guide", difficulty: "Dễ", time: "8 phút" },
        { title: "Theo dõi Meta Tracker", difficulty: "Trung bình", time: "12 phút" },
        { title: "Tham gia Community", difficulty: "Dễ", time: "5 phút" },
      ],
    },
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Dễ":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "Trung bình":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "Khó":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-yellow-500/10" />
        <div className="container max-w-6xl mx-auto relative">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-yellow-400 bg-clip-text text-transparent">
                Hướng dẫn TFT
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Từ người mới bắt đầu đến cao thủ - Tất cả kiến thức bạn cần để thống trị Convergence
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 px-4 py-2">
              <BookOpen className="w-4 h-4 mr-2" />
              50+ Hướng dẫn
            </Badge>
            <Badge variant="outline" className="border-yellow-500/30 text-yellow-400 px-4 py-2">
              <Play className="w-4 h-4 mr-2" />
              Video HD
            </Badge>
            <Badge variant="outline" className="border-purple-500/30 text-purple-400 px-4 py-2">
              <Trophy className="w-4 h-4 mr-2" />
              Từ Pro Player
            </Badge>
          </div>
        </div>
      </section>

      {/* Guide Categories */}
      <section className="py-16 px-4">
        <div className="container max-w-6xl mx-auto">
          <div className="grid gap-8">
            {guideCategories.map((category, index) => (
              <Card key={index} className="bg-slate-900/50 border-slate-800 overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} bg-opacity-20`}>
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-white mb-2">{category.title}</CardTitle>
                      <CardDescription className="text-slate-400 text-lg">{category.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {category.guides.map((guide, guideIndex) => (
                      <div
                        key={guideIndex}
                        className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-all duration-300 group cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                            {guide.title}
                          </h4>
                          <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge className={getDifficultyColor(guide.difficulty)}>{guide.difficulty}</Badge>
                          <span className="text-sm text-slate-400">{guide.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Start Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-slate-900/50 to-slate-800/50">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Bắt đầu ngay hôm nay</h2>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            Không biết bắt đầu từ đâu? Chúng tôi đã chuẩn bị lộ trình học tập hoàn chỉnh cho bạn
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold px-8 py-3">
              <BookOpen className="w-5 h-5 mr-2" />
              Hướng dẫn cho người mới
            </Button>
            <Button
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-3 bg-transparent"
            >
              <Target className="w-5 h-5 mr-2" />
              Chiến thuật nâng cao
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
