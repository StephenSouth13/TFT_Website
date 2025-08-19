import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CommunityHero } from "@/components/community/community-hero"
import { ForumSection } from "@/components/community/forum-section"
import { CommunityStats } from "@/components/community/community-stats"
import { TopContributors } from "@/components/community/top-contributors"

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navigation />
      <CommunityHero />
      <CommunityStats />
      <ForumSection />
      <TopContributors />
      <Footer />
    </div>
  )
}
