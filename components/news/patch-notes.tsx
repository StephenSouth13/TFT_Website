import { Download, Star, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const patchNotes = [
  {
    version: "14.1",
    title: "Into the Arcane - Set 13 Launch",
    date: "15/12/2024",
    highlights: [
      "Ra mắt Set 13 với 60+ tướng mới từ vũ trụ Arcane",
      "12 trait mới với cơ chế gameplay độc đáo",
      "Hệ thống Augment được redesign hoàn toàn",
      "Cân bằng lại toàn bộ item system",
    ],
    status: "latest",
    downloadUrl: "#",
  },
  {
    version: "13.24",
    title: "End of Set Balance & Bug Fixes",
    date: "01/12/2024",
    highlights: [
      "Nerf các đội hình OP cuối Set 12",
      "Buff các trait ít được sử dụng",
      "Fix 15+ bugs quan trọng",
      "Chuẩn bị cho Set 13",
    ],
    status: "stable",
    downloadUrl: "#",
  },
  {
    version: "13.23",
    title: "Mid-Set Update: Remix Rumble",
    date: "15/11/2024",
    highlights: [
      "Thêm 8 tướng mới vào Set 12",
      "Rework trait Country và Disco",
      "Cân bằng lại damage scaling",
      "Tối ưu performance client",
    ],
    status: "archived",
    downloadUrl: "#",
  },
]

export function PatchNotes() {
  return (
    <section className="py-20 px-4 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-amber-400 to-cyan-400 bg-clip-text text-transparent">
              Patch Notes
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">Chi tiết về các bản cập nhật và thay đổi game</p>
        </div>

        <div className="grid gap-8">
          {patchNotes.map((patch) => (
            <Card key={patch.version} className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      {patch.status === "latest" && <Star className="w-5 h-5 text-amber-400" />}
                      {patch.status === "stable" && <Zap className="w-5 h-5 text-cyan-400" />}
                      <CardTitle className="text-2xl">Patch {patch.version}</CardTitle>
                    </div>
                    {patch.status === "latest" && (
                      <span className="px-3 py-1 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 text-sm font-medium">
                        Mới nhất
                      </span>
                    )}
                  </div>
                  <div className="text-slate-400 text-sm">{patch.date}</div>
                </div>
                <h3 className="text-xl text-slate-300">{patch.title}</h3>
              </CardHeader>

              <CardContent>
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <h4 className="text-lg font-semibold text-white mb-4">Điểm nổi bật:</h4>
                    <ul className="space-y-2">
                      {patch.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-2 text-slate-300">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-center">
                    <Button className="bg-gradient-to-r from-cyan-500 to-amber-500 hover:from-cyan-600 hover:to-amber-600 text-white font-semibold">
                      <Download className="w-4 h-4 mr-2" />
                      Đọc đầy đủ
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
