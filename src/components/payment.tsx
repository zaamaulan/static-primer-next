"use client"

import { ArrowUp, Clock10, Globe2, ShieldCheck } from "lucide-react"
import { SplitText } from "./split-text"
import { motion } from "motion/react"

const features = [
  {
    icon: ArrowUp,
    label: "99.99% platform uptime",
  },
  {
    icon: ShieldCheck,
    label: "PCI-1 & GDPR-compliant",
  },
  {
    icon: Globe2,
    label: "Global coverage",
  },
  {
    icon: Clock10,
    label: "24/7 incident response",
  },
]

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.4,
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
      duration: 2,
      bouce: 0,
      type: "spring",
    },
  },
}

export const Payment = () => {
  return (
    <section className="max-lg:px-4 w-full flex flex-col gap-20">
      <div className="text-center flex flex-col items-center gap-6 lg:gap-10 lg:max-w-3xl mx-auto ">
        <SplitText
          whileInView="show"
          viewport={{ once: true }}
          text="Payments"
          className="text-primary font-medium uppercase max-lg:text-sm"
        />
        <SplitText
          whileInView="show"
          viewport={{ once: true }}
          text="Your fully agnostic payment infrastructure"
          className="text-primary text-3xl lg:text-[44px] text-center"
        />
        <SplitText
          whileInView="show"
          viewport={{ once: true }}
          text="Integrate Primer once to boost your payment success forever. Create your own payment experience, then track and manage everything seamlessly across your payment processors."
          className="text-zinc-600 max-lg:text-sm"
        />
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid lg:grid-cols-4 gap-10 lg:place-items-center "
      >
        {features.map((f, i) => (
          <motion.div key={i} variants={itemVariants} className="flex items-center gap-3">
            <div className="size-9 bg-[#FFEBA4] grid place-items-center rounded-full shrink-0">
              <f.icon />
            </div>
            <p className="text-zinc-600">{f.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
