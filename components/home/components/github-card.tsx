"use client"

import dynamic from "next/dynamic"
import { useTheme } from "next-themes"
import { useState, useEffect, useRef } from "react"

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((module) => module.GitHubCalendar),
  {
    ssr: false,
    loading: () => <div aria-hidden="true" className="min-h-24" />,
  }
)

export const GithubCard = () => {
  const { resolvedTheme } = useTheme()
  const [isCalendarVisible, setIsCalendarVisible] = useState(false)
  const calendarRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const calendarContainer = calendarRef.current
    if (!calendarContainer) return

    const timeout = window.setTimeout(() => setIsCalendarVisible(true), 0)
    return () => window.clearTimeout(timeout)
  }, [])

  return (
    <article ref={calendarRef} className="mt-9">
      <h3 className="mb-5 font-heading text-lg font-semibold tracking-widest">
        Github Activity
      </h3>
      {isCalendarVisible && (
        <GitHubCalendar
          username="omkashyap28"
          blockSize={9}
          blockMargin={3}
          colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
          tooltips={{
            activity: {
              text: ({ level, date }) =>
                `${level} activities on ${new Date(date).toLocaleDateString("en-GB")}`,
            },
            colorLegend: {
              text: (level) => `Activity level ${level + 1}`,
            },
          }}
        />
      )}
    </article>
  )
}
