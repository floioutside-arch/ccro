import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type faqsTypes = {
  Title: string,
  Answer: string
}

export default function page() {
    const faqs : faqsTypes[] = [
    {
      Title: "Normal vs BRAP Late Birth Registration",
      Answer:"Normal Late Birth Registration follows the regular registration procedure for individuals whose births were not registered within the prescribed period. It generally requires supporting documents from both parents, including their valid identification cards (IDs), subject to the applicable documentary requirements. The application is also subject to a mandatory 10-day posting period at the Local Civil Registry Office before registration can proceed. Once all requirements are complete and in order, the application can generally be processed within a shorter period. BRAP (Birth Registration Assistance Program) provides an alternative registration process for qualified individuals who may have difficulty complying with certain documentary requirements under the regular procedure. Unlike normal late registration, BRAP does not require supporting documents from both parents, such as the valid IDs of both parents, under its applicable requirements. However, the processing period is considerably longer and may take a minimum of one (1) year before the birth is officially registered, provided that there are no problems, deficiencies, or inconsistencies in the submitted supporting documents that would require further verification or correction. In summary, Normal Late Birth Registration generally requires more supporting documents from both parents but has a shorter processing period and a 10-day posting requirement, whereas BRAP offers more flexibility in documentary requirements but involves a much longer processing period of at least one year."
    },
    {
      Title: "Why do you need to pay 150 upfront?",
      Answer: "An upfront payment of ₱150.00 is required to cover the mailing and delivery of the registered documents to the Philippine Statistics Authority (PSA). This amount is intended to cover the shipping or courier expenses necessary to transmit the documents to the PSA for processing and issuance of the corresponding PSA copy."
    },
    {
      Title: "Why BRAP (Birth Registration Assistance Program) takes too long?",
      Answer:"BRAP takes considerably longer because the application documents must pass through several offices and undergo multiple stages of verification, transmission, and registration. The process begins when the originating Local Civil Registry Office sends the documents to the Regional Office, which then forwards them to the PSA Central Office in Manila for verification. Once the verification is completed, Manila sends the Omnibus Certification through email as an attachment instead of issuing the usual PSA Negative Certification. The remaining physical documents are then mailed to proceed with the next stages of processing. Afterward, the documents are sent back to the Regional Office, which forwards them to the Local Civil Registry Office of the place of birth for the required posting and actual registration. Once the registration is completed, the documents must again be mailed back to the Regional Office. They then undergo another round of transmission between the concerned Regional Offices before finally being returned to the originating Local Civil Registry Office. Because of these multiple transfers, mailing procedures, verification processes, and the required posting and registration at the place of birth, BRAP naturally takes a longer time to complete. This is why the process may take at least one (1) year, provided that there are no issues or deficiencies in the supporting documents."
    },
    {
      Title: "Why has Birth Registration become more Difficult compared to previous years?",
      Answer:"Birth registration has become more stringent compared to previous years, largely due to the controversy involving Alice Guo, which exposed vulnerabilities in the civil registration system. As a result, the PSA strengthened its verification procedures and documentary requirements to prevent fraudulent registrations and protect the integrity of Philippine civil registry records. Consequently, late birth registration now involves stricter validation, additional verification, and longer processing times."
    },
  ]
  return (
    <div className="flex flex-col flex-1 mx-auto mt-5  gap-4">
      {faqs.map((r, i) => (
        <div key={i} className="w-80 md:w-180 h-100">
          <Card className="flex flex-col h-full">
            <CardHeader className="flex flex-col h-full min-h-0">
              <CardTitle className="text-center">
                {r.Title}
              </CardTitle>
              <CardDescription className="text-justify overflow-auto w-full">
                {r.Answer}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      ))}
    </div>
  )
}
