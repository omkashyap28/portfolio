"use server"

import { SocialLinks } from "@/components/layout/social-links"
import { Suspense } from "react"
import { Loader } from "../layout/loader"

const FooterComponent = async () => {
  "use cache"
  const time = new Date().getFullYear()

  return (
    <footer className="relative mt-10 flex flex-col items-center justify-center gap-y-10 border-t py-10 text-sm sm:mt-20">
      <SocialLinks />
      <p className="mb-10 text-center text-sm text-muted-foreground">
        &copy; {time} Design & Develop by Hariom Kashyap.
      </p>
    </footer>
  )
}

export const Footer = async () => {
  return (
    <Suspense fallback={<Loader />}>
      <FooterComponent />
    </Suspense>
  )
}
