import Link from "next/link"
import React from "react"
import { SplitText } from "./split-text"

export const Navlink = ({ links }: { links: NavLink[] }) => {
  return (
    <>
      {links.map((link) => (
        <li key={link.name}>
          <Link href={link.href} className="text-primary">
            <SplitText text={link.name} />
          </Link>
        </li>
      ))}
    </>
  )
}
