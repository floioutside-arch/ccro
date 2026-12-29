
"use client"

import { useState } from "react"
import {
  Baby,
  Heart,
  FileCheck,
  ClipboardList,
  FileText,
  Search,
  ChevronDown,
  ArrowUpRight,
  CheckCircle2,
  Info,
  Sparkles,
  ShieldCheck,
  Church,
} from "lucide-react"

import {
  Card,
  CardContent,
} from "@/components/ui/card"

import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type RequirementsType = {
  Title: string
  Description: string
  Category: string
  Requirements: string[]
  Icon: React.ElementType
  Color: string
}

const requirements: RequirementsType[] = [
   {
    Title: "Normal Birth Registration - Timely",
    Description: "Documentary requirements for the timely registration of birth.",
    Category: "Birth Registration",
    Icon: Baby,
    Color: "blue",
    Requirements: [
      "3-4 Original Copies of Unregistered Birth Certificates",
      "Affidavit of Acknowledgment (Not Married Parents, Signed by the father, At the Back of the Birth Certificate)",
      "Affidavit to Use the Surname of the Father (Not Married Parents, Signed by the mother)",
      "Certificate of Registration (Not Married Parents)",
      "Parents Identification Cards",
    ],
  },
  {
    Title: "Normal Birth Registration - Late",
    Description: "Documentary requirements for the late registration of birth.",
    Category: "Birth Registration",
    Icon: Baby,
    Color: "blue",
    Requirements: [
      "4 Original Copies of Unregistered Birth Certificates",
      "PSA Negative",
      "Barangay Certification - Proof of Residency",
      "National ID",
      "Recent 2X2 unedited front-facing photo (white background, with name tag)",
      "Any 2 Documentary evidence showing full details",
      "Affidavit of two disinterested persons",
      "SPA, if another person, and IDs of the owner and requester.",
      "Non-Marital Child - Sworn statement",
      "Non-Marital Child - AUSF",
      "Non-Marital Child - Affidavit of Admission of Paternity",
      "Non-Marital Child - Affidavit of Acknowledgement of Paternity if born prior to August 03, 1988",
      "Out of Town Registration - Affidavit of Out of Town Registration with corroboration",
    ],
  },
  {
    Title: "BRAP Late Birth Registration",
    Description: "Requirements for birth registration under the BRAP program.",
    Category: "Birth Registration",
    Icon: ClipboardList,
    Color: "violet",
    Requirements: [
      "4 Original Copies of Unregistered Birth Certificates",
      "PSA Omnibus",
      "Barangay Certification - Proof of Residency",
      "National ID",
      "Recent 2X2 unedited front-facing photo (white background, with name tag)",
      "Any Documentary evidence showing full details",
      "Affidavit of two disinterested persons",
      "SPA, if another person, and IDs of the owner and requester.",
      "Non-Marital Child - Sworn statement",
      "Non-Marital Child - AUSF",
      "Non-Marital Child - Affidavit of Admission of Paternity",
      "Non-Marital Child - Affidavit of Acknowledgement of Paternity if born prior to August 03, 1988",
      "Out of Town Registration - Affidavit of Out of Town Registration with corroboration",
    ],
  },
  {
    Title: "Marriage Application",
    Description: "Documents required when applying for a marriage license.",
    Category: "Marriage Registration",
    Icon: Heart,
    Color: "rose",
    Requirements: [
      "1 copy of Original and Photocopy of Requirements",
      "CENOMAR (Groom/Bride)",
      "Birth Certificates",
      "Pre Marriage Orientation Seminar (25 years old up)",
      "Pre Marriage Counseling Seminar (24 years old below) - POPCOM Office",
      "Parental Advice (21-24 yrs old)",
      "Parental Consent (18-21 yrs old)",
      "Affidavit of Singleness (25 yrs above)",
      "Annulment/Divorce Papers (if applicable)",
      "Foreigner - Legal Capacity duly issued and certified by their embassy here in the Phils.",
      "Foreigner - Divorce documents (if applicable)",
      "Foreigner - Death Certificate (if widow/widower)",
      "Foreigner - Passport (Photocopy)",
    ],
  },
  {
    Title: "Late Marriage Registration",
    Description: "Requirements for delayed registration of marriage.",
    Category: "Marriage Registration",
    Icon: Heart,
    Color: "orange",
    Requirements: [
      "Marriage Certificate",
      "Church Certification",
      "IDs",
    ],
  },
  {
    Title: "Death Registration",
    Description: "Requirements for timely registration of death.",
    Category: "Death Registration",
    Icon: Church,
    Color: "blue",
    Requirements: [
      "3-4 Original Copies of Unregistered Death Certificates (Signed by the Doctor and Embalmer, if applicable)",
      "Information of Cremation or Burial",
    ],
  },
  {
    Title: "Clear Copy",
    Description: "Requirements for requesting a clear copy of a civil registry document.",
    Category: "Document Services",
    Icon: FileCheck,
    Color: "emerald",
    Requirements: [
      "Original Copy of the Affected Certificate",
      "Mailing to PSA",
    ],
  },
]

