"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Zap, Smartphone, Gauge, Lock, CheckCircle, Award, Clock, Users, TrendingUp, ShieldCheck, Headset } from "lucide-react"; // Added CheckCircle for consistency

const features = [
  {
    icon: <Zap className="w-10 h-10 mb-4 text-blue-600 dark:text-blue-400" />,
    title: "Lightning-Fast Performance",
    description: "Elevate your website's speed with our Cloudflare-powered CDN. Experience accelerated performance and improved user engagement."
  },
  {
    icon: <Smartphone className="w-10 h-10 mb-4 text-blue-600 dark:text-blue-400" />,
    title: "Responsive & Mobile-First",
    description: "Crafting impeccably designed, responsive websites that adapt seamlessly to all devices, ensuring an optimal experience for every visitor."
  },
  {
    icon: <Shield className="w-10 h-10 mb-4 text-blue-600 dark:text-blue-400" />,
    title: "Robust Security Measures",
    description: "Security is integral to our development process. We implement comprehensive measures at every stage to protect your data and ensure peace of mind."
  },
  {
    icon: <Gauge className="w-10 h-10 mb-4 text-blue-600 dark:text-blue-400" />,
    title: "Affordable & Transparent Pricing",
    description: "Leveraging cutting-edge cloud technology, we optimize costs to deliver 5-star performance and transparent pricing without hidden fees."
  },
  {
    icon: <Lock className="w-10 h-10 mb-4 text-blue-600 dark:text-blue-400" />,
    title: "Comprehensive Data Protection", // Renamed for clarity
    description: "Experience unparalleled data protection with features like Multi-Factor Authentication, auto-enabled sFTP, and secure hosting with Let's Encrypt."
  },
  {
    icon: <Headset className="w-10 h-10 mb-4 text-blue-600 dark:text-blue-400" />,
    title: "24/7 Dedicated Support",
    description: "Our team is always available to help you with any issues.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-12 md:py-20 bg-gray-50 dark:bg-transparent dark:border-t dark:border-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-800 dark:text-white">
            What Makes Our Tech Solutions Stand Out?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover innovative solutions crafted by dedicated professionals. We build user-centric digital experiences designed for growth and provide ongoing expert support to enhance your online presence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col text-center items-center p-6">
              {feature.icon}
              <CardHeader className="p-0 mb-2">
                <CardTitle className="text-xl font-semibold text-slate-800 dark:text-white">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex-grow">
                <CardDescription className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Existing "Why Choose Nexovate?" block - styling to be addressed next */}
        <div className="bg-white dark:bg-slate-800 rounded-lg p-8 md:p-12 shadow-xl">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="w-full lg:w-1/2 mb-8 lg:mb-0 lg:pr-8">
              <h2 className="text-3xl font-bold mb-6 text-slate-800 dark:text-white">
                Why Choose Nexovate Solution?
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                As a leading tech solution company in Ethiopia, <strong>we understand what it takes to grow your business.</strong> We focus on delivering tangible <strong>results</strong>.
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                At Nexovate, we specialize in bespoke website design, strategic SEO, targeted paid advertising (Facebook, Instagram, Google Ads), and comprehensive digital marketing tailored for the Ethiopian market. Our philosophy is simple: today’s success is the foundation for tomorrow’s achievements.
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                Every day, we innovate to improve your digital marketing results. Our dedication to your business and passion for excellence drive us to achieve better outcomes for all our clients.
              </p>
              <Button asChild className="bg-slate-800 hover:bg-slate-700 text-white dark:bg-slate-700 dark:hover:bg-slate-600 px-8 py-3 text-lg">
                <Link href="/about">Learn More About Us</Link>
              </Button>
            </div>
            <div className="w-full lg:w-1/2 flex justify-center mt-8 lg:mt-0">
              <div className="bg-slate-50 dark:bg-slate-700 p-6 rounded-lg shadow-lg max-w-md w-full">
                <div className="bg-blue-600 dark:bg-blue-700 text-white p-4 rounded-t-lg -mx-6 -mt-6 mb-6">
                  <h3 className="text-xl font-semibold text-center">Who We Are</h3>
                </div>
                <div className="text-center">
                  <div className="w-40 h-40 mx-auto mb-6 relative rounded-full border-4 border-white dark:border-slate-300 shadow-lg overflow-hidden">
                    <Image
                      src="/Nexovate-logo.png"
                      alt="Nexovate Solution team working on a project"
                      layout="fill"
                      objectFit="contain"
                    />
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                    At Nexovate, we specialize in website and mobile app design tailored for the Ethiopian market. We craft unique, impactful, and high-performing digital solutions that empower businesses to grow and succeed online. With a team of skilled designers and marketers who truly understand the local landscape, we know what it takes to build digital experiences that deliver real results.
                  </p>
                  <p className="font-semibold text-slate-700 dark:text-slate-200 mt-4">
                    Your Trusted IT Partner in Ethiopia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
