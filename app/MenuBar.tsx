
"use client"

import {
  Home,
  FileText,
  Wallet,
  ArrowLeftRight,
  CircleHelp,
  Info,
  Menu,
  ChevronRight,
  Building2,
} from "lucide-react"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
  SheetDescription,
} from "@/components/ui/sheet"

import { Button } from "@/components/ui/button"
import _icon from "./lcr.ico"

const navItems = [
  {
    name: "Home",
    href: "/",
    icon: Home,
    description: "Return to the homepage",
  },
  {
    name: "Requirements",
    href: "/requirements",
    icon: FileText,
    description: "Documents needed for registration",
  },
  {
    name: "Fees",
    href: "/fees",
    icon: Wallet,
    description: "Registration fees and charges",
  },
  {
    name: "Transactions",
    href: "/transactions",
    icon: ArrowLeftRight,
    description: "Explore available services",
  },
  {
    name: "FAQs",
    href: "/faqs",
    icon: CircleHelp,
    description: "Find answers to common questions",
  },
  {
    name: "About Us",
    href: "/aboutus",
    icon: Info,
    description: "Learn more about our office",
  },
]

export default function MenuBar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center px-4 sm:px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={_icon}
            alt="CCRO Logo"
            width={42}
            height={42}
            className="object-contain"
          />

          <div className="flex flex-col">
            <span className="text-base font-extrabold tracking-tight text-blue-950 dark:text-white">
              CCRO
            </span>
            <span className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
              Public Information
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="ml-auto hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all
                  ${
                    active
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                      : "text-muted-foreground hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-950"
                  }`}
              >
                <Icon className="h-4 w-4" />
                {item.name}
              </Link>
            )
          })}
        </div>

        {/* Mobile Navigation */}
        <div className="ml-auto md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="h-11 w-11 rounded-xl border-blue-100 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[88%] max-w-[380px] gap-0 overflow-y-auto border-l-0 p-0"
            >
              {/* Panel Header */}
              <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 px-6 pb-8 pt-8 text-white">
                <SheetHeader className="p-0 text-left">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-2xl bg-white p-2.5 shadow-lg">
                      <Image
                        src={_icon}
                        alt="CCRO Logo"
                        width={42}
                        height={42}
                        className="object-contain"
                      />
                    </div>

                    <div>
                      <SheetTitle className="text-xl font-extrabold tracking-tight text-white">
                        CCRO
                      </SheetTitle>
                      <SheetDescription className="text-xs text-blue-100">
                        City Civil Registry Office
                      </SheetDescription>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
                    <div className="flex items-center gap-2 text-xs font-semibold text-blue-100">
                      <Building2 className="h-4 w-4" />
                      OFFICIAL INFORMATION PORTAL
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-white/90">
                      Your guide to civil registration services,
                      requirements, and public information.
                    </p>
                  </div>
                </SheetHeader>
              </div>

              {/* Navigation Links */}
              <div className="px-4 py-6">
                <p className="mb-3 px-2 text-[11px] font-bold tracking-[0.15em] text-muted-foreground uppercase">
                  Navigation
                </p>

                <div className="space-y-2">
                  {navItems.map((item) => {
                    const Icon = item.icon
                    const active = pathname === item.href

                    return (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          className={`group flex items-center gap-3 rounded-2xl border p-3.5 transition-all
                            ${
                              active
                                ? "border-blue-200 bg-blue-50 shadow-sm dark:border-blue-800 dark:bg-blue-950"
                                : "border-transparent hover:border-border hover:bg-muted/60"
                            }`}
                        >
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors
                              ${
                                active
                                  ? "bg-blue-600 text-white"
                                  : "bg-muted text-muted-foreground group-hover:bg-blue-100 group-hover:text-blue-700 dark:group-hover:bg-blue-900 dark:group-hover:text-blue-300"
                              }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p
                              className={`text-sm font-semibold ${
                                active
                                  ? "text-blue-700 dark:text-blue-300"
                                  : "text-foreground"
                              }`}
                            >
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {item.description}
                            </p>
                          </div>

                          <ChevronRight
                            className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 ${
                              active
                                ? "text-blue-600"
                                : "text-muted-foreground"
                            }`}
                          />
                        </Link>
                      </SheetClose>
                    )
                  })}
                </div>
              </div>

              {/* Footer */}
              <div className="mt-auto border-t bg-muted/30 px-6 py-5">
                <p className="text-center text-xs font-medium text-muted-foreground">
                  City Civil Registry Office
                </p>
                <p className="mt-1 text-center text-[11px] text-muted-foreground">
                  Serving the community through reliable civil registration.
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>

      </nav>
    </header>
  )
}
