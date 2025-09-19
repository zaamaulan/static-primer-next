"use client"

import React from "react"
import { Button } from "./ui/button"
import { ChevronRight } from "lucide-react"
import { SplitText } from "./split-text"
import { motion } from "motion/react"

export const Automation = () => {
  return (
    <section className="lg:max-w-3xl mx-auto grid place-items-center gap-8 max-lg:px-4">
      <div className="text-center flex flex-col items-center gap-6 lg:gap-10">
        <SplitText
          whileInView="show"
          viewport={{ once: true }}
          text="Automation"
          className="text-primary font-medium uppercase max-lg:text-sm"
        />
        <SplitText
          whileInView="show"
          viewport={{ once: true }}
          className="text-primary lg:text-[44px] text-3xl text-center"
          text="Powerful automation with zero code"
        />
        <SplitText
          whileInView="show"
          viewport={{ once: true }}
          className="text-zinc-600 max-lg:text-sm"
          text="Drive more revenue with sophisticated, end-to-end Workflows. Build brilliant customer journeys and keep customers happy with limitless payment options and commerce services."
        />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ bounce: 0, type: "spring", duration: 2 }}
        className="[will-change:transform,opacity]"
      >
        <Button className="rounded-full">
          Explore automation <ChevronRight />
        </Button>
      </motion.div>
    </section>
  )
}
