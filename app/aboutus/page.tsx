
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  Info,
  ShieldCheck,
  FileText,
  Building2,
  AlertCircle,
} from "lucide-react"

export default function Page() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <Card className="w-full max-w-2xl shadow-sm">

        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Info className="size-7" />
          </div>

          <div className="space-y-2">
            <CardTitle className="text-2xl font-bold">
              About This Website
            </CardTitle>

            <CardDescription className="text-sm leading-relaxed">
              Your information guide to civil registration
              services and related transactions.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">

          <section className="space-y-2">
            <div className="flex items-center gap-2 font-semibold">
              <FileText className="size-5 text-primary" />
              <h2>Purpose of This Website</h2>
            </div>

            <p className="text-sm leading-7 text-muted-foreground text-justify">
              This website was developed to provide the public
              with accessible information and general guidance
              regarding civil registration services, requirements,
              procedures, and other related transactions handled
              by the Local Civil Registry Office.
            </p>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2 font-semibold">
              <ShieldCheck className="size-5 text-primary" />
              <h2>Disclaimer</h2>
            </div>

            <p className="text-sm leading-7 text-muted-foreground text-justify">
              The information presented on this website is
              intended for general informational purposes only.
              It does not constitute an official confirmation
              of requirements, fees, procedures, eligibility,
              or transactions. Information may change in
              accordance with applicable laws, regulations,
              and government policies.
            </p>
          </section>

          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4">
            <div className="flex gap-3">
              <AlertCircle className="mt-0.5 size-5 shrink-0 text-amber-600" />

              <div className="space-y-1">
                <p className="text-sm font-semibold">
                  Important Reminder
                </p>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  For the latest, accurate, and official
                  information, please coordinate directly with
                  the City Civil Registry Office of Bislig City
                  for proper assistance and verification.
                </p>
              </div>
            </div>
          </div>

        </CardContent>

        <CardFooter className="flex flex-col gap-2 border-t pt-5 text-center">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Building2 className="size-4 text-muted-foreground" />
            City Civil Registry Office
          </div>


          <p className="text-xs text-muted-foreground">
            This website is an informational resource and is
            not a substitute for official government services.
          </p>
        </CardFooter>

      </Card>
    </main>
  )
}
