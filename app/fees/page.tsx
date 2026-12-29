import {
  Card,
  CardAction,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type feesType = {
    Title: string;
    Fee: string;
}

export default function page() {
    const fees : feesType[] = [
        {Title: "Application for Marriage License - Both Bislig Residents", Fee:"750.00"},
        {Title: "Application for Marriage License - One Bislig Residents", Fee:"850.00"},
        {Title: "Application for Marriage License - Foreigner", Fee:"2500.00"},
        {Title: "Marriage Solemnization Fee", Fee:"750.00"},
        {Title: "Special Marriage Solemnization Fee (Non Working Days)", Fee:"4500.00"},
        {Title: "Additional Witness for Marriage Solemnized by City Mayor", Fee:"150.00"},
        {Title: "Conversion to Islam", Fee:"400.00"},
        {Title: "Legitimation", Fee:"400.00 - 500.00"},
        {Title: "Court Decree/Orders - Special Proceedings", Fee:"500.00 - 650.00"},
        {Title: "Court Decree/Orders - Civil Cases", Fee:"1000.00"},
        {Title: "Naturalization", Fee:"1500.00"},
        {Title: "Election of Filipino Citizenship", Fee:"2000.00"},
        {Title: "Certifications - Certified True Copy", Fee:"200.00"},
        {Title: "Certifications - Certified True Copy and Machine Copies", Fee:"260.00"},
        {Title: "Certifications - Certified Machine Copies", Fee:"30.00"},
        {Title: "Legal Instruments", Fee:"250.00 - 300.00"},
        {Title: "Service Fees - Prompt Registration", Fee:"200.00"},
        {Title: "Service Fees - Late Registration", Fee:"350.00"},
        {Title: "Service Fees - Out-Of-Town", Fee:"450.00"},
        {Title: "Service Fees - Parental Consent / Advice", Fee:"350.00"},
        {Title: "Service Fees - Filling of Supplemental Report", Fee:"350.00"},
        {Title: "Filling Fee - Correction", Fee:"1000.00 - 3000.00"},
        {Title: "Loading of Annotated Document", Fee:"450.00"},

    ];
  return (
    <div>
        {fees.map((f,i) => (
            <Card key={i} className = " w-11/12 md:h-1/2 mx-auto my-2">
                <CardHeader>
                    <CardTitle>{f.Title}</CardTitle>
                    <CardAction> ₱{f.Fee}</CardAction>
                </CardHeader>
            </Card>
        ))}
    </div>
  )
}

