import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

const IFRAME_TITLE = "Entropy Collapse and Top-p Sampling"

test("lists the simulation in the Research section with a link to the live page", async ({ page }) => {
  await page.goto("/")

  await expect(page.getByRole("heading", { name: "Entropy Collapse, Visualized" })).toBeVisible()
  await expect(page.getByRole("link", { name: /Run the simulation/ })).toHaveAttribute("href", "https://tripl3.dev/entropy-collapse")
})

test("lets search engines index the simulation page", async ({ page }) => {
  await page.goto("/entropy-collapse")

  await expect(page.locator('meta[name="robots"]')).toHaveCount(0)
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /entropy-collapse-og\.png$/)
})

test("runs the simulation from labelled, keyboard-operable controls", async ({ page }) => {
  await page.goto("/entropy-collapse")
  const demo = page.frameLocator(`iframe[title="${IFRAME_TITLE}"]`)

  await expect(demo.getByLabel(/Starting logit x₁/)).toHaveValue("1.5")
  await expect(demo.getByLabel(/Penalty strength/)).toBeVisible()
  await expect(demo.getByLabel(/Top-p threshold/)).toBeVisible()

  await demo.getByRole("button", { name: "Sample once" }).click()
  await expect(demo.locator("#stepCounter")).toHaveText("step 1")

  const topP = demo.getByRole("switch", { name: "Top-p filtering" })
  await expect(topP).toHaveAttribute("aria-checked", "false")
  await topP.focus()
  await topP.press("Space")
  await expect(topP).toHaveAttribute("aria-checked", "true")
  await expect(demo.getByText("x₃ excluded")).toBeVisible()
})

test("links back to the site instead of trapping the visitor", async ({ page }) => {
  await page.goto("/entropy-collapse")
  const demo = page.frameLocator(`iframe[title="${IFRAME_TITLE}"]`)

  const back = demo.getByRole("link", { name: "Back to Research" })
  await expect(back).toHaveAttribute("href", "/#work")
  await expect(back).toHaveAttribute("target", "_top")
})

test("has no serious accessibility violations in the simulation", async ({ page }) => {
  await page.goto("/demos/entropy-collapse/")
  const results = await new AxeBuilder({ page }).analyze()
  const materialViolations = results.violations.filter((violation) => violation.impact === "serious" || violation.impact === "critical")
  expect(materialViolations).toEqual([])
})
