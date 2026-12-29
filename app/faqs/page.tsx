
"use client"

import { useState } from "react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

import {
  Search,
  HelpCircle,
  Clock,
  FileText,
  Wallet,
  ShieldCheck,
  Info,
} from "lucide-react"

type FaqType = {
  Title: string
  Answer: string
  Category: string
  Icon: React.ElementType
}

export default function Page() {
  const faqs: FaqType[] = [
    {
      Title: "What is the difference between Normal Late Registration and BRAP?",
      Category: "Birth Registration",
      Icon: FileText,
      Answer: `NORMAL LATE BIRTH REGISTRATION

This follows the regular procedure for individuals whose births were not registered within the prescribed period.

Generally, applicants must submit the required supporting documents, which may include valid identification cards of both parents, depending on the applicable requirements.

A mandatory 10-day posting period at the Local Civil Registry Office is required before registration can proceed.

Once all documentary requirements and verification procedures are completed, processing is generally shorter compared to BRAP.

BIRTH REGISTRATION ASSISTANCE PROGRAM (BRAP)

BRAP provides an alternative registration process for qualified individuals who may have difficulty complying with certain documentary requirements under the regular late registration procedure.

Under applicable BRAP guidelines, some documentary requirements may be different from those required for regular late registration, including requirements involving the parents' identification documents.

However, BRAP involves additional verification and coordination between concerned Local Civil Registry Offices and PSA offices. Processing may take at least one (1) year, provided that there are no deficiencies, inconsistencies, or other issues requiring further verification.

IN SUMMARY

Normal Late Registration generally has a shorter processing period but may require more supporting documents. BRAP offers an alternative process for qualified applicants but generally involves a considerably longer processing period.`,
    },
    {
      Title: "Why is an upfront payment of ₱150.00 required?",
      Category: "Fees and Payments",
      Icon: Wallet,
      Answer: `The ₱150.00 upfront payment collected by our office is intended to cover the mailing and delivery expenses associated with transmitting the registered documents to the Philippine Statistics Authority (PSA).

These documents must be physically transmitted through the appropriate channels for the succeeding processing and registration procedures.

Please note that this amount refers to the applicable mailing or delivery charge collected by the office. It should not automatically be considered a PSA certification fee or a guarantee of registration.

For confirmation of the current amount and applicable payment requirements, please coordinate with the City Civil Registry Office.`,
    },
    {
      Title: "Why does BRAP take so long to process?",
      Category: "Processing Time",
      Icon: Clock,
      Answer: `BRAP takes considerably longer because applications undergo several stages of verification, document transmission, and registration involving different government offices.

The process generally involves the following stages:

1. The originating Local Civil Registry Office prepares and transmits the application documents to the concerned PSA Regional Office.

2. The Regional Office forwards the documents to the PSA Central Office in Manila for verification.

3. After verification, the required certification or verification result is issued through the prescribed communication channels.

4. The remaining physical documents are transmitted to the concerned Regional Office and subsequently forwarded to the Local Civil Registry Office where the birth occurred.

5. The receiving Local Civil Registry Office conducts the required posting and registration procedures.

6. After registration, the documents are transmitted back through the appropriate offices for the completion of the process.

Because of these multiple transfers, verification procedures, and registration requirements, BRAP may take at least one (1) year to complete.

This estimated processing period assumes that the submitted documents are complete and do not require additional verification or correction.

Applicants are advised to keep their contact information updated and coordinate with the originating Local Civil Registry Office for status updates.`,
    },
    {
      Title: "Why have birth registration requirements become stricter?",
      Category: "Policies and Requirements",
      Icon: ShieldCheck,
      Answer: `Birth registration procedures have become more stringent due to the continuing efforts of the Philippine Statistics Authority (PSA) to strengthen the integrity and reliability of civil registry records.

Public concerns involving fraudulent birth registrations and identity verification, including issues brought to attention by the Alice Guo controversy, highlighted the importance of stronger safeguards in the civil registration system.

As a result, verification procedures and documentary requirements have received greater attention to help prevent fraudulent registrations, protect personal identities, and ensure that civil registry records are accurate and reliable.

Consequently, applicants may encounter additional document verification, stricter validation procedures, and longer processing periods, particularly for delayed or late birth registration.

These measures are intended to protect the integrity of official civil registry records and ensure that registrations comply with applicable laws and regulations.`,
    },
    {
      Title: "Can I register a birth if I didn't born in this city/municipality?",
      Category: "Policies and Requirements",
      Icon: ShieldCheck,
      Answer: `Yes. You may apply for Out-of-Town Birth Registration at our office even if you were born in another city or municipality.

Please note that the process may take longer because our office will prepare and process the necessary documents, which will then be forwarded by mail to the Local Civil Registry Office of the city or municipality where you were born for registration.

The processing time depends on the receiving Local Civil Registry Office and the mailing process.`,
    },
    {
      Title: "What is the prescribed period for registering vital events before they are considered late registrations?",
      Category: "Policies and Requirements",
      Icon: Clock,
      Answer: `The registration deadlines for vital events are as follows:
- Birth Registration: Within 30 days from the date of birth.
- Death Registration: Within 30 days from the date of death.
- Marriage Registration: Within 15 days from the date of marriage.
Please ensure that all vital events are registered within the prescribed period to avoid late registration and additional requirements.`,
    },
  ]

  const [search, setSearch] = useState("")

  const filteredFaqs = faqs.filter((faq) =>
    `${faq.Title} ${faq.Answer} ${faq.Category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 space-y-6 px-4 py-8 md:py-12">

      {/* Page Heading */}
      <div className="space-y-3 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <HelpCircle className="size-7" />
        </div>

        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          Frequently Asked Questions
        </h1>

        <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
          Find answers to common questions about birth registration,
          documentary requirements, processing periods, and related
          civil registration services.
        </p>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="space-y-3 pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              placeholder="Search frequently asked questions..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <p className="text-xs text-muted-foreground">
            Showing {filteredFaqs.length} of {faqs.length} questions
          </p>
        </CardContent>
      </Card>

      {/* FAQ List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            Common Questions
          </CardTitle>
          <CardDescription>
            Select a question to view its corresponding answer.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {filteredFaqs.length > 0 ? (
            <Accordion className="w-full">
              {filteredFaqs.map((faq, index) => {
                const Icon = faq.Icon

                return (
                  <AccordionItem
                    key={faq.Title}
                    value={`faq-${index}`}
                  >
                    <AccordionTrigger className="gap-3 py-5 text-left hover:no-underline">
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                          <Icon className="size-4" />
                        </div>

                        <div className="min-w-0 space-y-1.5">
                          <span className="block text-sm font-semibold leading-relaxed">
                            {faq.Title}
                          </span>

                          <Badge
                            variant="secondary"
                            className="text-[10px] font-normal"
                          >
                            {faq.Category}
                          </Badge>
                        </div>
                      </div>
                    </AccordionTrigger>

                    <AccordionContent>
                      <div className="border-l-2 border-primary/20 py-2 pl-4 text-sm leading-7 text-muted-foreground whitespace-pre-line">
                        {faq.Answer}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                )
              })}
            </Accordion>
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
              <Search className="size-8 text-muted-foreground/50" />

              <div className="space-y-1">
                <p className="font-medium">
                  No questions found
                </p>
                <p className="text-sm text-muted-foreground">
                  Try searching using different keywords.
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <div className="flex gap-3 rounded-lg border bg-muted/40 p-4">
        <Info className="mt-0.5 size-5 shrink-0 text-muted-foreground" />

        <div className="space-y-1">
          <p className="text-sm font-semibold">
            Please be advised
          </p>

          <p className="text-xs leading-relaxed text-muted-foreground">
            The answers provided are for general information and
            guidance only. Documentary requirements, fees, and
            processing periods may change depending on applicable
            PSA guidelines and individual circumstances. For
            official confirmation and assistance, please visit
            or contact the City Civil Registry Office.
          </p>
        </div>
      </div>

    </main>
  )
}
