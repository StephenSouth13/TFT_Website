import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { NewsHero } from "@/components/news/news-hero"
import { LatestNews } from "@/components/news/latest-news"
import { PatchNotes } from "@/components/news/patch-notes"
import { DevUpdates } from "@/components/news/dev-updates"

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navigation />
      <NewsHero />
      <LatestNews />
      <PatchNotes />
      <DevUpdates />
      <Footer />
    </div>
  )
}
