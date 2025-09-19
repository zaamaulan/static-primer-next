"use client"

import Image from "next/image"
import { SplitText } from "./split-text"
import { Button } from "./ui/button"
import { ArrowUp } from "lucide-react"
import { motion } from "motion/react"

const features = [
  {
    image: "/features/unified-payments-api.png",
    label: "Unified Payments API",
  },
  {
    image: "/features/adaptive-3d-secure.png",
    label: "Adaptive 3D Secure",
  },
  {
    image: "/features/network-tokenization.png",
    label: "Network tokenization",
  },
  {
    image: "/features/centralized-vault.png",
    label: "Centralized vault",
  },
]

export const Feature = () => {
  return (
    <section className="w-full grid gap-12 max-md:px-6">
      <SplitText
        className="text-primary md:w-1/2 text-[28px]"
        text="No compromises. Our unified API and suite of tools optimize payments, no matter which processor you use"
      />
      <div className="grid md:grid-cols-2 grid-cols-1 xl:grid-cols-4 gap-10">
        {features.map((f, i) => (
          <div key={i} className="relative">
            <Image
              src={f.image}
              alt={f.label}
              width={314}
              height={314}
              className="rounded-3xl object-cover w-full object-center"
            />
            <motion.div variants={{ init: {}, hover: {} }} initial="init" whileHover="hover">
              <Button className="rounded-3xl text-base font-medium w-full justify-between h-[68px]">
                {f.label}

                <div className="relative w-6 h-8 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%_75%,transparent)]">
                  <AnimatedArrow initY={"0%"} hoverY={"-100%"} />
                  <AnimatedArrow initY={"100%"} hoverY={"0%"} />
                </div>
              </Button>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}

const AnimatedArrow = ({ initY, hoverY }: { initY: string | number; hoverY: string | number }) => (
  <motion.div
    variants={{ init: { y: initY }, hover: { y: hoverY } }}
    transition={{ ease: "easeInOut", duration: 0.3 }}
    className="absolute size-full grid place-items-center"
  >
    <ArrowUp className="!size-6" />
  </motion.div>
)
