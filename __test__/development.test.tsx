import { render, screen, within } from "@testing-library/react"
import { DevlopementSection } from "@/components/home/development"
import { resources } from "@/constants"

describe("DevlopementSection", () => {
  it("renders the section heading", () => {
    render(<DevlopementSection />)

    expect(
      screen.getByRole("heading", {
        name: "Roadmaps",
      })
    ).toBeInTheDocument()
  })

  it("renders one navigation link for every resource", () => {
    render(<DevlopementSection />)

    const section = screen
      .getByRole("heading", {
        name: "Roadmaps",
      })
      .closest("section")

    expect(section).not.toBeNull()

    const links = within(section as HTMLElement).getAllByRole("link")
    expect(links).toHaveLength(resources.length)

    resources.forEach(({ title, description, href }) => {
      const link = within(section as HTMLElement).getByRole("link", {
        name: `${title} ${description}`,
      })

      expect(link).toHaveAttribute("href", href)
      expect(link).toHaveTextContent(description)
    })
  })
})
