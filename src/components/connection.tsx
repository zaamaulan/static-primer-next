"use client"

import { ChevronRight } from "lucide-react"
import { motion } from "motion/react"
import Image from "next/image"
import { ConnShape01, ConnShape02, ConnShape03, ConnShape04 } from "./icon/connection-shape"
import { SplitText } from "./split-text"
import { Button } from "./ui/button"

const shapes = [ConnShape01, ConnShape02, ConnShape03, ConnShape04]
const shapeColors = [
  "#6772E5",
  "#032550",
  "#093554",
  "#2C4E7B",
  "#000000",
  "#202020",
  "#41B4D2",
  "#BEE4FE",
  "#000000",
  "#202020",
  "#41B4D2",
  "#BEE4FE",
]

const connContent = [
  {
    bgColor: "#F3EBFF",
    image: "/connections/image-1.png",
    content:
      "Smash your goals with a clear source of truth across your entire stack. Track and manage payments, reporting, everything—from one beautiful dashboard.",
    cta: {
      label: "Explore Connections",
      icon: ChevronRight,
    },
  },
  {
    bgColor: "#DCFCE7",
    image: "/connections/image-2.png",
    content:
      "Save countless hours and handle reconciliation seamlessly for allyour payment providers. Ditch those messy spreadsheets for good,we’ve automated it all.",
    cta: {
      label: "Learn more",
      icon: ChevronRight,
    },
  },
]

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.05,
    },
  },
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      bouce: 0,
      type: "spring",
    },
  },
}

export const Connection = () => {
  return (
    <section className="w-full">
      <div className="bg-[#FAFAFA] rounded-3xl p-14 flex flex-col gap-12">
        <SplitText
          className="text-primary md:w-1/2 text-[28px]"
          text="Unlimited apps and integrations to grow your payment and commerce stack"
        />
        <motion.div
          className="flex items-center justify-between max-md:hidden"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {shapeColors.map((color, i) => {
            const Shape = shapes[i % shapes.length]
            return (
              <motion.div key={i} variants={itemVariants}>
                <Shape color={color} />
              </motion.div>
            )
          })}
        </motion.div>
        <Button variant={"outline"} className="rounded-full bg-transparent border-zinc-600 w-fit">
          Explore Connetions <ChevronRight />
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {connContent.map((item, i) => (
          <div
            key={i}
            style={{ backgroundColor: item.bgColor }}
            className="rounded-3xl p-6 md:py-36 grid place-items-center md:px-16 gap-16"
          >
            <Image src={item.image} alt={`image-${i}`} width={544} height={482} />
            <div className="space-y-8 grid place-items-center">
              <SplitText className="text-center text-zinc-600" text={item.content} />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ bounce: 0, type: "spring", duration: 2 }}
              >
                <Button variant={"outline"} className="rounded-full bg-transparent border-zinc-600 w-fit">
                  {item.cta.label}
                  <item.cta.icon />
                </Button>
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
