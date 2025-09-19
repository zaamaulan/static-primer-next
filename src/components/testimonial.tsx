"use client"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { motion } from "motion/react"
import Image from "next/image"
import { useState } from "react"
import { PointerBadge } from "./pointer-badge"

const tabs = [
  {
    value: "payments",
    label: "Orchestrate payments",
    content: "Orchestrate payments",
  },
  {
    value: "shipping",
    label: "Streamline shipping & returns",
    content: "Streamline shipping & returns",
  },
  {
    value: "loyalty",
    label: "Build customer loyalty",
    content: "Build customer loyalty",
  },
  {
    value: "marketplace",
    label: "Manage your marketplace",
    content: "Manage your marketplace",
  },
  {
    value: "efficiency",
    label: "Increase operational efficiency",
    content: "Increase operational efficiency",
  },
] as const

type TabValue = (typeof tabs)[number]["value"]

export const Testimonial = () => {
  const [activeTab, setActiveTab] = useState<TabValue>(tabs[0].value)

  return (
    <section className="w-full">
      <Tabs defaultValue={activeTab} onValueChange={(value) => setActiveTab(value as TabValue)} className="gap-20">
        <TabsList className="md:grid grid-cols-5 bg-transparent h-full flex flex-col max-md:gap-2">
          {tabs.map((t) => (
            <TabsTrigger key={t.value} value={t.value} asChild>
              <div className="flex flex-col justify-between relative">
                <p
                  className={cn(
                    activeTab === t.value ? "text-primary" : "text-zinc-500",
                    "text-lg font-medium px-10 text-center bg-transparent whitespace-normal rounded-none transition-colors duration-200"
                  )}
                >
                  {t.label}
                </p>
                {activeTab === t.value && (
                  <motion.div
                    layoutId="underline"
                    className="bg-[#FF8C78] h-1 absolute -bottom-1 md:-bottom-4 inset-x-0"
                  ></motion.div>
                )}
              </div>
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="bg-[#EEF0FF] rounded-3xl flex flex-col justify-center p-6 md:p-16 items-center md:gap-12">
          <div className="relative w-full md:w-[398px] h-[292px]">
            <Image src="/testimonial/image-1.png" alt="image-1" height={292} width={398} />
            <PointerBadge
              color="#FF8C78"
              label="Head of payments"
              orientation="right"
              className="top-1/4 md:top-1/2 md:-translate-y-4 -right-20 absolute"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-20 max-w-4xl">
            <div className="flex flex-col justify-between gap-6">
              <div>
                <p className="text-primary">@AndrewMiles</p>
                <p className="text-zinc-500 text-sm">Head of Alliance & Partnerships</p>
              </div>
              <p className="text-lg lg:text-2xl">
                With <span className="text-[#FF8C78]">@Primer</span>, we can have a different workflow for each market.
                This level of flexibility means the world, especially to our multinational customers 🛴🔥
              </p>
            </div>
            <Image
              src="/testimonial/image-2.png"
              alt="image-2"
              height={258}
              width={248}
              className="object-cover w-full max-md:object-top md:w-[248px] h-[258px] rounded-2xl md:place-self-center"
            />
          </div>
        </div>
      </Tabs>
    </section>
  )
}
