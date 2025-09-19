"use client"

import { motion } from "motion/react"
import Image from "next/image"
import { useEffect, useState } from "react"

const logos = [
  "/merchant/merchant-1.svg",
  "/merchant/merchant-2.svg",
  "/merchant/merchant-3.svg",
  "/merchant/merchant-4.svg",
  "/merchant/merchant-5.svg",
  "/merchant/merchant-6.svg",
]

const marquee = {
  animate: { x: "-100%" },
  transition: { duration: 60, repeat: Infinity, ease: "linear" },
}

export const TrustedBy = () => {
  const [viewportWidth, setViewportWidth] = useState(0)

  useEffect(() => {
    const updateWidth = () => {
      setViewportWidth(window.innerWidth >= 1024 ? 1024 : window.innerWidth)
    }

    updateWidth()
    window.addEventListener("resize", updateWidth)

    return () => window.removeEventListener("resize", updateWidth)
  }, [])

  return (
    <section className="w-full space-y-10" style={{ width: `${viewportWidth}px` }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex items-center gap-1 justify-center uppercase text-lg font-medium max-lg:text-sm"
      >
        <span className="whitespace-nowrap">Businesses worldwide</span>
        <Image src={"/love.svg"} alt="love" width={25} height={24} />
        <span>Primer</span>
      </motion.div>
      <motion.div
        animate={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-nowrap [mask-image:linear-gradient(to_right,transparent,black_20%_80%,transparent)]"
      >
        <motion.div className="flex items-center" {...marquee}>
          {logos.map((logo, index) => (
            <div key={index} className="relative w-[100px] lg:w-[120px] mr-6 lg:mr-20 h-10 lg:h-14 shrink-0">
              <Image src={logo} alt={`merchant-${index + 1}`} fill />
            </div>
          ))}
        </motion.div>
        <motion.div aria-hidden="true" className="flex items-center" {...marquee}>
          {logos.map((logo, index) => (
            <div key={index} className="relative w-[100px] lg:w-[120px] mr-6 lg:mr-20 h-10 lg:h-14 shrink-0">
              <Image src={logo} alt={`merchant-${index + 1}`} fill />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
