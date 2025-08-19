import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { NewsArticle } from "@/components/news/news-article"
import { RelatedArticles } from "@/components/news/related-articles"

interface NewsDetailPageProps {
  params: {
    slug: string
  }
}

export default function NewsDetailPage({ params }: NewsDetailPageProps) {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navigation />
      <NewsArticle slug={params.slug} />
      <RelatedArticles currentSlug={params.slug} />
      <Footer />
    </div>
  )
}
