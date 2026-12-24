import { slugify } from '../utils/slugify.js'

// Writing/blog posts organized by category

export const writingCategories = {
  'how-tos': {
    id: 'how-tos',
    name: 'How-Tos',
    description: 'Step-by-step guides and tutorials',
    icon: '📚',
  },
  algorithms: {
    id: 'algorithms',
    name: 'Algorithms',
    description: 'Problem-solving strategies, complexity analysis, and classic algorithms',
    icon: '🧮',
  },
  'communication-craft': {
    id: 'communication-craft',
    name: 'Communication Craft',
    description: 'Notes on writing, rhetoric, and clarity',
    icon: '✍️',
  },
  'internet-finds': {
    id: 'internet-finds',
    name: 'Internet Finds',
    description: 'Curated notes on useful links, tools, and ideas from the web',
    icon: '🌐',
  },
  travel: {
    id: 'travel',
    name: 'Travel',
    description: 'Destination notes, itineraries, and travel planning tips',
    icon: '✈️',
  },
  'book-notes': {
    id: 'book-notes',
    name: 'Book Notes',
    description: 'Highlights and reflections from books',
    icon: '📖',
  },
  'travel-food-experiences': {
    id: 'travel-food-experiences',
    name: 'Travel, Food & Experiences',
    description: 'Stories from travels, food adventures, and life experiences',
    icon: '✈️',
  },
  'quant-finance': {
    id: 'quant-finance',
    name: 'Quant Finance',
    description: 'Learning quantitative finance from scratch, one concept at a time',
    icon: '📈',
  },
  writes: {
    id: 'writes',
    name: 'Writes',
    description: 'Short quotes and reflections',
    icon: '✍️',
  },
}

// Blog series - a recurring "mode" of writing, independent of the topic category.
// A post can belong to a series, a category, both, or neither (uncategorized is fine
// while drafting; assign a category later once the shape of the post is clear).
export const writingSeries = {
  'brain-dump': {
    id: 'brain-dump',
    name: 'Brain Dump',
    description: 'Unfiltered first-pass notes - get it out of my head, tidy it later',
    icon: '🧠',
  },
  'rabbit-hole': {
    id: 'rabbit-hole',
    name: 'Rabbit Hole',
    description: 'Deep dives into whatever topic grabbed my curiosity',
    icon: '🕳️',
  },
  'self-introspection': {
    id: 'self-introspection',
    name: 'Self Introspection',
    description: 'Looking inward - how I think, act, and want to grow',
    icon: '🪞',
  },
}

// Display label for a post's series (registry name, then legacy seriesTitle, then raw id)
export function getSeriesTitle(post) {
  if (!post?.series) return null
  return writingSeries[post.series]?.name ?? post.seriesTitle ?? post.series
}

// Import individual blog posts
import articulationPerspicuityEloquence from './blog/articulation-perspicuity-eloquence.js'
import howStrangeItIsToBeAnythingAtAll from './blog/how-strange-it-is-to-be-anything-at-all.js'
import happyIsTheManQuote from './blog/happy-is-the-man-who-finds-a-true-friend-and-far-happier-is-he-who-finds-that-true-friend-in-his-wife.js'
import iAmComposingLikeAGodQuote from './blog/i-am-composing-like-a-god-as-if-it-simply-had-to-be-done-as-it-has-been-done.js'
import iNeverForceMyselfToBeDevoutQuote from './blog/i-never-force-myself-to-be-devout-except-when-i-feel-so-inspired-and-never-compose-hymns-of-prayers-unless-i-feel-within-me-real-and-true-devotion.js'
import myTasteIsPrettySimpleIAmEasilySatisfiedWithTheBest from './blog/my-taste-is-pretty-simple-i-am-easily-satisfied-with-the-best.js'
import thereAreCathedralsEverywhereForThoseHasEyesToSeeIt from './blog/there-are-cathedrals-everywhere-for-those-has-eyes-to-see-it.js'
import justBcozItsDifficultDoesntMeanItsWorthWhile from './blog/just-bcoz-its-difficult-doesnt-mean-its-worth-while.js'
import nobodyClapsUntilEverybodyClaps from './blog/nobody-claps-until-everybody-claps.js'
import ifMoneyAndStatusIsNoObjectWhatWouldYouDo from './blog/if-money-and-status-is-no-object-what-would-you-do.js'
import theWorldIsThereForTaking from './blog/the-world-is-there-for-taking.js'
import whyDogsAreSpecial from './blog/why-dogs-are-special.js'
import soc2Overview from './blog/soc2-overview.js'
import gameOfLifePrinciples from './blog/game-of-life-principles.js'
import albumsYouMustHear from './blog/1001-albums-you-must-hear-before-you-die.js'
import grit from './blog/grit.js'
import discernmentQuality from './blog/discernment-quality.js'
import roadmapSh from './blog/roadmap-sh.js'
import internetFindsIntro from './blog/internet-finds-intro.js'
import bhuj from './blog/bhuj.js'
import dehradun from './blog/dehradun.js'
import goa from './blog/goa.js'
import gokarna from './blog/gokarna.js'
import haridwar from './blog/haridwar.js'
import jaipur from './blog/jaipur.js'
import jodhpur from './blog/jodhpur.js'
import kargil from './blog/kargil.js'
import leh from './blog/leh.js'
import manali from './blog/manali.js'
import mumba from './blog/mumba.js'
import rannOfKuch from './blog/rann-of-kuch.js'
import rishikesh from './blog/rishikesh.js'
import shimla from './blog/shimla.js'
import srinagar from './blog/srinagar.js'
import udupi from './blog/udupi.js'

