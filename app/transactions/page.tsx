
import TransactionsListCard from "./TransactionsListCard"

import Verify from "../../components/icons/Verify.png"
import AUSF from "../../components/icons/AUSF.png"
import Correction from "../../components/icons/Correction.png"
import Court from "../../components/icons/Court.png"
import CTC from "../../components/icons/CTC.png"
import WWW from "../../components/icons/world-wide-web.png"

import { FileText, ArrowUpRight, ShieldCheck } from "lucide-react"

const data = [
  {
    title: "Verification of Records",
    description:
      "Verification of birth, death, and marriage records through online and walk-in transactions.",
    link: "https://elgu-city-of-bislig-surigao-del-sur.e.gov.ph/",
    icon: Verify,
    category: "RECORD VERIFICATION",
    availability: "Online & Walk-in",
    number: "01",
    color: "blue",
  },
  {
    title: "Certified True Copy",
    description:
      "Request certified true copies and certified machine copies of locally registered civil registry documents.",
    link: "https://elgu-city-of-bislig-surigao-del-sur.e.gov.ph/",
    icon: CTC,
    category: "DOCUMENT REQUEST",
    availability: "Online & Walk-in",
    number: "02",
    color: "emerald",
  },
  {
    title: "Acknowledgment & Legitimation",
    description:
      "Processing of acknowledgment of paternity and legitimation of children in accordance with applicable laws.",
    icon: AUSF,
    category: "LEGAL INSTRUMENTS",
    availability: "Walk-in Only",
    number: "03",
    color: "violet",
  },
  {
    title: "Correction of Entries",
    description:
      "Application for correction of clerical or typographical errors and other registrable corrections.",
    icon: Correction,
    category: "RECORD CORRECTION",
    availability: "Walk-in Only",
    number: "04",
    color: "amber",
  },
  {
    title: "Court Orders & Decrees",
    description:
      "Registration and annotation of court orders, decisions, and decrees affecting civil registry records.",
    icon: Court,
    category: "COURT PROCESSES",
    availability: "Walk-in Only",
    number: "05",
    color: "rose",
  },
  {
    title: "PSA Certificate Online",
    description:
      "Conveniently order PSA-issued birth, marriage, death certificates, CENOMAR, and CENODEATH online.",
    link: "https://psahelpline.ph/",
    icon: WWW,
    category: "ONLINE PSA SERVICES",
    availability: "Online Service",
    number: "06",
    color: "cyan",
  },
]

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 px-6 py-16 md:py-24">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-blue-100 backdrop-blur">
            <ShieldCheck className="h-4 w-4 text-cyan-300" />
            CITY CIVIL REGISTRAR
          </div>

          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
              Public Service Portal
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
              Civil Registry
              <span className="block text-cyan-300">
                Transactions
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100/80 md:text-lg">
              Access civil registration services, request official
              documents, and explore the available transactions
              offered by the City Civil Registrar.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-blue-100/80">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-cyan-300" />
              Official Civil Registry Services
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-cyan-300" />
              Public Service Information
            </div>
          </div>
        </div>
      </section>

      {/* Transactions Section */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-blue-700">
              Available Services
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Explore Our Transactions
            </h2>

            <p className="mt-3 max-w-2xl text-slate-500">
              Select a service below to learn more about the
              transaction process and available options.
            </p>
          </div>

          <div className="text-sm font-medium text-slate-500">
            {data.length} Available Services
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((item) => (
            <TransactionsListCard key={item.number} {...item} />
          ))}
        </div>
      </section>

      {/* Footer information */}
      <section className="border-t border-slate-200 bg-white px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-semibold text-slate-900">
              Need assistance?
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Visit or contact the City Civil Registrar
              for further transaction inquiries.
            </p>
          </div>

          <div className="text-sm font-medium text-blue-700">
            <a href="https://www.facebook.com/LCRBisligCity" target="_blank" rel="noopener noreferrer">
              City Civil Registrar Office
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