const styles: Record<string, { icon: string; soft: string; line: string }> = {
  blue: {
    icon: "bg-blue-500 text-white",
    soft: "bg-blue-50 dark:bg-blue-950/30",
    line: "border-blue-200 dark:border-blue-900",
  },
  violet: {
    icon: "bg-violet-500 text-white",
    soft: "bg-violet-50 dark:bg-violet-950/30",
    line: "border-violet-200 dark:border-violet-900",
  },
  rose: {
    icon: "bg-rose-500 text-white",
    soft: "bg-rose-50 dark:bg-rose-950/30",
    line: "border-rose-200 dark:border-rose-900",
  },
  orange: {
    icon: "bg-orange-500 text-white",
    soft: "bg-orange-50 dark:bg-orange-950/30",
    line: "border-orange-200 dark:border-orange-900",
  },
  emerald: {
    icon: "bg-emerald-500 text-white",
    soft: "bg-emerald-50 dark:bg-emerald-950/30",
    line: "border-emerald-200 dark:border-emerald-900",
  },
}

export default function Page() {
  const [search, setSearch] = useState("")
  const [expanded, setExpanded] = useState<string[]>([])

  const filtered = requirements.filter((item) => {
    const query = search.toLowerCase().trim()

    return (
      item.Title.toLowerCase().includes(query) ||
      item.Category.toLowerCase().includes(query) ||
      item.Requirements.some((r) => r.toLowerCase().includes(query))
    )
  })

  const toggleExpanded = (title: string) => {
    setExpanded((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    )
  }

  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 md:py-12">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-blue-700 px-6 py-10 text-white shadow-xl md:px-10 md:py-14">

        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

        <div className="relative z-10 max-w-2xl space-y-5">
          <Badge className="border border-white/20 bg-white/15 text-white hover:bg-white/20">
            <Sparkles className="mr-1 h-3 w-3" />
            Civil Registry Services
          </Badge>

          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
              Documentary Requirements
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
              Everything you need to prepare before visiting the City Civil
              Registry Office. Find the requirements for your
              desired civil registration service.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm">
              <ShieldCheck className="h-4 w-4" />
              Official Information
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm">
              <FileText className="h-4 w-4" />
              5 Available Services
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH SECTION */}
      <section className="space-y-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight">
            Find a Service
          </h2>
          <p className="text-sm text-muted-foreground">
            Search for a service or a specific document requirement.
          </p>
        </div>

        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Example: Birth Certificate, CENOMAR, PSA..."
            className="h-12 rounded-xl pl-12 shadow-sm"
          />
        </div>
      </section>

      {/* SERVICE CARDS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight">
              Available Services
            </h2>
            <p className="text-sm text-muted-foreground">
              Select a service to view its complete requirements.
            </p>
          </div>

          <Badge variant="secondary">
            {filtered.length} Services
          </Badge>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((item, index) => {
            const Icon = item.Icon
            const color = styles[item.Color]
            const isExpanded = expanded.includes(item.Title)

            return (
              <Card
                key={item.Title}
                className={`group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${color.line}`}
              >
                <CardContent className="p-0">

                  {/* CARD HEADER */}
                  <button
                    type="button"
                    onClick={() => toggleExpanded(item.Title)}
                    className="w-full text-left"
                  >
                    <div className="flex items-start gap-4 p-5 md:p-6">
                      <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-sm ${color.icon}`}>
                        <Icon className="h-7 w-7" />
                      </div>

                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {item.Category}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            Service {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold leading-tight">
                          {item.Title}
                        </h3>

                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {item.Description}
                        </p>
                      </div>

                      <div className="shrink-0 rounded-full bg-muted p-2 transition-transform duration-300">
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                        />
                      </div>
                    </div>
                  </button>

                  {/* CARD FOOTER */}
                  <div className={`flex items-center justify-between border-t px-5 py-3 ${color.soft}`}>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ClipboardList className="h-4 w-4" />
                      <span>{item.Requirements.length} Requirements</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExpanded(item.Title)}
                      className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                    >
                      {isExpanded ? "Hide Details" : "View Requirements"}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  {/* EXPANDABLE REQUIREMENTS */}
                  {isExpanded && (
                    <div className="space-y-4 border-t p-5 md:p-6">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">
                          Required Documents
                        </h4>
                        <Badge variant="secondary">
                          {item.Requirements.length} Items
                        </Badge>
                      </div>

                      <div className="space-y-3">
                        {item.Requirements.map((requirement, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-3 rounded-xl bg-muted/40 p-3 transition-colors hover:bg-muted/70"
                          >
                            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                              {String(i + 1).padStart(2, "0")}
                            </div>

                            <p className="pt-1 text-sm leading-relaxed">
                              {requirement}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed py-16 text-center">
            <Search className="mx-auto mb-3 h-10 w-10 text-muted-foreground/40" />
            <h3 className="font-semibold">No services found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Try another keyword.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => setSearch("")}
            >
              Clear Search
            </Button>
          </div>
        )}
      </section>

      {/* REMINDER */}
      <section className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-amber-500/10 p-2 text-amber-600">
            <Info className="h-5 w-5" />
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold">Important Reminder</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Applicants are advised to prepare all applicable documentary
              requirements before visiting the office. Additional documents
              may be required depending on the circumstances of the
              application. Please coordinate with the City Civil Registry
              Office to confirm the latest requirements.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t pt-5 text-center">
        <p className="text-sm font-medium">
          City Civil Registry Office
        </p>
        <p className="text-xs text-muted-foreground">
          Your public servant
        </p>
      </footer>
    </main>
  )
}
