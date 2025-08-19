import { Users, MessageSquare, Trophy, Star } from "lucide-react"

export function CommunityStats() {
  const stats = [
    { icon: Users, label: "Thành viên hoạt động", value: "15,247", color: "cyan" },
    { icon: MessageSquare, label: "Bài viết hôm nay", value: "1,832", color: "yellow" },
    { icon: Trophy, label: "Giải đấu đã tổ chức", value: "156", color: "green" },
    { icon: Star, label: "Đánh giá trung bình", value: "4.9/5", color: "purple" },
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 text-center hover:border-cyan-500/30 transition-all duration-300"
            >
              <div
                className={`inline-flex p-3 rounded-full mb-4 ${
                  stat.color === "cyan"
                    ? "bg-cyan-500/20 text-cyan-400"
                    : stat.color === "yellow"
                      ? "bg-yellow-500/20 text-yellow-400"
                      : stat.color === "green"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-purple-500/20 text-purple-400"
                }`}
              >
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
