import { Crown } from "lucide-react"

export function TopContributors() {
  const contributors = [
    {
      name: "TFTMaster",
      rank: "Challenger",
      posts: 1247,
      likes: 8932,
      badge: "Chuyên gia Meta",
      avatar: "/avatars/tftmaster.png",
      crown: true,
    },
    {
      name: "ProPlayer2024",
      rank: "Grandmaster",
      posts: 892,
      likes: 6543,
      badge: "Hướng dẫn viên",
      avatar: "/avatars/proplayer.png",
    },
    {
      name: "MetaAnalyst",
      rank: "Master",
      posts: 756,
      likes: 5234,
      badge: "Phân tích gia",
      avatar: "/avatars/analyst.png",
    },
    { name: "RankClimber", rank: "Diamond", posts: 634, likes: 4321, badge: "Mentor", avatar: "/avatars/climber.png" },
    {
      name: "GameDesigner",
      rank: "Master",
      posts: 523,
      likes: 3876,
      badge: "Nhà thiết kế",
      avatar: "/avatars/designer.png",
    },
  ]

  return (
    <section className="py-16 px-4 bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-yellow-400 bg-clip-text text-transparent">
            Top Contributors
          </h2>
          <p className="text-slate-400 text-lg">Những thành viên đóng góp nhiều nhất cho cộng đồng</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contributors.map((contributor, index) => (
            <div
              key={index}
              className={`relative bg-slate-900/50 backdrop-blur-sm border rounded-xl p-6 hover:border-cyan-500/30 transition-all duration-300 ${
                contributor.crown ? "border-yellow-500/50 shadow-lg shadow-yellow-500/10" : "border-slate-800"
              }`}
            >
              {contributor.crown && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-2 rounded-full">
                    <Crown className="w-4 h-4 text-slate-900" />
                  </div>
                </div>
              )}

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-500 to-yellow-500 p-0.5">
                  <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-2xl font-bold text-white">
                    {contributor.name.charAt(0)}
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-white mb-1">{contributor.name}</h3>
                <div className="text-sm text-cyan-400 mb-2">{contributor.rank}</div>
                <div className="inline-block bg-yellow-500/20 text-yellow-400 text-xs px-2 py-1 rounded-full mb-4">
                  {contributor.badge}
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-white">{contributor.posts}</div>
                    <div className="text-xs text-slate-400">Bài viết</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white">{contributor.likes}</div>
                    <div className="text-xs text-slate-400">Lượt thích</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
