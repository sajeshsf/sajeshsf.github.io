import { useEffect } from 'react'
import {
  writing,
  writingCategories,
  writingSeries,
  getSeriesTitle,
  getPostSlug,
  getPostUrl,
  withPreview,
  findPost,
  isDraft,
} from '../data/writing.js'
import MathContent from '../components/MathContent.jsx'
import { useHash } from '../utils/useHash.js'
import { ArrowLeft } from '../components/ArrowIcon.jsx'
import SeriesNav from '../components/SeriesNav.jsx'

function getIdFromHash(hash) {
  return String(hash || '').replace(/^#/, '').trim()
}

export default function WritingPage() {
  const hash = useHash()
  const postId = getIdFromHash(hash)

  // Find the post if we have a hash (and it's not just '#writing')
  const selectedPost = postId && postId !== 'writing'
    ? findPost(postId)
    : null
  const selectedIsDraft = isDraft(selectedPost)

  // Keep search engines away from drafts opened by URL
  useEffect(() => {
    if (!selectedIsDraft) return undefined
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [selectedIsDraft])

  // If no posts, show coming soon
  if (writing.length === 0 && !selectedPost) {
    return (
      <section aria-labelledby="writing-title">
        <h1 id="writing-title">Writing</h1>
        <p className="text-muted margin-bottom-0">
          Articles, guides, and stories organized by category.
        </p>
        <div className="card margin-top-xl">
          <h2 className="no-margin-top">Coming soon</h2>
          <p className="text-muted no-margin">
            Writing list TBD.
          </p>
        </div>
      </section>
    )
  }

  // Show blog post detail if hash is present
  if (selectedPost) {
    const category = writingCategories[selectedPost.category]

    return (
      <section aria-labelledby="writing-detail-title">
        <nav className="breadcrumb-nav" style={{ marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
          <a
            href={withPreview('/#writing')}
            className="breadcrumb-link"
            style={{ fontSize: '0.9rem', padding: '0.5rem 0.75rem' }}
          >
            <ArrowLeft size={16} />
            <span>Back to Writing</span>
          </a>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginLeft: 'auto' }}>
            <a
              href="/"
              className="breadcrumb-link"
              style={{ fontSize: '0.9rem', padding: '0.5rem 0.75rem' }}
            >
              Home
            </a>
            <a
              href="/#about"
              className="breadcrumb-link"
              style={{ fontSize: '0.9rem', padding: '0.5rem 0.75rem' }}
            >
              About
            </a>
            <a
              href="/#experience"
              className="breadcrumb-link"
              style={{ fontSize: '0.9rem', padding: '0.5rem 0.75rem' }}
            >
              Experience
            </a>
            <a
              href="/#projects"
              className="breadcrumb-link"
              style={{ fontSize: '0.9rem', padding: '0.5rem 0.75rem' }}
            >
              Projects
            </a>
          </div>
        </nav>

        <article>
          {selectedIsDraft && (
            <p className="draft-banner" role="note">
              Draft - not listed publicly. Only people with this link can see it.
            </p>
          )}
          <header>
            {category && (
              <p className="text-muted font-size-sm">
              {category.icon} {category.name}
              </p>
            )}
            {selectedPost.series && (
              <p className="text-muted font-size-sm" style={{ marginTop: '0.25rem' }}>
                Series: {writingSeries[selectedPost.series]?.icon} {getSeriesTitle(selectedPost)}
              </p>
            )}
            <SeriesNav post={selectedPost} position="top" />
            <h1 id="writing-detail-title" className="post-title">
              {selectedPost.title}
            </h1>
            <p className="text-muted font-size-lg" style={{ marginTop: '0.5rem' }}>
              <time dateTime={selectedPost.date}>{selectedPost.date}</time>
            </p>
          </header>

          {selectedPost.content && (
            <MathContent
              key={postId}
              className="writing-content margin-top-2xl"
              html={selectedPost.content}
              math={Boolean(selectedPost.math)}
            />
          )}

          {!selectedPost.content && selectedPost.summary && (
            <div className="margin-top-2xl">
              <p className="text-muted line-height-loose">{selectedPost.summary}</p>
            </div>
          )}

          <SeriesNav post={selectedPost} />
        </article>
      </section>
    )
  }

  // Show masonry grid view
  return (
    <section aria-labelledby="writing-title">
      <h1 id="writing-title">Writing</h1>
      <p className="text-muted margin-bottom-0">
        Articles, guides, and stories organized by category.
      </p>

      <div className="blog-masonry-grid">
        {writing.map((post) => {
          const category = writingCategories[post.category]
          const postSlug = getPostSlug(post)
          // Determine color based on category
          let collectionColor = 'blue'
          if (post.category === 'internet-finds') collectionColor = 'green'
          if (post.category === 'travel' || post.category === 'travel-food-experiences') collectionColor = 'purple'

          return (
            <div key={postSlug} className={`blog-card outer-card ${collectionColor}`}>
              <div className="tile-holder card-div">
                <div className="tile-content-holder">
                  <div className="category-holder">
                    {category && (
                      <a
                        className="post-category"
                        href={`#${category.id}`}
                        onClick={(e) => {
                          e.preventDefault()
                        }}
                      >
                        {category.icon} {category.name}
                      </a>
                    )}
                  </div>
                  {isDraft(post) && <span className="draft-badge">Draft</span>}
                  {post.series && (
                    <p className="text-muted font-size-xs" style={{ margin: '0 0 0.25rem' }}>
                      Series: {writingSeries[post.series]?.icon} {getSeriesTitle(post)}
                    </p>
                  )}
                  <a
                    className="subtitle-card"
                    href={getPostUrl(post)}
                  >
                    {post.title}
                  </a>
                  {post.summary && (
                    <p className="text-muted font-size-sm line-height-loose" style={{ marginTop: '0.5rem' }}>
                      {post.summary}
                    </p>
                  )}
                  <div style={{ marginTop: 'auto', paddingTop: '0.75rem' }}>
                    <p className="text-muted font-size-xs" style={{ margin: 0 }}>
                      <time dateTime={post.date}>{post.date}</time>
                    </p>
                    {post.stats && (
                      <p className="card-stats">{post.stats}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
