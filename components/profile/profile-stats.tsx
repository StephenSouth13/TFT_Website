import { Trophy, Target, TrendingUp, Calendar } from "lucide-react"

export function ProfileStats() {
  const stats = [
    { label: "Rank hiện tại", value: "Challenger", subValue: "2,847 LP", icon: Trophy, color: "yellow" },
    { label: "Tỷ lệ thắng", value: "73.2%", subValue: "156W / 57L", icon: Target, color: "green" },
    { label: "Trận đấu", value: "213", subValue: "Mùa này", icon: TrendingUp, color: "cyan" },
    { label: "Thời gian chơi", value: "847h", subValue: "Tổng cộng", icon: Calendar, color: "purple" },
  ]

  const recentMatches = [
    { position: 1, lp: "+42", comp: "Rebel Assassin", time: "23:45", duration: "32:15" },
    { position: 3, lp: "+18", comp: "Void Brawler", time: "22:30", duration: "28:42" },
    { position: 1, lp: "+45", comp: "Punk Recon", time: "21:15", duration: "35:20" },
    { position: 2, lp: "+28", comp: "Heart Steel", time: "20:00", duration: "31:08" },
    { position: 4, lp: "+8", comp: "Country Bruiser", time: "19:30", duration: "29:33" },
  ]

  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-white mb-6">Thống kê tổng quan</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div
                className={`inline-flex p-3 rounded-full mb-3 ${
                  stat.color === "yellow"
                    ? "bg-yellow-500/20 text-yellow-400"
                    : stat.color === "green"
                      ? "bg-green-500/20 text-green-400"
                      : stat.color === "cyan"
                        ? "bg-cyan-500/20 text-cyan-400"
                        : "bg-purple-500/20 text-purple-400"
                }`}
              >
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-slate-400 mb-1">{stat.subValue}</div>
              <div className="text-xs text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Matches */}
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-white mb-6">Trận đấu gần đây</h2>
        <div className="space-y-3">
          {recentMatches.map((match, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800/70 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    match.position === 1
                      ? "bg-yellow-500/20 text-yellow-400"
                      : match.position <= 4
                        ? "bg-green-500/20 text-green-400"
                        : "bg-red-500/20 text-red-400"
                  }`}
                >
                  #{match.position}
                </div>
                <div>
                  <div className="font-semibold text-white">{match.comp}</div>
                  <div className="text-sm text-slate-400">{match.duration}</div>
                </div>
              </div>
              <div className="text-right">
                <div className={`font-semibold ${match.lp.startsWith("+") ? "text-green-400" : "text-red-400"}`}>
                  {match.lp} LP
                </div>
                <div className="text-sm text-slate-400">{match.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
