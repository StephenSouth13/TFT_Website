import { Crown, Star, Target, Trophy, Zap, Shield } from "lucide-react"

export function ProfileAchievements() {
  const achievements = [
    { name: "Challenger Master", description: "Đạt Challenger rank", icon: Crown, color: "yellow", earned: true },
    { name: "Meta Analyst", description: "Phân tích 100+ đội hình", icon: Target, color: "cyan", earned: true },
    { name: "Community Leader", description: "1000+ bài viết hữu ích", icon: Star, color: "purple", earned: true },
    { name: "Tournament Winner", description: "Thắng 5 giải đấu", icon: Trophy, color: "gold", earned: true },
    {
      name: "Speed Climber",
      description: "Leo từ Iron lên Master trong 1 tuần",
      icon: Zap,
      color: "blue",
      earned: false,
    },
    {
      name: "Perfect Game",
      description: "Thắng 10 trận liên tiếp vị trí #1",
      icon: Shield,
      color: "green",
      earned: false,
    },
  ]

  const badges = [
    { name: "Set 13 Expert", color: "bg-gradient-to-r from-cyan-500 to-blue-500" },
    { name: "Content Creator", color: "bg-gradient-to-r from-purple-500 to-pink-500" },
    { name: "Community Helper", color: "bg-gradient-to-r from-green-500 to-emerald-500" },
    { name: "Beta Tester", color: "bg-gradient-to-r from-yellow-500 to-orange-500" },
  ]

  return (
    <div className="space-y-6">
      {/* Achievements */}
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Thành tựu</h2>
        <div className="grid grid-cols-2 gap-4">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border transition-all duration-300 ${
                achievement.earned
                  ? "bg-slate-800/50 border-slate-700 hover:border-cyan-500/30"
                  : "bg-slate-800/20 border-slate-800/50 opacity-50"
              }`}
            >
              <div
                className={`inline-flex p-2 rounded-full mb-3 ${
                  achievement.earned
                    ? achievement.color === "yellow"
                      ? "bg-yellow-500/20 text-yellow-400"
                      : achievement.color === "cyan"
                        ? "bg-cyan-500/20 text-cyan-400"
                        : achievement.color === "purple"
                          ? "bg-purple-500/20 text-purple-400"
                          : achievement.color === "gold"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : achievement.color === "blue"
                              ? "bg-blue-500/20 text-blue-400"
                              : "bg-green-500/20 text-green-400"
                    : "bg-slate-700/50 text-slate-500"
                }`}
              >
                <achievement.icon className="w-4 h-4" />
              </div>
              <h3 className={`font-semibold text-sm mb-1 ${achievement.earned ? "text-white" : "text-slate-500"}`}>
                {achievement.name}
              </h3>
              <p className={`text-xs ${achievement.earned ? "text-slate-400" : "text-slate-600"}`}>
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Badges */}
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Huy hiệu</h2>
        <div className="space-y-3">
          {badges.map((badge, index) => (
            <div key={index} className={`${badge.color} p-3 rounded-lg text-center`}>
              <span className="text-white font-semibold text-sm">{badge.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Thống kê nhanh</h2>
        <div className="space-y-4">
          <div className="flex justify-between">
            <span className="text-slate-400">Người theo dõi</span>
            <span className="text-white font-semibold">2,847</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Đang theo dõi</span>
            <span className="text-white font-semibold">156</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Bài viết</span>
            <span className="text-white font-semibold">89</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Lượt thích nhận</span>
            <span className="text-white font-semibold">12,456</span>
          </div>
        </div>
      </div>
    </div>
  )
}
