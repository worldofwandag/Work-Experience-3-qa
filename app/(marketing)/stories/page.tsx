import { getStories } from '@/lib/calico-api'
import StoryCard from '@/components/stories/StoryCard'

export default async function StoriesPage() {
  const stories = await getStories()
  const newestFirst = [...stories].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Customer stories</span>
          <h1>Local businesses that grew on purpose</h1>
          <p className="lead">Real results from clinics, studios, cafes and shops running a Calico plan.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <p className="story-count">{newestFirst.length} stories</p>
          <div className="story-grid">
            {newestFirst.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
