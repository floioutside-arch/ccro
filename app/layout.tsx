import type { Metadata } from "next";
import { Geist, Geist_Mono, Roboto } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import MenuBar from "./MenuBar";

const roboto = Roboto({subsets:['latin'],variable:'--font-sans'});
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  metadataBase: new URL("https://ccro-information.vercel.app"),

  title: {
    default: "CCRO Information Portal | Bislig City",
    template: "%s | CCRO Bislig City",
  },

  description:
    "The official information portal of the City Civil Registry Office (CCRO) of Bislig City. Find comprehensive information about civil registration services, birth registration, marriage registration, death registration, legal instruments, corrections, documentary requirements, transaction procedures, application processes, and public announcements.",

  keywords: [
    "CCRO Bislig City",
    "Bislig City Civil Registry Office",
    "Bislig City Civil Registrar",
    "Civil Registry Information",
    "Civil Registration Philippines",
    "Birth Registration Bislig City",
    "Marriage Registration Bislig City",
    "Death Registration Bislig City",
    "Birth Certificate Requirements",
    "Marriage Certificate Requirements",
    "Death Certificate Requirements",
    "Late Registration of Birth",
    "Out of Town Registration",
    "Delayed Registration",
    "Legitimation",
    "RA 9255",
    "RA 9048",
    "RA 10172",
    "Supplemental Report",
    "Correction of Entries",
    "Court Decrees",
    "Legal Instruments",
    "PSA Endorsement",
    "Civil Registry Transactions",
    "Civil Registry Documentary Requirements",
    "Bislig City Government",
  ],

  authors: [
    {
      name: "City Civil Registry Office - Bislig City",
    },
  ],

  creator: "City Civil Registry Office - Bislig City",
  publisher: "City Civil Registry Office - Bislig City",

  applicationName: "CCRO Information Portal",

  category: "Government",

  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "https://ccro-information.vercel.app",
    siteName: "CCRO Information Portal",
    title: "CCRO Information Portal | Bislig City",
    description:
      "Access comprehensive information about the City Civil Registry Office of Bislig City, including birth, marriage, death registration, legal instruments, documentary requirements, transaction procedures, and other civil registry services.",
  },

  twitter: {
    card: "summary_large_image",
    title: "CCRO Information Portal | Bislig City",
    description:
      "Your information portal for civil registration services, requirements, procedures, and transactions in Bislig City.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", roboto.variable)}
    >
      <body className="min-h-full flex flex-col">
        <MenuBar/>
        {children}
        </body>
    </html>
  );
}
