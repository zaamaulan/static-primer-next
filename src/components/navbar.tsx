import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ChevronRight, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Navlink } from "./navlink"
import { Button } from "./ui/button"
import * as SheetPrimitive from "@radix-ui/react-dialog"

const navLinks = [
  {
    name: "Products",
    href: "#",
  },
  {
    name: "Why Primer",
    href: "#",
  },
  {
    name: "Developers",
    href: "#",
  },
  {
    name: "Company",
    href: "#",
  },
  {
    name: "Resources",
    href: "#",
  },
] satisfies NavLink[]

export const Navbar = () => {
  return (
    <header className="flex items-center justify-between relative lg:px-[76px] px-6 py-8 lg:py-14 z-50 ">
      <Link href="/">
        <Image src="/primer.svg" alt="logo" width={72} height={49} />
      </Link>
      <nav className="absolute left-1/2 -translate-x-1/2 max-lg:hidden">
        <ul className="flex items-center gap-5">
          <Navlink links={navLinks} />
        </ul>
      </nav>
      <div className="flex items-center gap-2 max-lg:hidden">
        <Button variant="ghost" className="text-primary text-base font-normal rounded-full">
          Log in <ChevronRight />
        </Button>
        <Button className="text-primary-foreground text-base font-normal rounded-full">
          Contact sales <ChevronRight />
        </Button>
      </div>

      <Sheet>
        <SheetTrigger className="md:hidden">
          <MenuIcon />
        </SheetTrigger>
        <SheetContent side="bottom" withoutCloseButton className="p-6 rounded-t-2xl">
          <SheetHeader className="hidden">
            <SheetTitle>Are you absolutely sure?</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <Link href="/">
                <Image src="/primer.svg" alt="logo" width={72} height={49} />
              </Link>
              <SheetPrimitive.Close>
                <X className="size-5" />
              </SheetPrimitive.Close>
            </div>
            <ul className="flex flex-col gap-5">
              <Navlink links={navLinks} />
            </ul>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M4 8.5L20 8.5" stroke="#000000" strokeWidth="1.5" strokeLinejoin="round"></path>
    <path d="M4 15.5L20 15.5" stroke="#000000" strokeWidth="1.5" strokeLinejoin="round"></path>
  </svg>
)
