"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-r from-slate-800 via-slate-900 to-black text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Empowering Ethiopian Businesses with Cutting-Edge Tech
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10">
            Nexovate Solution delivers stunning websites, powerful apps, and strategic digital services. Let's build your digital future, together.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
              <Link href="#price-calculator">Price Calculator</Link>
            </Button>
            <Button asChild size="lg" className="w-full sm:w-auto text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all duration-300">
              <Link href="/get-a-quote">Request Order</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
