
"use client"

import { useState } from "react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

import {
  Search,
  Wallet,
  Heart,
  FileText,
  Scale,
  Stamp,
  Info,
} from "lucide-react"

type FeesType = {
  Title: string
  Fee: string
  Category: string
}

export default function Page() {
  const fees: FeesType[] = [
    { Title: "Application for Marriage License - Both Bislig Residents", Fee: "750.00", Category: "Marriage Services" },
    { Title: "Application for Marriage License - One Bislig Resident", Fee: "850.00", Category: "Marriage Services" },
    { Title: "Application for Marriage License - Foreigner", Fee: "2,500.00", Category: "Marriage Services" },
    { Title: "Marriage Solemnization Fee", Fee: "750.00", Category: "Marriage Services" },
    { Title: "Special Marriage Solemnization Fee (Non-Working Days)", Fee: "4,500.00", Category: "Marriage Services" },
    { Title: "Additional Witness for Marriage Solemnized by City Mayor", Fee: "150.00", Category: "Marriage Services" },

    { Title: "Conversion to Islam", Fee: "400.00", Category: "Legal Instruments" },
    { Title: "Legitimation", Fee: "400.00 - 500.00", Category: "Legal Instruments" },
    { Title: "Court Decree/Orders - Special Proceedings", Fee: "500.00 - 650.00", Category: "Legal Instruments" },
    { Title: "Court Decree/Orders - Civil Cases", Fee: "1,000.00", Category: "Legal Instruments" },
    { Title: "Naturalization", Fee: "1,500.00", Category: "Legal Instruments" },
    { Title: "Election of Filipino Citizenship", Fee: "2,000.00", Category: "Legal Instruments" },
    { Title: "Legal Instruments", Fee: "250.00 - 300.00", Category: "Legal Instruments" },

    { Title: "Certified True Copy", Fee: "200.00", Category: "Certifications and Copies" },
    { Title: "Certified True Copy and Machine Copies", Fee: "260.00", Category: "Certifications and Copies" },
    { Title: "Certified Machine Copies", Fee: "30.00", Category: "Certifications and Copies" },

    { Title: "Prompt Registration", Fee: "200.00", Category: "Service Fees" },
    { Title: "Late Registration", Fee: "350.00", Category: "Service Fees" },
    { Title: "Out-of-Town Registration", Fee: "450.00", Category: "Service Fees" },
    { Title: "Parental Consent / Advice", Fee: "350.00", Category: "Service Fees" },
    { Title: "Filing of Supplemental Report", Fee: "350.00", Category: "Service Fees" },
    { Title: "Correction Filing Fee", Fee: "1,000.00 - 3,000.00", Category: "Service Fees" },
    { Title: "Loading of Annotated Document", Fee: "450.00", Category: "Service Fees" },
  ]

  const [search, setSearch] = useState("")

  const categories = [
    {
      name: "Marriage Services",
      icon: Heart,
      description: "Marriage license applications and solemnization.",
    },
    {
      name: "Legal Instruments",
      icon: Scale,
      description: "Legitimation, court orders, and other legal instruments.",
    },
    {
      name: "Certifications and Copies",
      icon: FileText,
      description: "Certified copies and machine copies of civil registry records.",
    },
    {
      name: "Service Fees",
      icon: Stamp,
      description: "Registration, filing, and other processing services.",
    },
  ]

  const filteredFees = fees.filter((f) =>
    `${f.Title} ${f.Category}`.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-4 py-8 md:py-12">

      {/* Heading */}
      <div className="space-y-3 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Wallet className="size-7" />
        </div>

        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          Civil Registration Fees
        </h1>

        <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
          View the applicable fees for various civil registration
          services offered by the City Civil Registry Office of
          Bislig City.
        </p>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="space-y-3 pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search services or fees..."
              className="pl-9"
            />
          </div>

          <p className="text-xs text-muted-foreground">
            {filteredFees.length} of {fees.length} services displayed
          </p>
        </CardContent>
      </Card>

      {/* Categories */}
      {categories.map((category) => {
        const Icon = category.icon

        const categoryFees = filteredFees.filter(
          (f) => f.Category === category.name
        )

        if (categoryFees.length === 0) return null

        return (
          <Card key={category.name}>
            <CardHeader className="border-b">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>

                <div className="space-y-1">
                  <CardTitle className="text-base md:text-lg">
                    {category.name}
                  </CardTitle>

                  <CardDescription>
                    {category.description}
                  </CardDescription>
                </div>

                <Badge variant="secondary" className="ml-auto">
                  {categoryFees.length}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              <div className="divide-y">
                {categoryFees.map((f) => (
                  <div
                    key={f.Title}
                    className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-muted/40"
                  >
                    <p className="text-sm font-medium leading-relaxed">
                      {f.Title}
                    </p>

                    <div className="shrink-0 text-right">
                      <p className="font-semibold tabular-nums text-primary">
                        ₱{f.Fee}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )
      })}

      {/* Empty State */}
      {filteredFees.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-12 text-center">
            <Search className="size-8 text-muted-foreground/50" />

            <p className="font-medium">No matching fees found</p>

            <p className="text-sm text-muted-foreground">
              Try searching using another service name.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Disclaimer */}
      <div className="flex gap-3 rounded-lg border bg-muted/40 p-4">
        <Info className="mt-0.5 size-5 shrink-0 text-muted-foreground" />

        <div className="space-y-1">
          <p className="text-sm font-semibold">
            Important Fee Advisory
          </p>

          <p className="text-xs leading-relaxed text-muted-foreground">
            The fees displayed are for general information and
            reference only. Actual charges may vary depending on
            the nature of the transaction, applicable regulations,
            and individual circumstances. Please coordinate with
            the City Civil Registry Office of Bislig City to verify
            the current fees before making any payment.
          </p>
        </div>
      </div>

    </main>
  )
}
