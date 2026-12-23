import PropTypes from 'prop-types'
import { getPostsBySeries, getPostSlug, getPostUrl, getSeriesTitle } from '../data/writing.js'

// Hash-only navigation keeps the scroll position, so jump back to the top
// when moving between posts in the series.
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'instant' })
}

// "Part N of M" label (position="top"), or a table of contents with
// previous/next links. Only for ordered series (posts with a seriesOrder) that
// have at least two listed posts; Rabbit Hole and the like have no order.
export default function SeriesNav({ post, position = 'bottom' }) {
  const posts = getPostsBySeries(post?.series).filter((p) => p.seriesOrder != null)
  const index = posts.indexOf(post)
  if (index === -1 || posts.length < 2) return null

  if (position === 'top') {
    return (
      <p className="text-muted font-size-sm" style={{ marginTop: '0.25rem' }}>
        Part {index + 1} of {posts.length}
      </p>
    )
  }

  const title = getSeriesTitle(post)
  const prev = posts[index - 1]
  const next = posts[index + 1]

  return (
    <nav className="series-nav margin-top-2xl" aria-label={`${title} series`}>
      <h2 className="series-nav-title">{title}</h2>
      <ol className="series-nav-list">
        {posts.map((p) => (
          <li key={getPostSlug(p)} className={p === post ? 'is-current' : undefined}>
            {p === post ? (
              <span aria-current="page">{p.title}</span>
            ) : (
              <a href={getPostUrl(p)} onClick={scrollToTop}>{p.title}</a>
            )}
          </li>
        ))}
      </ol>
      <div className="series-nav-pager">
        {prev && (
          <a className="series-nav-link" href={getPostUrl(prev)} onClick={scrollToTop}>
            <span className="series-nav-label">← Previous</span>
            <span>{prev.title}</span>
          </a>
        )}
        {next && (
          <a className="series-nav-link series-nav-next" href={getPostUrl(next)} onClick={scrollToTop}>
            <span className="series-nav-label">Next →</span>
            <span>{next.title}</span>
          </a>
        )}
      </div>
    </nav>
  )
}

SeriesNav.propTypes = {
  post: PropTypes.object,
  position: PropTypes.oneOf(['top', 'bottom']),
}
