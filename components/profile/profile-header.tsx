import { Button } from "@/components/ui/button"
import { Settings, Share2, MessageSquare, UserPlus } from "lucide-react"

export function ProfileHeader() {
  return (
    <section className="relative py-16 px-4 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-500 to-yellow-500 p-1">
              <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
                <span className="text-4xl font-bold text-white">QL</span>
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-slate-950"></div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl font-bold text-white mb-2">Quách Thành Long</h1>
            <p className="text-cyan-400 text-lg mb-2">quachthanhlong2k3@gmail.com</p>
            <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
              <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm font-semibold">
                Challenger
              </span>
              <span className="text-slate-400">2,847 LP</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-400">Thành viên từ 2023</span>
            </div>
            <p className="text-slate-300 max-w-2xl">
              Passionate TFT player và content creator. Chuyên về meta analysis và coaching cho người chơi mới. Đã đạt
              Challenger trong 3 mùa liên tiếp và tham gia nhiều giải đấu lớn.
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              className="border-slate-700 text-slate-300 hover:bg-slate-800 bg-transparent"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Nhắn tin
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-slate-700 text-slate-300 hover:bg-slate-800 bg-transparent"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Theo dõi
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-slate-700 text-slate-300 hover:bg-slate-800 bg-transparent"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Chia sẻ
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-slate-700 text-slate-300 hover:bg-slate-800 bg-transparent"
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
