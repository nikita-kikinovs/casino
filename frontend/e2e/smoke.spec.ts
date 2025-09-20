import { test, expect } from '@playwright/test'

test('landing page renders auth layout', async ({ page }) => {
  await page.goto('/auth/sign-in')
  await expect(page.getByRole('heading', { name: /sign in to your account/i })).toBeVisible()
})
