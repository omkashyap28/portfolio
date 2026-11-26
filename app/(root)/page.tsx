import { AboutSection } from "@/components/home/about"
import { DevlopementSection } from "@/components/home/development"
import { Hero } from "@/components/home/hero"
import { RecentWorksSection } from "@/components/home/recent-works"
import { Metadata } from "next"

export const metadata: Metadata = {
  description:
    "I'm Hariom Kashyap, a Frontend Developer passionate about building modern, responsive web experiences using React, Next.js, TypeScript, and JavaScript.",
}

const Page = () => {
  return (
    <div className="pointer-events-auto w-full">
      <Hero />
      <RecentWorksSection />
      <AboutSection />
      <DevlopementSection />
    </div>
  )
}

export default Page
