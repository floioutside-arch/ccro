import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function page() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
     <Card className="w-90 md:w-150">
        <CardHeader>
            <CardTitle><p className="text-center text-lg">About</p></CardTitle>
            <CardDescription>
                <p className="text-justify">
                This website is intended for informational purposes only. All information provided herein is for general guidance and should not be considered final or official confirmation of any requirements, fees, procedures, or transactions. Information may be subject to change without prior notice.
                For accurate, updated, and official information, please visit the nearest Local Civil Registry (LCR) Office for further assistance and verification.
                </p>
            </CardDescription>
        </CardHeader>

        <CardFooter className="text-center">
            <p className="text-center bg-amber-400">
                This website is made for informational purposes only.
            </p>
        </CardFooter>
    </Card>
    </div>
  )
}
