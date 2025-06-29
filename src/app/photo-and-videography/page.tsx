import type { Metadata } from 'next';
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Camera, Video, Shield, Gauge } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Professional Photography & Videography in Ethiopia",
  description: "Capture your story with Nexovate Solution's professional photography and videography services in Ethiopia. We cover events, commercials, and studio shoots with creative, high-quality visuals.",
  alternates: {
    canonical: '/photo-and-videography',
  },
};

export default function PhotoAndVideography() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-800 via-slate-900 to-black text-white py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              PHOTO AND VIDEOGRAPHY SERVICES IN ETHIOPIA
            </h1>
            <Link href="#photo-price">
              <Button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#0D1B2A] px-8 py-5">
                Price Calculator
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex flex-col items-center text-center p-8 border rounded-lg shadow-md">
              <div className="p-4 bg-gray-100 rounded-full mb-4">
                <Camera className="w-10 h-10 text-[#0D1B2A]" />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-[#0D1B2A]">
                Photography
              </h2>
              <p className="text-gray-600">
                We offer professional photography services for all occasions.
                From events to studio shoots, we capture the moments that matter
                most.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-8 border rounded-lg shadow-md">
              <div className="p-4 bg-gray-100 rounded-full mb-4">
                <Video className="w-10 h-10 text-[#0D1B2A]" />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-[#0D1B2A]">
                Videography
              </h2>
              <p className="text-gray-600">
                High-quality videography for weddings, business events,
                commercials, and promotional content. Let us tell your story
                through film.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#0D1B2A]">
            Why Choose Our Photo & Videography Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 bg-white p-4 rounded-full">
                <Camera className="w-8 h-8 text-[#0D1B2A]" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A]">
                Creative Shots
              </h3>
              <p className="text-gray-600">
                Our team is skilled in capturing stunning, creative, and
                artistic photos that leave a lasting impression.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 bg-white p-4 rounded-full">
                <Video className="w-8 h-8 text-[#0D1B2A]" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A]">
                High-Quality Video
              </h3>
              <p className="text-gray-600">
                Capture your special moments or promote your brand with crisp,
                cinematic videos produced with professional equipment.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 bg-white p-4 rounded-full">
                <Shield className="w-8 h-8 text-[#0D1B2A]" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A]">
                Secure Storage
              </h3>
              <p className="text-gray-600">
                Your photos and videos are securely stored and easily accessible
                when you need them.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 bg-white p-4 rounded-full">
                <Gauge className="w-8 h-8 text-[#0D1B2A]" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A]">
                Affordable Packages
              </h3>
              <p className="text-gray-600">
                Choose from a variety of packages to suit your needs and budget
                without compromising quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Photo & Video Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center text-[#0D1B2A]">
            Why Photo & Videography Matter for Your Brand
          </h2>

          <div className="max-w-3xl mx-auto space-y-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A]">
                First Impressions Count
              </h3>
              <p className="text-gray-600">
                Professional photos and videos elevate your brand and create a
                lasting first impression.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A]">
                Visual Storytelling
              </h3>
              <p className="text-gray-600">
                People connect with stories. Showcase your journey, products,
                and services in the most engaging way possible.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A]">
                Boost Engagement
              </h3>
              <p className="text-gray-600">
                High-quality visuals increase user engagement on websites and
                social media platforms.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A]">
                Competitive Advantage
              </h3>
              <p className="text-gray-600">
                Stay ahead of the competition with visuals that reflect your
                professionalism and creativity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-[#0D1B2A]">Contact Us</h2>
          <p className="text-xl text-gray-600 mb-8">
            Professional Photo & Videography Services in Ethiopia
          </p>

          <p className="max-w-2xl mx-auto text-gray-600 mb-8">
            Partner with <strong>Nexovate Solution</strong> today to create
            memorable visuals for your brand or event. Contact us now and let's
            capture your story with precision and creativity.
          </p>

          <div className="flex justify-center space-x-4">
            <Link
              href="/contact"
              className="bg-[#0D1B2A] text-white px-6 py-3 rounded-md hover:bg-opacity-90 transition-colors"
            >
              Contact Us
            </Link>
            <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:bg-gradient-to-r hover:from-blue-700 hover:to-indigo-700 text-white">
              <Link href="/get-a-quote">
                Request Order
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
