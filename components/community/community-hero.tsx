import { Button } from "@/components/ui/button"
import { MessageSquare, Users, Trophy } from "lucide-react"

export function CommunityHero() {
  return (
    <section className="relative py-20 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-slate-950 to-yellow-500/10" />

      <div className="relative max-w-6xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div className="p-4 rounded-full bg-cyan-500/20 border border-cyan-500/30">
            <Users className="w-12 h-12 text-cyan-400" />
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-yellow-400 bg-clip-text text-transparent">
          TFT Community Hub
        </h1>

        <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Kết nối với hàng nghìn game thủ TFT, chia sẻ chiến thuật, thảo luận meta và cùng nhau tiến bộ trong hành trình
          chinh phục Convergence
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold px-8 py-3 rounded-lg shadow-lg shadow-cyan-500/25"
          >
            <MessageSquare className="w-5 h-5 mr-2" />
            Tham gia thảo luận
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 font-semibold px-8 py-3 bg-transparent"
          >
            <Trophy className="w-5 h-5 mr-2" />
            Xem bảng xếp hạng
          </Button>
        </div>
      </div>
    </section>
  )
}
