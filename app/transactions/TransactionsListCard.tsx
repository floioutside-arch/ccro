import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from "next/image"
import type { StaticImageData } from "next/image"

interface TransactionsListCardProps {
    title: string;
    description: string;
    link?: string;
    icon: StaticImageData;
}

export default function TransactionsListCard({
    title,
    description,
    link,
    icon
}: TransactionsListCardProps) {
  return (
    <div className="w-80 h-80">
      <a
        className="block h-full"
        href={link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Card className="flex flex-col h-full">
          <CardHeader>
            <CardTitle className="text-center">
              {title}
            </CardTitle>
            <CardDescription className="text-justify">
              {description}
            </CardDescription>
          </CardHeader>

          <div className="flex flex-1 items-center justify-center">
            <Image
              src={icon}
              alt="Icon"
              width={160}
              height={160}
              className="object-contain"
            />
          </div>
        </Card>
      </a>
    </div>
  )
}