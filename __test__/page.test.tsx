import { render, screen } from "@testing-library/react"
import Page from "@/app/(root)/page"

describe("Page", () => {
  it("renders the homepage content without navbar or footer", () => {
    render(<Page />)

    expect(
      screen.getByRole("heading", {
        name: "Hey, I am Hariom Kashyap - Frontend Engineer",
      })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: "Tools & Technologies" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: "Recent Works" })
    ).toBeInTheDocument()
    expect(screen.getByText("Code Snippets")).toBeInTheDocument()
    expect(screen.getByText("React Pings")).toBeInTheDocument()
    expect(screen.getByText("Shoppy Cart")).toBeInTheDocument()
    expect(
      screen.getByText("India Institute of Computer Science (Reimagine)")
    ).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: "About Me" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: "Roadmaps" })
    ).toBeInTheDocument()
  })
})
