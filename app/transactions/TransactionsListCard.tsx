
import {
  Card,
  CardContent,
} from "@/components/ui/card"

import Image from "next/image"
import type { StaticImageData } from "next/image"

import { ArrowUpRight, ExternalLink } from "lucide-react"

interface TransactionsListCardProps {
  title: string
  description: string
  link?: string
  icon: StaticImageData
  category: string
  availability: string
  number: string
  color: string
}

const colorStyles: Record<string, string> = {
  blue: "bg-blue-50 text-blue-700 ring-blue-100",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  violet: "bg-violet-50 text-violet-700 ring-violet-100",
  amber: "bg-amber-50 text-amber-700 ring-amber-100",
  rose: "bg-rose-50 text-rose-700 ring-rose-100",
  cyan: "bg-cyan-50 text-cyan-700 ring-cyan-100",
}

export default function TransactionsListCard({
  title,
  description,
  link,
  icon,
  category,
  availability,
  number,
  color,
}: TransactionsListCardProps) {
  const styles = colorStyles[color] ?? colorStyles.blue

  const content = (
    <Card className="group relative h-full overflow-hidden border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/10">
      {/* Decorative background */}
      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-slate-100/80 transition-all duration-500 group-hover:scale-150 group-hover:bg-blue-50" />

      <CardContent className="relative flex h-full flex-col p-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <span className="text-xs font-bold tracking-[0.15em] text-slate-400">
            SERVICE {number}
          </span>

          <span className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-wide ring-1 ${styles}`}>
            {category}
          </span>
        </div>

        {/* Icon */}
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-50 ring-1 ring-slate-100 transition-all duration-300 group-hover:scale-105 group-hover:bg-blue-50">
          <Image
            src={icon}
            alt={title}
            width={64}
            height={64}
            className="h-14 w-14 object-contain"
          />
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-xl font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">
            {title}
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            {description}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
          <span className="text-xs font-semibold text-slate-500">
            {availability}
          </span>

          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-all duration-300 group-hover:bg-blue-700 group-hover:text-white">
            {link ? (
              <ExternalLink className="h-4 w-4" />
            ) : (
              <ArrowUpRight className="h-4 w-4" />
            )}
          </span>
        </div>
      </CardContent>
    </Card>
  )

  if (link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4"
      >
        {content}
      </a>
    )
  }

  return (
    <div className="h-full">
      {content}
    </div>
  )
}
