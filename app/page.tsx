import {
  Baby,
  Heart,
  FileHeart,
  FileCheck,
  Archive,
  Users,
  Landmark,
  Building2,
  ShieldCheck,
  FileText,
  CheckCircle2,
} from "lucide-react";

const functions = [
  {
    icon: Baby,
    title: "Birth Registration",
    description:
      "Registration of births, whether timely or delayed, including legitimate, illegitimate, and other applicable birth registrations.",
  },
  {
    icon: Heart,
    title: "Marriage Registration",
    description:
      "Registration and documentation of marriages solemnized within the locality.",
  },
  {
    icon: FileHeart,
    title: "Death Registration",
    description:
      "Registration and documentation of deaths occurring within the locality.",
  },
  {
    icon: FileCheck,
    title: "Court Decrees and Legal Instruments",
    description:
      "Registration and annotation of legal changes affecting civil status, such as adoption, annulment, correction of entries, and changes of name, as applicable.",
  },
  {
    icon: FileText,
    title: "Issuance of Civil Registry Documents",
    description:
      "Issuance of certified copies and certifications of locally registered civil registry records, subject to applicable rules.",
  },
  {
    icon: Archive,
    title: "Records Management",
    description:
      "Proper preservation, organization, digitization, and safekeeping of civil registry documents.",
  },
];

const comparison = [
  {
    lcr: "Registers vital events at the local level.",
    psa: "Maintains the national civil registration database.",
  },
  {
    lcr: "Receives and processes registration applications.",
    psa: "Receives and processes submitted civil registry documents and data.",
  },
  {
    lcr: "Keeps original local civil registry records.",
    psa: "Maintains national copies and records.",
  },
  {
    lcr: "Submits registered documents and data to PSA.",
    psa: "Provides national-level civil registry services and authenticated copies.",
  },
  {
    lcr: "Issues local certified copies.",
    psa: "Issues PSA-issued authenticated civil registry documents.",
  },
];

const beneficiaries = [
  {
    icon: Baby,
    title: "Parents and Families",
    description: "Registering the birth of their children.",
  },
  {
    icon: Heart,
    title: "Married Couples",
    description: "Registering their marriage and related documents.",
  },
  {
    icon: Users,
    title: "Families of the Deceased",
    description: "Processing death registrations.",
  },
  {
    icon: FileText,
    title: "Individuals",
    description:
      "Requesting certified copies, corrections, or annotations of civil registry records.",
  },
];

const importance = [
  "School enrollment and educational records",
  "Passport applications",
  "Employment requirements",
  "Government benefits and services",
  "Inheritance and property transactions",
  "Marriage and other legal proceedings",
  "Other transactions requiring proof of identity or civil status",
];

const InfoSection = ({
  number,
  title,
  subtitle,
  children,
}: {
  number: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) => (
  <section className="space-y-6">
    <div className="flex items-start gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow-sm">
        {number}
      </div>
      <div className="space-y-1">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm leading-6 text-slate-500">{subtitle}</p>
        )}
      </div>
    </div>
    {children}
  </section>
);

