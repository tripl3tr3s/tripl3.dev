import { cleanup, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import Research from "@/components/research"

afterEach(cleanup)

describe("Research evidence cards", () => {
  it("renders the four evidence metrics as named cards", () => {
    render(<Research />)

    expect(screen.getByLabelText("MCP tool surface: 46 tools")).toBeInTheDocument()
    expect(screen.getByLabelText("Automated tests: 8,900+")).toBeInTheDocument()
    expect(screen.getByLabelText("Public building blocks: 1 package + 3 repos")).toBeInTheDocument()
    expect(screen.getByLabelText("Reliability benchmark: v2 contract")).toBeInTheDocument()
  })

  it("uses the efficient video preview for the evaluation lab", async () => {
    render(<Research />)

    const video = await screen.findByLabelText("AI Reliability and Evaluation Lab CLI demonstration")
    await waitFor(() => expect(video).toHaveAttribute("src", "/ai-reliability-eval-lab-demo.mp4"))
    expect(video).toHaveAttribute("poster", "/ai-reliability-eval-lab-demo-poster.webp")
    expect(video).toHaveAttribute("preload", "metadata")
    expect(video).toHaveClass("object-cover", "object-left")
    expect(screen.getByRole("button", { name: "Play AI Reliability and Evaluation Lab demonstration" })).toBeInTheDocument()
    expect(screen.getByText("03")).toHaveClass("bottom-4", "left-4")
  })

  it("shows the CFDI eval's headline result instead of an image", () => {
    render(<Research />)

    const caseStudy = document.querySelector('[data-caso="cfdi-eval"]')
    expect(caseStudy).not.toBeNull()
    expect(caseStudy).toHaveTextContent("trials passed, without vs with the rules")
    expect(caseStudy).toHaveTextContent("24/75 vs 24/25")
    expect(caseStudy).not.toHaveTextContent("direct vs routed")
  })

  it("shows the Tramaloom studio screenshot with links to the site and the code", () => {
    render(<Research />)

    expect(screen.getByAltText("Tramaloom interface")).toHaveAttribute("src", expect.stringContaining("tramaloom-studio.webp"))
    expect(screen.getByRole("link", { name: /Open the studio/ })).toHaveAttribute("href", "https://tramaloom.com")
    expect(screen.getByText("05")).toBeInTheDocument()
  })

  it("shows the entropy-collapse simulation mid-run, linking to the live page", () => {
    render(<Research />)

    const caseStudy = document.querySelector('[data-caso="entropy-collapse"]')
    expect(caseStudy).not.toBeNull()
    expect(screen.getByAltText("Entropy Collapse, Visualized interface")).toHaveAttribute(
      "src",
      expect.stringContaining("entropy-collapse-sim.webp"),
    )
    expect(screen.getByRole("link", { name: /Run the simulation/ })).toHaveAttribute(
      "href",
      "https://tripl3.dev/entropy-collapse",
    )
    expect(screen.getByText("06")).toBeInTheDocument()
  })
})
