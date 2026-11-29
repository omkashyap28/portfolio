"use client"

import { memo, useEffect, useRef } from "react"
import { useTheme } from "next-themes"

type ParticlesJSConfig = {
  particles: {
    number: {
      value: number
      density: {
        enable: boolean
        value_area: number
      }
    }
    color: { value: string }
    shape: {
      type: string
      stroke: { width: number; color: string }
    }
    opacity: {
      value: number
      random: boolean
      anim: {
        enable: boolean
        speed: number
        opacity_min: number
        sync: boolean
      }
    }
    size: {
      value: number
      random: boolean
      anim: {
        enable: boolean
        speed: number
        size_min: number
        sync: boolean
      }
    }
    line_linked: {
      enable: boolean
      distance: number
      color: string
      opacity: number
      width: number
    }
    move: {
      enable: boolean
      speed: number
      direction: string
      random: boolean
      straight: boolean
      out_mode: string
      bounce: boolean
    }
  }
  interactivity: {
    detect_on: string
    events: {
      onhover: { enable: boolean; mode: string }
      onclick: { enable: boolean; mode: string }
      resize: boolean
    }
    modes: {
      grab: {
        distance: number
        line_linked: { opacity: number }
      }
      push: { particles_nb: number }
    }
  }
  retina_detect: boolean
}

declare global {
  interface Window {
    particlesJS?: (id: string, config: ParticlesJSConfig) => void
    pJSDom?: Array<{
      pJS: {
        fn: {
          vendors: {
            destroypJS: () => void
          }
        }
      }
    }>
  }
}

const ParticlesBackground = () => {
  const { resolvedTheme } = useTheme()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const hero = document.getElementById("hero")
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let heroIsVisible = !hero
    let isLoading = false
    let isActive = false
    let generation = 0
    let scheduledTimeout: number | undefined

    const canAnimate = () =>
      heroIsVisible &&
      document.visibilityState === "visible" &&
      !reducedMotion.matches

    const stopParticles = () => {
      generation += 1
      isLoading = false
      if (scheduledTimeout !== undefined) {
        window.clearTimeout(scheduledTimeout)
        scheduledTimeout = undefined
      }

      if (isActive) {
        window.pJSDom?.forEach((instance) => {
          instance.pJS.fn.vendors.destroypJS()
        })
        window.pJSDom = []
        isActive = false
      }
      container.classList.remove("particles-ready")
    }

    const loadParticles = async (requestGeneration: number) => {
      try {
        // @ts-expect-error particles.js does not provide TypeScript declarations
        const particlesModule = await import("particles.js")
        if (requestGeneration !== generation || !canAnimate()) return

        const particlesJS =
          window.particlesJS ??
          (
            particlesModule as unknown as {
              default?: typeof window.particlesJS
            }
          ).default

        if (!particlesJS) {
          console.error(
            "particles.js did not expose its initialization function."
          )
          return
        }

        const color = resolvedTheme === "light" ? "#000000" : "#ffffff"
        particlesJS("particles-js", {
          particles: {
            number: {
              value: 24,
              density: {
                enable: false,
                value_area: 1400,
              },
            },
            color: { value: color },
            shape: {
              type: "circle",
              stroke: { width: 0, color },
            },
            opacity: {
              value: 0.8,
              random: true,
              anim: {
                enable: false,
                speed: 1,
                opacity_min: 0.1,
                sync: false,
              },
            },
            size: {
              value: 3,
              random: true,
              anim: {
                enable: false,
                speed: 40,
                size_min: 0.1,
                sync: false,
              },
            },
            line_linked: {
              enable: true,
              distance: 100,
              color,
              opacity: 0.5,
              width: 1,
            },
            move: {
              enable: true,
              speed: 1.2,
              direction: "none",
              random: false,
              straight: false,
              out_mode: "out",
              bounce: false,
            },
          },
          interactivity: {
            detect_on: "canvas",
            events: {
              onhover: {
                enable: false,
                mode: "grab",
              },
              onclick: {
                enable: false,
                mode: "push",
              },
              resize: false,
            },
            modes: {
              grab: {
                distance: 400,
                line_linked: { opacity: 0.8 },
              },
              push: { particles_nb: 4 },
            },
          },
          retina_detect: true,
        })

        isActive = true
        requestAnimationFrame(() => {
          if (requestGeneration === generation && canAnimate()) {
            container.classList.add("particles-ready")
          }
        })
      } catch (error) {
        console.error("Unable to load particles.js:", error)
      } finally {
        if (requestGeneration === generation) isLoading = false
      }
    }

    const startParticles = () => {
      if (
        !canAnimate() ||
        isActive ||
        isLoading ||
        scheduledTimeout !== undefined
      ) {
        return
      }

      scheduledTimeout = window.setTimeout(() => {
        scheduledTimeout = undefined
        const requestGeneration = ++generation
        isLoading = true
        void loadParticles(requestGeneration)
      }, 1200)
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") stopParticles()
      else startParticles()
    }

    const handleMotionChange = () => {
      if (reducedMotion.matches) stopParticles()
      else startParticles()
    }

    const intersectionObserver = hero
      ? new IntersectionObserver(([entry]) => {
          heroIsVisible = entry.isIntersecting
          if (heroIsVisible) startParticles()
          else stopParticles()
        })
      : undefined

    if (hero) intersectionObserver?.observe(hero)
    document.addEventListener("visibilitychange", handleVisibilityChange)
    reducedMotion.addEventListener("change", handleMotionChange)

    if (!hero) startParticles()

    return () => {
      intersectionObserver?.disconnect()
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      reducedMotion.removeEventListener("change", handleMotionChange)
      stopParticles()
    }
  }, [resolvedTheme])

  return (
    <div
      id="particles-js"
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 min-h-dvh w-full overflow-hidden transition-[opacity,transform] duration-1200 ease-out motion-reduce:transition-none"
    />
  )
}

export const Particles = memo(ParticlesBackground)
