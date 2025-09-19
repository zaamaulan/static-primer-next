import React from "react"
import { PointerIcon } from "./icon/pointer"
import { cn } from "@/lib/utils"

export const PointerBadge = ({
  color,
  label,
  orientation = "default",
  className,
}: {
  color: string
  label: string
  orientation?: "default" | "right"
  className?: string
}) => {
  return (
    <div
      className={cn("relative flex flex-col w-fit", orientation === "right" ? "items-start" : "items-end", className)}
    >
      <PointerIcon
        fill={color}
        width={17}
        height={15}
        className={cn(orientation === "default" ? "" : "rotate-y-180")}
      />
      <div
        className={cn(
          "px-2 py-1 w-fit rounded-full text-xs text-primary font-medium relative ",
          orientation === "right" ? "translate-x-3 -translate-y-1" : " -translate-x-3 -translate-y-1 "
        )}
        style={{ backgroundColor: color }}
      >
        {label}
        <div className="absolute inset-0 bg-transparent border-[.8px] border-white/80 rounded-full"></div>
      </div>
    </div>
  )
}
