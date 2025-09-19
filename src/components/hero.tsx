"use client"

import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"
import { motion, MotionValue, Transition, useMotionValue, useSpring, useTransform } from "motion/react"
import Image from "next/image"
import { useEffect, useState } from "react"
import { PointerBadge } from "./pointer-badge"
import { Button } from "./ui/button"
import { SplitText } from "./split-text"

type LogoSide = "left" | "right"

type LogoItem = {
  src: string
  layer: "1" | "2" | "3"
  className?: string
}

type Logo = {
  side: LogoSide
  items: LogoItem[]
}

const logos: Logo[] = [
  {
    side: "left",
    items: [
      { src: "/hero/logo-10.png", layer: "3", className: "translate-x-14" },
      {
        src: "/hero/logo-14.png",
        layer: "2",
        className: "-translate-y-10 translate-x-72",
      },
      {
        src: "/hero/logo-12.png",
        layer: "3",
        className: "-translate-y-2 translate-x-4",
      },
      {
        src: "/hero/logo-8.png",
        layer: "1",
        className: "-translate-y-4 translate-x-60",
      },
      {
        src: "/hero/logo-9.png",
        layer: "2",
        className: "-translate-y-4 translate-x-10",
      },
      {
        src: "/hero/logo-11.png",
        layer: "2",
        className: "-translate-y-4 translate-x-80",
      },
      {
        src: "/hero/logo-13.png",
        layer: "2",
        className: "-translate-y-8 translate-x-32",
      },
    ],
  },
  {
    side: "right",
    items: [
      { src: "/hero/logo-2.png", layer: "2", className: "-translate-x-4" },
      {
        src: "/hero/logo-1.png",
        layer: "1",
        className: "-translate-x-52 -translate-y-4",
      },
      {
        src: "/hero/logo-6.png",
        layer: "3",
        className: "translate-x-4 -translate-y-6",
      },
      { src: "/hero/logo-4.png", layer: "1", className: "-translate-x-72" },
      {
        src: "/hero/logo-3.png",
        layer: "2",
        className: "-translate-x-20 -translate-y-12",
      },
      { src: "/hero/logo-5.png", layer: "2", className: "-translate-x-4" },
      { src: "/hero/logo-7.png", layer: "3", className: "-translate-x-40" },
    ],
  },
]

type TBadgeData = {
  animation: {
    x: number[]
    y: number[]
  }
  duration: number
  className: string
  color: string
  label: string
  orientation?: "default" | "right"
}

const badgeData = [
  {
    animation: {
      x: [0, 40, -40, -60, 0],
      y: [0, 40, 60, -20, 0],
    },
    duration: 5,
    className: "absolute right-0 translate-y-20 translate-x-10",
    color: "#FFDE6A",
    label: "eComm Manager",
    orientation: "right",
  },
  {
    animation: {
      x: [0, 40, 140, 200, 100, 0],
      y: [0, -40, -120, -100, -20, 0],
    },
    duration: 5.5,
    className: "absolute -left-1/12 bottom-1/12",
    color: "#FF8C78",
    label: "Head of Payments",
  },
  {
    animation: {
      x: [0, -130, -200, -30, 0],
      y: [0, -70, -30, -20, 0],
    },
    duration: 6,
    className: "absolute right-0 bottom-1/2 translate-y-40 -translate-x-10",
    color: "#86EFAC",
    label: "Head of Finance",
    orientation: "right",
  },
] satisfies TBadgeData[]

export const Hero = () => {
  const [windowSize, setWindowSize] = useState({
    width: 1920,
    height: 1080,
  })

  const mouseX = useMotionValue(windowSize.width / 2)
  const mouseY = useMotionValue(windowSize.height / 2)

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener("resize", handleResize)
    handleResize()
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY])

  const transition: Transition = {
    ease: [0.45, 0, 0.55, 1],
    repeat: Infinity,
    repeatDelay: 0.75,
    delay: 1,
  }

  return (
    <section className="grid place-items-center relative pb-24 max-lg:px-6">
      {logos.map((logo, index) => {
        return (
          <div
            key={index}
            className={cn(logo.side === "left" ? "left-0" : "right-0", "absolute inset-y-0 max-lg:hidden")}
          >
            {logo.items.map((item, itemIndex) => (
              <ParallaxItem key={itemIndex} item={item} mouseX={mouseX} mouseY={mouseY} windowSize={windowSize} />
            ))}
          </div>
        )
      })}

      <header className="space-y-10 flex flex-col items-center relative mt-20">
        <hgroup className="space-y-8 text-center max-w-4xl mx-auto">
          <SplitText
            whileInView="show"
            viewport={{ once: true }}
            text="Build brilliant commerce & payment experiences"
            className="text-5xl leading-tight lg:text-[68px] text-primary"
          />
          <SplitText
            whileInView="show"
            viewport={{ once: true }}
            text="Connect your favorite payment and commerce services, create beautiful customer journeys and expand into new
            markets fast—with one unified infrastructure."
            className="text-zinc-600 max-lg:text-sm"
          />
        </hgroup>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ bounce: 0, type: "spring", duration: 2 }}
        >
          <Button className="text-primary-foreground text-base font-normal rounded-full">
            Talk to our team <ChevronRight />
          </Button>
        </motion.div>

        {badgeData.map((badge, index) => (
          <motion.div
            key={index}
            animate={badge.animation}
            transition={{ ...transition, duration: badge.duration }}
            className={badge.className}
          >
            <PointerBadge color={badge.color} label={badge.label} orientation={badge.orientation} />
          </motion.div>
        ))}
      </header>
    </section>
  )
}

const ParallaxItem = ({
  item,
  mouseX,
  mouseY,
  windowSize,
}: {
  item: LogoItem
  windowSize: { width: number; height: number }
  mouseX: MotionValue<number>
  mouseY: MotionValue<number>
}) => {
  const distance = item.layer === "1" ? 20 : item.layer === "2" ? 10 : 5
  const size = item.layer === "1" ? 110 : item.layer === "2" ? 85 : 65

  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 20 })

  const x = useTransform(smoothX, [0, windowSize.width], [-distance, distance])
  const y = useTransform(smoothY, [0, windowSize.height], [-distance, distance])

  return (
    <motion.div style={{ x, y }}>
      <Image src={item.src} alt="logo" width={size} height={size} className={item.className} />
    </motion.div>
  )
}
