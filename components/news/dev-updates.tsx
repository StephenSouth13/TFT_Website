import { Code, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"

const devUpdates = [
  {
    id: 1,
    title: "Roadmap 2025: Tương lai của TFT",
    content:
      "Chia sẻ về kế hoạch phát triển TFT trong năm 2025, bao gồm 3 Set mới, cải tiến client và tính năng mới cho cộng đồng.",
    author: "Riot Mortdog",
    role: "Lead Game Designer",
    date: "10/12/2024",
    image: "/dev-roadmap-2025.png",
    tags: ["Roadmap", "Future"],
    slug: "roadmap-2025",
  },
  {
    id: 2,
    title: "Behind the Scenes: Thiết kế Set 13",
    content:
      "Quá trình sáng tạo Set 13 từ ý tưởng ban đầu đến sản phẩm hoàn thiện. Những thử thách và bài học từ team design.",
    author: "Riot Kent",
    role: "Game Designer",
    date: "05/12/2024",
    image: "/dev-set13-design.png",
    tags: ["Design", "Set 13"],
    slug: "set13-design",
  },
  {
    id: 3,
    title: "Cải tiến AI và Matchmaking",
    content:
      "Cập nhật về hệ thống matchmaking mới và AI bot được nâng cấp để mang lại trải nghiệm cân bằng hơn cho người chơi.",
    author: "Riot Teamfight",
    role: "Technical Lead",
    date: "28/11/2024",
    image: "/dev-ai-matchmaking.png",
    tags: ["Technical", "AI"],
    slug: "ai-matchmaking",
  },
]

export function DevUpdates() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-amber-400 bg-clip-text text-transparent">
              Cập nhật từ Dev Team
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Những chia sẻ và cập nhật trực tiếp từ đội ngũ phát triển TFT
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {devUpdates.map((update) => (
            <Link key={update.id} href={`/news/dev/${update.slug}`}>
              <Card className="bg-slate-900/50 border-slate-800 hover:border-cyan-500/50 transition-all duration-300 group cursor-pointer">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <Image
                      src={update.image || "/placeholder.svg"}
                      alt={update.title}
                      width={400}
                      height={200}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      {update.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-slate-900/80 border border-slate-700 rounded text-slate-300 text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                      {update.title}
                    </h3>

                    <p className="text-slate-400 mb-4 text-sm leading-relaxed">{update.content}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-amber-500 rounded-full flex items-center justify-center">
                          <Code className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="text-white text-sm font-medium">{update.author}</div>
                          <div className="text-slate-500 text-xs">{update.role}</div>
                        </div>
                      </div>

                      <div className="text-slate-500 text-xs">{update.date}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900/50 border border-slate-700 rounded-lg">
            <Users className="w-5 h-5 text-cyan-400" />
            <span className="text-slate-300">Theo dõi để nhận thông báo cập nhật mới</span>
          </div>
        </div>
      </div>
    </section>
  )
}
