import {
  Card,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type requirementsTypes = {
  Title: string,
  Requirements: string[]
}

export default function page() {
    const requirements : requirementsTypes[] = [
    {
      Title: "Normal Late Birth Registration",
      Requirements:[
        "4 Original Copies of Unregistered Birth Certificates",
        "PSA Negative",
        "Barangay Certification - Proof of Residency",
        "National Id",
        "Recent 2X2 unedited front facing photo (white background, with name tag)",
        "Any 2 Documentary evidence showing full details",
        "Affidavit of two disinterested person",
        "SPA, if another person and Id of the owner and the requester.",
        "Non-Marital Child - Sworn statement",
        "Non-Marital Child - AUSF",
        "Non-Marital Child - Affidavit of Admission of Paternity",
        "Non-Marital Child - Affidavit of Acknowledgement of Paternity if born prior to August 03, 1988",
        "Out of Town Registration - Affidavit of Out of Town Registration with corroboration",
      ]
    },
    {
      Title: "BRAP Late Birth Registration",
      Requirements:[
        "4 Original Copies of Unregistered Birth Certificates",
        "PSA Omnibus",
        "Barangay Certification - Proof of Residency",
        "National Id",
        "Recent 2X2 unedited front facing photo (white background, with name tag)",
        "Any Documentary evidence showing full details",
        "Affidavit of two disinterested person",
        "SPA, if another person and Id of the owner and the requester.",
        "Non-Marital Child - Sworn statement",
        "Non-Marital Child - AUSF",
        "Non-Marital Child - Affidavit of Admission of Paternity",
        "Non-Marital Child - Affidavit of Acknowledgement of Paternity if born prior to August 03, 1988",
        "Out of Town Registration - Affidavit of Out of Town Registration with corroboration",
      ]
    },
    {
      Title: "Marriage Application",
      Requirements:[
        "1 copy of Original and Photocopy of Requirements",
        "CENOMAR (Groom/Bride)",
        "Birth Certificates",
        "Pre Marriage Oriendtation Seminar (25 years old up)",
        "Pre Marriage Counseling Seminar (24 years old below) - POPCOM Office",
        "Parental Advice (21-24 yrs old)",
        "Parental Consent (18-21 yrs old)",
        "Affidavit of Singleness (25 yrs above)",
        "Annulment/Divorce Papers (if applicable)",
        "Foreigner - Legal Capacity duly issued and certified by their embassy here in the Phils.",
        "Foreigner - Divorce documents (if applicable)",
        "Foreigner - Death Certificate (if widow/widower)",
        "Foreigner - Passport (Photocopy)",
      ]
    },
    {
      Title: "Late Marriage Registration",
      Requirements:[
        "Marriage Certificate",
        "Church Certification",
        "Ids"
      ]
    },
    {
      Title: "Clear Copy",
      Requirements:[
        "Original Copy of the Affected Certificate",
        "Mailing to PSA",
      ]
    },
  ]
  return (
    <div className="flex flex-col flex-1 mx-auto mt-5  gap-4">
      {requirements.map((r, i) => (
        <div key={i} className="w-80 md:w-180 h-100">
          <Card className="flex flex-col h-full">
            <CardHeader className="flex flex-col h-full min-h-0">
              <CardTitle className="text-center">
                {r.Title}
              </CardTitle>

              <ul className="flex-1 w-full min-h-0 overflow-y-auto list-disc list-inside space-y-2">
                {r.Requirements.map((requirement, index) => (
                  <li
                    key={index}
                    className="text-sm text-muted-foreground text-justify"
                  >
                    {requirement}
                  </li>
                ))}
              </ul>

            </CardHeader>
          </Card>
        </div>
      ))}
    </div>
  )
}
