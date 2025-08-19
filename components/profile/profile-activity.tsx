import { MessageSquare, Heart, Trophy } from "lucide-react"

export function ProfileActivity() {
  const activities = [
    {
      type: "achievement",
      title: 'Đạt được thành tựu "Meta Master"',
      description: "Đã thắng 50 trận với 10 đội hình khác nhau",
      time: "2 giờ trước",
      icon: Trophy,
      color: "yellow",
    },
    {
      type: "post",
      title: "Đã đăng hướng dẫn mới",
      description: '"Cách build đội hình Rebel hiệu quả nhất patch 14.24"',
      time: "5 giờ trước",
      icon: MessageSquare,
      color: "cyan",
      likes: 89,
      comments: 23,
    },
    {
      type: "match",
      title: "Thắng trận ranked",
      description: "Đạt vị trí #1 với đội hình Punk Recon (+45 LP)",
      time: "1 ngày trước",
      icon: Trophy,
      color: "green",
    },
    {
      type: "comment",
      title: "Đã bình luận về meta mới",
      description: 'Trong bài viết "Set 13 Tier List Analysis"',
      time: "2 ngày trước",
      icon: MessageSquare,
      color: "purple",
    },
  ]

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-white mb-6">Hoạt động gần đây</h2>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex gap-4 p-4 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 transition-colors"
          >
            <div
              className={`p-2 rounded-full flex-shrink-0 ${
                activity.color === "yellow"
                  ? "bg-yellow-500/20 text-yellow-400"
                  : activity.color === "cyan"
                    ? "bg-cyan-500/20 text-cyan-400"
                    : activity.color === "green"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-purple-500/20 text-purple-400"
              }`}
            >
              <activity.icon className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-white mb-1">{activity.title}</h3>
              <p className="text-slate-300 text-sm mb-2">{activity.description}</p>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span>{activity.time}</span>
                {activity.likes && (
                  <span className="flex items-center gap-1">
                    <Heart className="w-3 h-3" />
                    {activity.likes}
                  </span>
                )}
                {activity.comments && (
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-3 h-3" />
                    {activity.comments}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
