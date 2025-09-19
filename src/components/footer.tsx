import Image from "next/image"
import Link from "next/link"

const footers = [
  {
    title: "Product",
    items: [
      { label: "Universal checkout", link: "#" },
      { label: "Payment workflows", link: "#" },
      { label: "Observability", link: "#" },
      { label: "UpliftAI", link: "#" },
      { label: "Apps & integrations", link: "#" },
    ],
  },
  {
    title: "Why Primer",
    items: [
      { label: "Expand to new markets", link: "#" },
      { label: "Boost payment success", link: "#" },
      { label: "Improve conversion rates", link: "#" },
      { label: "Reduce payments fraud", link: "#" },
      { label: "Recover revenue", link: "#" },
    ],
  },
  {
    title: "Developers",
    items: [
      { label: "Primer Docs", link: "#" },
      { label: "API Reference", link: "#" },
      { label: "Payment methods guide", link: "#" },
      { label: "Service status", link: "#" },
      { label: "Community", link: "#" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Blog", link: "#" },
      { label: "Success stories", link: "#" },
      { label: "News room", link: "#" },
      { label: "Terms", link: "#" },
      { label: "Privacy", link: "#" },
    ],
  },
  {
    title: "Company",
    items: [{ label: "Careers", link: "#" }],
  },
]

export const Footer = () => {
  return (
    <footer className="inline-grid grid-cols-1 lg:grid-cols-4 p-4 gap-y-14 lg:p-[76px] lg:pt-0 mt-32">
      <Link href="/" className="w-fit h-fit">
        <Image src="/primer.svg" alt="logo" width={127} height={33} />
      </Link>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 !col-span-3 gap-y-14">
        {footers.map((col) => (
          <div key={col.title} className="space-y-6">
            <p className="font-medium text-primary max-lg:text-sm">{col.title}</p>
            <ul className="space-y-4">
              {col.items.map((item, i) => (
                <li key={i} className="text-primary max-lg:text-sm ">
                  <Link href={item.link}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="text-zinc-600 max-lg:text-sm">
          I confirm that I have read Primer’s Privacy policy and agree with it.
        </p>
      </div>
    </footer>
  )
}
