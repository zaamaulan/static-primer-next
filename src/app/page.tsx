import { Automation } from "@/components/automation"
import { Connection } from "@/components/connection"
import { Feature } from "@/components/feature"
import { Hero } from "@/components/hero"
import { Payment } from "@/components/payment"
import { Testimonial } from "@/components/testimonial"
import { TrustedBy } from "@/components/trusted-by"

const Page = () => {
  return (
    <>
      <Hero />
      <div className="grid place-items-center gap-24 lg:gap-36">
        <TrustedBy />
        <Automation />
        <Testimonial />
        <Payment />
        <Feature />
        <Connection />
      </div>
    </>
  )
}

export default Page
