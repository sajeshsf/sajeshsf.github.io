# Blog Content

Individual blog post content files.

## Overview

Each blog post is stored as a separate JavaScript file that exports the post content.

**Example (soc2-overview.js):**

```javascript
export default {
  title: 'Post Title',
  date: '2025-01-16',
  category: 'how-tos', // or 'communication-craft', 'internet-finds', 'book-notes', 'travel', 'travel-food-experiences', 'writes'
  summary: 'Brief summary of the post',
  content: '<HTML content with the full post>',
  seriesTitle: 'Series Name' // Optional
}
```
## Adding New Posts

1. Create a new file in this directory (e.g., `my-post.js`) - copy `draft-example.js` as a starting point
2. Export the post content following the structure (include an `id`, used in the URL: `/writing/#my-post`)
3. That's it - `writing.js` picks up every file in this folder automatically and lists new posts first, newest date first. Don't edit `writing.js`, `index.css` or the sitemap for a new post; keeping each post to its own file is what lets post PRs merge without conflicts.

## Drafts: merge early, publish when ready

Add `draft: true` to a post to keep it unlisted:

- It opens at its URL, `/writing/#my-post`, with a "Draft" banner and a `noindex` tag for search engines.
- It is left out of the Writing page, the Home page, category and series lists, and the sitemap.
- Add `?preview` to a page URL (e.g. `/writing/?preview`) to list drafts too, each marked with a Draft badge.

Workflow: merge the post with `draft: true`, review it on the live site by URL, keep refining it in small merges, then delete `draft: true` and merge to publish.

Drafts are unlisted, not private: the content ships in the site's JavaScript, so anyone with the link (or reading the source) can see it. Keep anything confidential on a branch and preview it locally with `npm run dev`.

## Content Format

- **title**: Post title (required)
- **date**: Publication date in ISO format (YYYY-MM-DD) (required)
- **category**: One of 'how-tos', 'communication-craft', 'internet-finds', 'book-notes', 'travel', 'travel-food-experiences', 'writes'
- **summary**: Brief summary for listing pages (optional but recommended)
- **draft**: `true` to keep the post unlisted until it is ready (optional)
- **math**: `true` to render LaTeX (`$...$`, `$$...$$`) with KaTeX (optional)
- **updated**: Last-updated date (YYYY-MM-DD) used for the sitemap's `lastmod` (optional; defaults to `date`)
- **content**: Full HTML content of the post (required)
- **category**: Optional while drafting - an uncategorized post still renders; assign a category later
- **series**: Optional series id from `writingSeries` in `writing.js` (`'brain-dump'`, `'rabbit-hole'`, `'self-introspection'`)
- **seriesOrder**: Position of the post in its series (optional). Series with 2+ listed posts get "Part N of M", a table of contents and previous/next links
- **seriesTitle**: Legacy display name for series not in the registry (optional)

## Series vs. Category

- **Category** = the topic (book notes, travel, how-tos...).
- **Series** = the mode of writing (Brain Dump, Rabbit Hole, Self Introspection).

They are independent: a post can have either, both, or neither. To add a new series, add an entry to `writingSeries` in `src/data/writing.js`.

## HTML Content

The `content` field can contain HTML. Common tags used:
- `<p>` for paragraphs
- `<h2>`, `<h3>` for headings
- `<ul>`, `<ol>`, `<li>` for lists
- `<code>` for inline code
- `<pre>` for code blocks
- `<a>` for links
- `<strong>`, `<em>` for emphasis

## Related Documentation

- [Data](../README.md) - How blog posts are integrated into the writing data
- [Pages](../../pages/README.md) - How blog posts are displayed
- [Components](../../components/README.md) - Components used for rendering posts
