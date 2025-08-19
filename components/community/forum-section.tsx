import { Button } from "@/components/ui/button"
import { MessageSquare, Users, Clock, Pin, FlameIcon as Fire, TrendingUp } from "lucide-react"

export function ForumSection() {
  const categories = [
    { name: "Thảo luận chung", posts: 2847, members: 8932, icon: MessageSquare, color: "cyan" },
    { name: "Meta & Chiến thuật", posts: 1923, members: 5647, icon: TrendingUp, color: "yellow" },
    { name: "Hướng dẫn newbie", posts: 1456, members: 3821, icon: Users, color: "green" },
    { name: "Giải đấu & Sự kiện", posts: 892, members: 2134, icon: Fire, color: "red" },
  ]

  const hotTopics = [
    {
      title: "Set 13 Meta Tier List - Patch 14.24",
      author: "TFTMaster",
      replies: 156,
      time: "2 giờ trước",
      pinned: true,
    },
    {
      title: "Hướng dẫn chi tiết về Economy Management",
      author: "ProPlayer2024",
      replies: 89,
      time: "4 giờ trước",
      hot: true,
    },
    { title: "Phân tích đội hình Rebel mùa mới", author: "MetaAnalyst", replies: 67, time: "6 giờ trước" },
    {
      title: "Tips leo rank từ Iron lên Challenger",
      author: "RankClimber",
      replies: 234,
      time: "8 giờ trước",
      hot: true,
    },
    { title: "Thảo luận về balance patch sắp tới", author: "GameDesigner", replies: 45, time: "12 giờ trước" },
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-yellow-400 bg-clip-text text-transparent">
            Diễn đàn cộng đồng
          </h2>
          <p className="text-slate-400 text-lg">Nơi chia sẻ kiến thức và kết nối với cộng đồng TFT Việt Nam</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Categories */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-semibold text-white mb-6">Danh mục thảo luận</h3>
            <div className="space-y-4">
              {categories.map((category, index) => (
                <div
                  key={index}
                  className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-lg p-4 hover:border-cyan-500/30 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`p-2 rounded-lg ${
                        category.color === "cyan"
                          ? "bg-cyan-500/20 text-cyan-400"
                          : category.color === "yellow"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : category.color === "green"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      <category.icon className="w-4 h-4" />
                    </div>
                    <h4 className="font-semibold text-white">{category.name}</h4>
                  </div>
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>{category.posts} bài viết</span>
                    <span>{category.members} thành viên</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hot Topics */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-white">Chủ đề hot</h3>
              <Button
                variant="outline"
                size="sm"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 bg-transparent"
              >
                Tạo bài viết mới
              </Button>
            </div>

            <div className="space-y-4">
              {hotTopics.map((topic, index) => (
                <div
                  key={index}
                  className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-lg p-4 hover:border-cyan-500/30 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {topic.pinned && <Pin className="w-4 h-4 text-yellow-400" />}
                        {topic.hot && <Fire className="w-4 h-4 text-red-400" />}
                        <h4 className="font-semibold text-white hover:text-cyan-400 transition-colors">
                          {topic.title}
                        </h4>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-slate-400">
                        <span>
                          bởi <span className="text-cyan-400">{topic.author}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-3 h-3" />
                          {topic.replies} trả lời
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {topic.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
