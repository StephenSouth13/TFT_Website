import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Play, Clock, User, BookOpen, Video, FileText } from "lucide-react"

const guides = [
  {
    id: 1,
    title: "Hướng dẫn chi tiết Set 13: Into the Arcane",
    type: "video",
    duration: "25:30",
    author: "TFT Master VN",
    views: "45.2K",
    thumbnail: "/tft-set13-guide.png",
    description: "Phân tích toàn bộ champions, traits và meta của Set 13 mới nhất",
    difficulty: "Beginner",
    tags: ["Set 13", "Meta", "Champions"],
  },
  {
    id: 2,
    title: "Positioning Guide: Cách đặt quân để thắng team fight",
    type: "article",
    readTime: "8 phút",
    author: "Challenger Tactics",
    views: "32.1K",
    thumbnail: "/tft-positioning-advanced.png",
    description: "Chiến thuật positioning nâng cao để tối ưu hóa sát thương và survivability",
    difficulty: "Advanced",
    tags: ["Positioning", "Team Fight", "Strategy"],
  },
  {
    id: 3,
    title: "Economy Management: Khi nào nên roll, khi nào nên level",
    type: "video",
    duration: "18:45",
    author: "TFT Academy",
    views: "28.7K",
    thumbnail: "/tft-economy-guide.png",
    description: "Hướng dẫn quản lý gold hiệu quả để tối ưu hóa cơ hội thắng",
    difficulty: "Intermediate",
    tags: ["Economy", "Gold Management", "Leveling"],
  },
  {
    id: 4,
    title: "Item Tier List & Combinations cho Set 13",
    type: "article",
    readTime: "12 phút",
    author: "Meta Analysis Pro",
    views: "51.8K",
    thumbnail: "/tft-items-tierlist.png",
    description: "Bảng xếp hạng items và các combo mạnh nhất trong meta hiện tại",
    difficulty: "Intermediate",
    tags: ["Items", "Tier List", "Combinations"],
  },
]

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Beginner":
      return "text-green-400 border-green-400"
    case "Intermediate":
      return "text-yellow-400 border-yellow-400"
    case "Advanced":
      return "text-red-400 border-red-400"
    default:
      return "text-muted-foreground border-muted-foreground"
  }
}

export function GuideSection() {
  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">
          Hướng dẫn & <span className="text-tft-gold">Video phân tích</span>
        </h2>
        <Button variant="outline" className="border-tft-cyan text-tft-cyan hover:bg-tft-cyan/10 bg-transparent">
          <BookOpen className="h-4 w-4 mr-2" />
          Xem tất cả hướng dẫn
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {guides.map((guide) => (
          <Card key={guide.id} className="group hover:border-tft-cyan/40 transition-all duration-300 overflow-hidden">
            <div className="relative">
              <div className="aspect-video overflow-hidden">
                <img
                  src={guide.thumbnail || "/placeholder.svg"}
                  alt={guide.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Button size="lg" className="bg-tft-cyan hover:bg-tft-cyan/80 text-black">
                  {guide.type === "video" ? (
                    <>
                      <Play className="h-5 w-5 mr-2" />
                      Xem video
                    </>
                  ) : (
                    <>
                      <FileText className="h-5 w-5 mr-2" />
                      Đọc bài viết
                    </>
                  )}
                </Button>
              </div>

              {/* Type Badge */}
              <div className="absolute top-3 left-3">
                <Badge className={guide.type === "video" ? "bg-red-500" : "bg-blue-500"}>
                  {guide.type === "video" ? (
                    <>
                      <Video className="h-3 w-3 mr-1" />
                      Video
                    </>
                  ) : (
                    <>
                      <FileText className="h-3 w-3 mr-1" />
                      Bài viết
                    </>
                  )}
                </Badge>
              </div>

              {/* Duration/Read Time */}
              <div className="absolute top-3 right-3">
                <Badge variant="secondary" className="bg-black/60 text-white">
                  <Clock className="h-3 w-3 mr-1" />
                  {guide.type === "video" ? guide.duration : guide.readTime}
                </Badge>
              </div>
            </div>

            <CardHeader className="pb-3">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="outline" className={getDifficultyColor(guide.difficulty)}>
                  {guide.difficulty}
                </Badge>
                <div className="flex items-center text-xs text-muted-foreground">
                  <User className="h-3 w-3 mr-1" />
                  {guide.views} views
                </div>
              </div>
              <CardTitle className="text-lg leading-tight group-hover:text-tft-cyan transition-colors">
                {guide.title}
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{guide.description}</p>

              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-muted-foreground">
                  Bởi <span className="text-tft-gold">{guide.author}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {guide.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Featured Guide Section */}
      <Card className="mt-8 bg-gradient-to-r from-tft-cyan/10 via-transparent to-tft-gold/10 border-tft-cyan/20">
        <CardContent className="p-8">
          <div className="text-center">
            <Badge className="bg-tft-gold text-black mb-4">Nổi bật</Badge>
            <h3 className="text-2xl font-bold mb-4">Khóa học TFT từ Zero đến Hero</h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Khóa học hoàn chỉnh 20+ video hướng dẫn từ cơ bản đến nâng cao, giúp bạn leo rank từ Iron lên Challenger
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-tft-cyan hover:bg-tft-cyan/80 text-black font-semibold">
                <Play className="h-5 w-5 mr-2" />
                Bắt đầu học ngay
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-tft-gold text-tft-gold hover:bg-tft-gold hover:text-black bg-transparent"
              >
                Xem chương trình học
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
