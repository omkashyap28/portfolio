import Link from "next/link"
import { Container } from "./container"
import { ThemeButton } from "./theme-button"

const NAVIGATION_LINKS = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Projects",
    href: "/projects",
  },
  {
    title: "Contact",
    href: "/contact",
  },
  {
    title: "Resume",
    href: "/resume",
    prefetch: false,
  },
]

export const Navbar = () => {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-9 h-14 w-full bg-transparent sm:top-3 sm:h-12">
      <Container className="pointer-events-auto flex h-full items-center justify-between bg-background/70 backdrop-blur-sm sm:h-12 sm:rounded-lg sm:border sm:shadow">
        <nav className="flex h-full scroll-fade-r scrollbar-none items-center gap-x-3 overflow-x-auto pl-2 font-semibold sm:gap-x-4 sm:px-2 sm:pl-4">
          {NAVIGATION_LINKS.map(({ href, title, prefetch }) => (
            <Link
              href={href}
              prefetch={prefetch}
              className="rounded text-sm text-muted-foreground transition-all duration-150 outline-none select-none hover:text-foreground focus-visible:border focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              key={title}
              title={title}
            >
              {title}
            </Link>
          ))}
        </nav>
        <ThemeButton />
      </Container>
    </header>
  )
}