// Posts listed in a hand-picked order (kept as-is from before auto-discovery)
const orderedPosts = [
  albumsYouMustHear,
  articulationPerspicuityEloquence,
  grit,
  discernmentQuality,
  roadmapSh,
  internetFindsIntro,
  howStrangeItIsToBeAnythingAtAll,
  happyIsTheManQuote,
  iAmComposingLikeAGodQuote,
  iNeverForceMyselfToBeDevoutQuote,
  myTasteIsPrettySimpleIAmEasilySatisfiedWithTheBest,
  thereAreCathedralsEverywhereForThoseHasEyesToSeeIt,
  justBcozItsDifficultDoesntMeanItsWorthWhile,
  nobodyClapsUntilEverybodyClaps,
  ifMoneyAndStatusIsNoObjectWhatWouldYouDo,
  theWorldIsThereForTaking,
  whyDogsAreSpecial,
  soc2Overview,
  gameOfLifePrinciples,
  haridwar,
  rishikesh,
  dehradun,
  shimla,
  manali,
  leh,
  kargil,
  srinagar,
  jaipur,
  jodhpur,
  bhuj,
  rannOfKuch,
  mumba,
  goa,
  gokarna,
  udupi,
]

// Every other file in ./blog is picked up automatically - just drop a new post
// file in that folder. These are shown first, newest date first.
const blogModules = import.meta.glob('./blog/*.js', { eager: true, import: 'default' })
const discoveredPosts = Object.values(blogModules)
  .filter((post) => post && !orderedPosts.includes(post))
  .sort((a, b) => String(b.date).localeCompare(String(a.date)))

// Every post, drafts included - used to open a post directly by its URL
export const allWriting = [...discoveredPosts, ...orderedPosts]

// A post with `draft: true` is unlisted: it opens at /writing/#<id> but is
// left out of every list, count and the sitemap until the flag is removed.
export function isDraft(post) {
  return post?.draft === true
}

// Add ?preview to any page URL to list drafts too (marked with a Draft badge)
export function isPreviewMode() {
  if (typeof window === 'undefined') return false
  return new URLSearchParams(window.location.search).has('preview')
}

// Listed writing posts - the home page shows the first three
export const writing = isPreviewMode()
  ? allWriting
  : allWriting.filter((post) => !isDraft(post))

// Post slug used in URLs: /writing/#<slug>
export function getPostSlug(post) {
  return post?.id ?? slugify(post?.title ?? '')
}

// Keep ?preview on internal links so drafts stay visible while browsing
export function withPreview(href) {
  if (!isPreviewMode()) return href
  const [path, hash] = href.split('#')
  const url = `${path}${path.includes('?') ? '&' : '?'}preview`
  return hash === undefined ? url : `${url}#${hash}`
}

// URL of a post's page
export function getPostUrl(post) {
  return withPreview(`/writing/#${getPostSlug(post)}`)
}

// Find any post by slug, drafts included
export function findPost(slug) {
  if (!slug) return null
  return allWriting.find((post) => getPostSlug(post) === slug) ?? null
}

// Helper function to get posts by category
export function getPostsByCategory(categoryId) {
  if (!categoryId) return writing
  return writing.filter((post) => post.category === categoryId)
}

// Helper function to get posts by series
export function getPostsBySeries(seriesId) {
  if (!seriesId) return []
  return writing
    .filter((post) => post.series === seriesId)
    .sort((a, b) => (a.seriesOrder ?? Infinity) - (b.seriesOrder ?? Infinity) || 0)
}

// Helper function to get posts that have no category yet
export function getUncategorizedPosts() {
  return writing.filter((post) => !writingCategories[post.category])
}

// Helper function to get all categories that have posts
export function getActiveCategories() {
  const categoryIds = new Set(writing.map((post) => post.category))
  return Object.values(writingCategories).filter((cat) =>
    categoryIds.has(cat.id)
  )
}
