import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProfileHeader } from "@/components/profile/profile-header"
import { ProfileStats } from "@/components/profile/profile-stats"
import { ProfileActivity } from "@/components/profile/profile-activity"
import { ProfileAchievements } from "@/components/profile/profile-achievements"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navigation />
      <ProfileHeader />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <ProfileStats />
            <ProfileActivity />
          </div>
          <div>
            <ProfileAchievements />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
