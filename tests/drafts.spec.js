import { test, expect } from '@playwright/test'

// Drafts (`draft: true`) open by URL but stay out of lists and the sitemap.
// src/data/blog/draft-example.js is the fixture these tests rely on.
const DRAFT_TITLE = 'Draft Example: How Unlisted Posts Work'

test.describe('Draft posts', () => {
  test('are not listed on the Writing page', async ({ page }) => {
    await page.goto('/writing/')
    await expect(page.locator('#writing-title')).toBeVisible()
    await expect(page.locator('.blog-card').first()).toBeVisible()
    await expect(page.getByText(DRAFT_TITLE)).toHaveCount(0)
    await expect(page.locator('.draft-badge')).toHaveCount(0)
  })

  test('are not listed on the Home page', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('#writing')).toBeAttached()
    await expect(page.getByText(DRAFT_TITLE)).toHaveCount(0)
  })

  test('open directly by URL with a draft banner and noindex', async ({ page }) => {
    await page.goto('/writing/#draft-example')
    await expect(page.locator('#writing-detail-title')).toHaveText(DRAFT_TITLE)
    await expect(page.locator('.draft-banner')).toBeVisible()
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(1)
  })

  test('published posts are not marked as drafts', async ({ page }) => {
    await page.goto('/writing/#grit')
    await expect(page.locator('#writing-detail-title')).toBeVisible()
    await expect(page.locator('.draft-banner')).toHaveCount(0)
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0)
  })

  test('are listed with a badge in preview mode, and links keep preview', async ({ page }) => {
    await page.goto('/writing/?preview')
    const card = page.locator('.blog-card', { hasText: DRAFT_TITLE })
    await expect(card).toBeVisible()
    await expect(card.locator('.draft-badge')).toBeVisible()
    await expect(card.locator('a.subtitle-card')).toHaveAttribute('href', '/writing/?preview#draft-example')
  })

  test('are left out of the sitemap', async ({ request }) => {
    const response = await request.get('/sitemap.xml')
    expect(response.ok()).toBe(true)
    const xml = await response.text()
    expect(xml).toContain('/writing/#grit')
    expect(xml).not.toContain('draft-example')
  })
})
