"use client"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar"
import Image from "next/image";
import Link from "next/link";
import {
  Home,
  FileText,
  Wallet,
  ArrowLeftRight,
  CircleHelp,
  Info,
} from "lucide-react";
import _icon from './lcr.ico'

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Requirements", href: "/requirements", icon: FileText },
  { name: "Fees", href: "/fees", icon: Wallet },
  { name: "Transactions", href: "/transactions", icon: ArrowLeftRight },
  { name: "FAQs", href: "/faqs", icon: CircleHelp },
  { name: "About Us", href: "/aboutus", icon: Info },
];
export default function MenuBar() {
  return (
    <div>
      <Menubar className="w-full py-7 px-3">

        {/* Logo and Website Name */}
        <div className="flex items-center shrink-0">
          <Link
            href="/"
            className="flex items-center gap-2"
          >
            <Image
              src= {_icon}
              alt="Logo"
              width={30}
              height={30}
            />
            <p className="text-sm font-bold">CCRO</p>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex ml-auto">
          <MenubarMenu>
                <div className="flex items-center gap-2 px-5 whitespace-nowrap">
                  {navItems.map((item) => {
                    const Icon = item.icon;

                    return (
                      <MenubarTrigger key={item.href}>
                        <Link
                          href={item.href}
                          className="flex items-center gap-2"
                        >
                          <Icon className="h-4 w-4" />
                          {item.name}
                        </Link>
                      </MenubarTrigger>
                    );
                  })}
                </div>
          </MenubarMenu>
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden ml-auto">
          <MenubarMenu>
            <MenubarTrigger>Menu</MenubarTrigger>

            <MenubarContent align="end">
              {navItems.map((item) => (
                <MenubarItem key={item.href}>
                  <Link href={item.href} className="w-full">
                    {item.name}
                  </Link>
                </MenubarItem>
              ))}
            </MenubarContent>
          </MenubarMenu>
        </div>

      </Menubar>
    </div>
  )
}
