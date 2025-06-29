"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Laptop, Search, Smartphone, Palette, Users, Camera } from "lucide-react"; // Added Users and Camera icons

const services = [
  {
    id: "website-design",
    title: "Website Design",
    description:
      "We specialize in website design in Ethiopia, crafting custom solutions tailored to your business needs. Our expert team utilizes top platforms like WordPress to develop responsive, user-friendly, and SEO-optimized websites.",
    icon: <Laptop className="h-10 w-10 mb-4 text-blue-600 dark:text-blue-400" />,
    link: "/website-design-and-hosting",
  },
  {
    id: "seo",
    title: "Search Engine Optimization (SEO)",
    description:
      "Boost your online visibility and drive tangible business outcomes with our expert SEO services in Ethiopia. Tailored to suit your needs, we specialize in delivering superior strategies that elevate your online presence.",
    icon: <Search className="h-10 w-10 mb-4 text-blue-600 dark:text-blue-400" />,
    link: "/seo-services-in-ethiopia",
  },
  {
    id: "app-development",
    title: "Mobile App Development",
    description:
      "We develop feature-rich and interactive mobile applications for Android and iOS devices, using the most advanced technologies and frameworks. We deliver high-quality and cost-effective mobile app solutions for your business.",
    icon: <Smartphone className="h-10 w-10 mb-4 text-blue-600 dark:text-blue-400" />,
    link: "/app-development",
  },
  {
    id: "graphics-design",
    title: "Graphics Design",
    description:
      "Crafting compelling visual identities. We design memorable logos, marketing materials, and digital assets that resonate with your brand and captivate your audience.",
    icon: <Palette className="h-10 w-10 mb-4 text-blue-600 dark:text-blue-400" />,
    link: "/graphics-designing",
  },
  {
    id: "social-media-management",
    title: "Social Media Management",
    description:
      "Amplify your brand's voice online. We develop engaging social media strategies, manage your profiles, and create content that connects with your Ethiopian audience and drives growth.",
    icon: <Users className="h-10 w-10 mb-4 text-blue-600 dark:text-blue-400" />,
    link: "/social-media-management",
  },
  {
    id: "photo-and-videography",
    title: "Photo & Videography",
    description:
      "Capture your moments and tell your story visually. We offer professional photography and videography services for events, products, and promotional content, bringing your vision to life with high-quality visuals.",
    icon: <Camera className="h-10 w-10 mb-4 text-blue-600 dark:text-blue-400" />,
    link: "/photo-and-videography",
  },
];

export function ServicesSection() {
  return (
    <section className="py-12 md:py-20 dark:border-t dark:border-slate-800 bg-slate-50 dark:bg-slate-900" id="services">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-800 dark:text-white">
            Our Comprehensive Services
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Explore our range of tailored services including cutting-edge website design, strategic SEO, and full-spectrum digital marketing solutions designed for Ethiopian businesses. We are committed to delivering exceptional experiences and top-tier support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card
              key={service.id}
              className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out hover:scale-105 flex flex-col"
            >
              <CardHeader className="text-center items-center">
                {React.cloneElement(service.icon, { className: service.icon.props.className + " group-hover:text-blue-500" })}
                <CardTitle className="text-xl font-semibold text-slate-800 dark:text-white mt-2">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
              <CardFooter className="pt-0 flex justify-center mt-auto">
                <Button asChild className="bg-slate-800 hover:bg-slate-700 text-white dark:bg-slate-700 dark:hover:bg-slate-600 w-full sm:w-auto">
                  <Link href={service.link}>Learn More</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