export default function AboutLCR() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-16 px-5 py-12 md:px-8 md:py-16">

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-7 py-12 text-white md:px-12 md:py-16">
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border-[35px] border-white/5" />
        <div className="absolute -bottom-32 -right-10 h-80 w-80 rounded-full border-[35px] border-white/5" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-100">
            <Landmark size={15} />
            ABOUT THE OFFICE
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Local Civil Registry Office
          </h1>

          <p className="text-base leading-8 text-blue-100 md:text-lg">
            The Local Civil Registry (LCR) Office, also known as the Office
            of the City/Municipal Civil Registrar, is a government office
            responsible for the registration, safekeeping, management, and
            issuance of records concerning vital events in the lives of
            individuals within a city or municipality.
          </p>

          <div className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-3 text-sm text-blue-50">
            <ShieldCheck size={18} />
            <span>
              Governed by Republic Act No. 3753, or the Civil Registry Law
            </span>
          </div>
        </div>
      </section>

      {/* MAIN FUNCTIONS */}
      <InfoSection
        number="01"
        title="Main Functions of the LCR Office"
        subtitle="The office is primarily responsible for recording and maintaining civil status records."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {functions.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={24} />
                </div>

                <h3 className="mb-3 font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </InfoSection>

      {/* PSA COMPARISON */}
      <InfoSection
        number="02"
        title="Relationship with the Philippine Statistics Authority"
        subtitle="The LCR Office and PSA work closely together, but they have different responsibilities."
      >
        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <div className="grid grid-cols-2 bg-slate-100">
            <div className="border-r border-slate-200 p-4 md:p-5">
              <div className="flex items-center gap-2 font-bold text-blue-800">
                <Building2 size={19} />
                LCR Office
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Local Civil Registration
              </p>
            </div>

            <div className="p-4 md:p-5">
              <div className="flex items-center gap-2 font-bold text-blue-800">
                <Landmark size={19} />
                PSA
              </div>
              <p className="mt-1 text-xs text-slate-500">
                National Civil Registration
              </p>
            </div>
          </div>

          {comparison.map((item, index) => (
            <div
              key={index}
              className={`grid grid-cols-2 ${
                index !== comparison.length - 1
                  ? "border-b border-slate-200"
                  : ""
              }`}
            >
              <div className="border-r border-slate-200 p-4 text-sm leading-6 text-slate-700 md:p-5">
                {item.lcr}
              </div>
              <div className="p-4 text-sm leading-6 text-slate-700 md:p-5">
                {item.psa}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
          <div className="mb-2 flex items-center gap-2 font-bold text-blue-900">
            <CheckCircle2 size={20} />
            In simple terms
          </div>
          <p className="text-sm leading-7 text-blue-900/80">
            The LCR Office is where civil events are initially registered
            locally, while the PSA maintains the corresponding national-level
            civil registration records.
          </p>
        </div>
      </InfoSection>

      {/* BENEFICIARIES */}
      <InfoSection
        number="03"
        title="Who Does the LCR Office Serve?"
        subtitle="The office provides services to individuals, families, government agencies, and other authorized institutions."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {beneficiaries.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 p-5"
              >
                <Icon className="mb-4 text-blue-600" size={27} />
                <h3 className="mb-2 font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </InfoSection>

      {/* IMPORTANCE */}
      <InfoSection
        number="04"
        title="Importance of the LCR Office"
        subtitle="Civil registration plays an essential role in establishing a person's legal identity and civil status."
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
          <p className="mb-6 text-sm leading-7 text-slate-600">
            Civil registry documents are commonly required for various
            personal, educational, government, and legal transactions,
            including:
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {importance.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-blue-600"
                />
                <span className="text-sm leading-6 text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </InfoSection>

      {/* FORMAL DESCRIPTION */}
      <InfoSection
        number="05"
        title="Formal Description of the LCR Office"
        subtitle="Official office profile and institutional description."
      >
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-10">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-900 text-white">
              <Landmark size={25} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                Office of the City Civil Registrar
              </h3>
              <p className="text-xs text-slate-500">
                Institutional Overview
              </p>
            </div>
          </div>

          <div className="space-y-5 text-sm leading-8 text-slate-700 md:text-base">
            <p>
              The Office of the City Civil Registrar is a local government
              office mandated to implement civil registration laws and
              regulations within its territorial jurisdiction. It is
              responsible for the registration, documentation, preservation,
              and management of vital events, including births, marriages,
              deaths, and other registrable legal instruments affecting
              the civil status of individuals.
            </p>

            <p>
              The office ensures the accuracy, completeness, accessibility,
              and security of civil registry records while facilitating the
              submission of registered documents and data to the Philippine
              Statistics Authority (PSA) in accordance with established
              laws, policies, and procedures.
            </p>

            <p>
              Its primary objective is to ensure that every registrable
              vital event is properly documented and that individuals are
              provided with reliable civil registry services.
            </p>
          </div>
        </div>
      </InfoSection>

      {/* CLOSING STATEMENT */}
      <section className="rounded-2xl border border-blue-100 bg-blue-50 p-7 md:p-9">
        <div className="flex items-start gap-4">
          <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white sm:flex">
            <ShieldCheck size={25} />
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-blue-950">
              More Than Just Document Processing
            </h2>
            <p className="text-sm leading-7 text-blue-900/80">
              The LCR Office is not merely a document-processing office.
              It is a government institution responsible for maintaining
              the official local records of the legal identity and civil
              status of people within its jurisdiction.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
