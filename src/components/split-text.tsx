"use client"
import React from "react"
import { HTMLMotionProps, motion } from "motion/react"
import { cn } from "@/lib/utils"

export const SplitText = ({
  text,
  className,
  duration = 1,
  ...props
}: {
  text: string
  className?: string
  duration?: number
} & HTMLMotionProps<"div">) => {
  const words = text.split(" ")
  const wordsLength = words.length

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0, duration } },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate={!props.whileInView ? "show" : "hidden"}
      className={cn("", className)}
      {...props}
    >
      {words.map((word, index) => (
        <motion.span key={index} variants={itemVariants} className="inline-block [will-change:transform,opacity]">
          {word + (index !== wordsLength - 1 ? "\u00A0" : "")}
        </motion.span>
      ))}
    </motion.div>
  )
}
