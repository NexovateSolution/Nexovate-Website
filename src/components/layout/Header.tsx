"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";

const services = [
  { name: "Website Design and Hosting", href: "/website-design-and-hosting" },
  { name: "SEO (Search Engine Optimization)", href: "/seo-services-in-ethiopia" },
  { name: "Mobile App Development", href: "/app-development" },
  { name: "Graphics Designing", href: "/graphics-designing" },
  { name: "Social Media Management", href: "/social-media-management" },
  { name: "Photography and Videography", href: "/photography-and-videography" },
];

const paidServices = [
  { name: "Facebook Advertising", href: "/facebook-advertising-in-ethiopia" },
  { name: "Instagram Advertising", href: "/instagram-advertising-in-ethiopia" },
  { name: "Google Advertising", href: "/google-advertising-in-ethiopia" },
];

const careers = [];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);

  const toggleMobileMenu = (menu: string) => {
    setOpenMobileMenu(openMobileMenu === menu ? null : menu);
  };

  return (
    <header className="bg-[#0D1B2A] text-white sticky top-0 z-50 relative">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/Nexovate-logo.png"
              alt="Nexovate Solution Logo"
              width={60}
              height={60}
              className="mr-2"
            />
            <span className="text-xl font-bold">Nexovate</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            <Link href="/" className="px-3 py-2 rounded-md hover:bg-[#1b2e42] transition-colors">
              Home
            </Link>
            <Link href="/about" className="px-3 py-2 rounded-md hover:bg-[#1b2e42] transition-colors">
              About
            </Link>

            {/* Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="px-3 py-2 text-white hover:bg-[#1b2e42] transition-colors">
                  Services <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-[#0D1B2A] border-[#1b2e42] text-white">
                {services.map((service) => (
                  <DropdownMenuItem key={service.href} asChild>
                    <Link href={service.href} className="cursor-pointer hover:bg-[#1b2e42]">
                      {service.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/blog" className="px-3 py-2 rounded-md hover:bg-[#1b2e42] transition-colors">
              Blog
            </Link>
            <Link href="/contact" className="px-3 py-2 rounded-md hover:bg-[#1b2e42] transition-colors">
              Contact
            </Link>
            <div className="hidden lg:flex items-center space-x-4 pl-4 ml-2 border-l border-slate-700">
              <ThemeToggle />
              <Button asChild size="sm">
                <Link href="/get-a-quote">Request Order</Link>
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="ml-2 p-2 flex flex-col justify-center items-center w-8 h-8"
              aria-label="Toggle menu"
            >
              <span
                className={`block w-6 h-0.5 bg-white rounded-full transition-transform duration-300 ease-in-out ${isMenuOpen ? "rotate-45 translate-y-[5px]" : "-translate-y-1"}`}
              />
              <span
                className={`block w-6 h-0.5 bg-white rounded-full transition-opacity duration-300 ease-in-out my-1 ${isMenuOpen ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`block w-6 h-0.5 bg-white rounded-full transition-transform duration-300 ease-in-out ${isMenuOpen ? "-rotate-45 -translate-y-[5px]" : "translate-y-1"}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`absolute top-full left-0 w-full bg-[#0D1B2A] md:hidden transition-all duration-300 ease-in-out overflow-y-auto ${isMenuOpen ? 'max-h-[calc(100vh-4rem)] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}
      >
        <div className="border-t border-[#1b2e42] px-4 py-4">
          <div className="flex flex-col space-y-1">
            <Link href="/" className="px-3 py-2 rounded-md hover:bg-[#1b2e42] transition-colors" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            <Link href="/about" className="px-3 py-2 rounded-md hover:bg-[#1b2e42] transition-colors" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>

            {/* Mobile Services Menu */}
            <div className="flex flex-col">
              <button
                onClick={() => toggleMobileMenu('services')}
                className="flex items-center justify-between w-full px-3 py-2 text-left rounded-md hover:bg-[#1b2e42] transition-colors"
              >
                <span>Services</span>
                <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${openMobileMenu === 'services' ? 'rotate-180' : ''}`} />
              </button>
              <div className={`pl-4 flex flex-col space-y-1 mt-1 overflow-hidden transition-all duration-300 ease-in-out ${openMobileMenu === 'services' ? 'max-h-[1000px]' : 'max-h-0'}`}>
                {services.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="px-3 py-2 rounded-md hover:bg-[#1b2e42] transition-colors"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/blog" className="px-3 py-2 rounded-md hover:bg-[#1b2e42] transition-colors" onClick={() => setIsMenuOpen(false)}>
              Blog
            </Link>
            <Link href="/contact" className="px-3 py-2 rounded-md hover:bg-[#1b2e42] transition-colors" onClick={() => setIsMenuOpen(false)}>
              Contact
            </Link>
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-700">
              <span className="text-sm text-slate-400">Switch Theme</span>
              <ThemeToggle />
            </div>
            <Button asChild variant="outline" className="w-full justify-start">
              <Link href="/get-a-quote" onClick={() => setIsMenuOpen(false)}>Request Order</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
