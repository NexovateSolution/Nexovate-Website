import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Laptop, Zap, Shield, Gauge, Server, Palette as PaletteIcon, Code2, SearchCheck, Rocket, ClipboardList, DraftingCompass, FlaskConical, LifeBuoy, Headset, Globe, Briefcase, Users, MessageSquare, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhyYouNeedAWebsite } from "@/components/sections/WhyYouNeedAWebsite";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Expert Website Design & Hosting in Ethiopia - Nexovate Solution",
  description: "Elevate your online presence with Nexovate Solution's professional website design, development, and reliable hosting services tailored for Ethiopian businesses.",
};

export default function WebsiteDesignAndHostingPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Hero Section - Updated */}
      <section className="bg-gradient-to-r from-slate-800 via-slate-900 to-black text-white py-20 md:py-28 px-4 text-center shadow-xl">
        <div className="container mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Professional Web Design & Hosting
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-slate-300 mb-10">
            Crafting stunning, high-performance websites and providing reliable hosting solutions to elevate your Ethiopian business in the digital world.
          </p>
        </div>
      </section>

      {/* Our Web Solutions Section (Replaces old Services Section) - Updated */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white">
              Comprehensive Web Solutions
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mt-2 max-w-2xl mx-auto">
              From initial concept to live deployment, we cover all aspects of your online presence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {/* Website Design Card */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-xl hover:shadow-2xl transition-shadow duration-300 flex flex-col">
              <div className="flex items-center text-blue-600 dark:text-blue-400 mb-5">
                <PaletteIcon size={40} className="mr-4 flex-shrink-0" />
                <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white">Custom Website Design</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 flex-grow">
                We create unique, visually appealing, and user-centric websites that reflect your brand's identity and engage your audience. Our designs are responsive, ensuring a seamless experience across all devices. We specialize in WordPress, Joomla, and custom eCommerce solutions.
              </p>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300 mb-6 flex-grow">
                <li className="flex items-center"><Code2 size={20} className="mr-3 text-green-500 flex-shrink-0" /> Responsive & Mobile-First Design</li>
                <li className="flex items-center"><SearchCheck size={20} className="mr-3 text-green-500 flex-shrink-0" /> SEO-Friendly Architecture</li>
                <li className="flex items-center"><Laptop size={20} className="mr-3 text-green-500 flex-shrink-0" /> User Experience (UX) Focused</li>
                <li className="flex items-center"><Zap size={20} className="mr-3 text-green-500 flex-shrink-0" /> eCommerce & Custom Solutions</li>
              </ul>
            </div>

            {/* Web Hosting Card */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-xl hover:shadow-2xl transition-shadow duration-300 flex flex-col">
              <div className="flex items-center text-green-600 dark:text-green-400 mb-5">
                <Server size={40} className="mr-4 flex-shrink-0" />
                <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white">Reliable Web Hosting</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 flex-grow">
                Experience blazing-fast and secure web hosting tailored for Ethiopian businesses. We leverage latest speed technologies, robust security solutions, and provide exceptional technical support. Domain registration services are also available.
              </p>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300 mb-6 flex-grow">
                <li className="flex items-center"><Gauge size={20} className="mr-3 text-blue-500 flex-shrink-0" /> 99.9% Uptime Guarantee</li>
                <li className="flex items-center"><Shield size={20} className="mr-3 text-blue-500 flex-shrink-0" /> Advanced Security & sFTP</li>
                <li className="flex items-center"><Rocket size={20} className="mr-3 text-blue-500 flex-shrink-0" /> Free CDN & Speed Optimization</li>
                <li className="flex items-center"><Zap size={20} className="mr-3 text-blue-500 flex-shrink-0" /> Domain Registration Assistance</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process Section - New */}
      <section id="our-process" className="py-16 md:py-24 bg-slate-100 dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white">
              Our Web Development Journey
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mt-2 max-w-2xl mx-auto">
              We follow a structured and collaborative approach to ensure your project's success.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <ClipboardList size={36} className="text-blue-600 dark:text-blue-400 mb-4" />,
                title: "1. Discovery & Planning",
                description: "We start by understanding your business, goals, target audience, and project requirements through detailed consultations and research.",
              },
              {
                icon: <DraftingCompass size={36} className="text-blue-600 dark:text-blue-400 mb-4" />,
                title: "2. Design & Prototyping",
                description: "Our creative team crafts intuitive UI/UX designs and interactive prototypes, ensuring the visual direction aligns with your brand and vision.",
              },
              {
                icon: <Code2 size={36} className="text-blue-600 dark:text-blue-400 mb-4" />,
                title: "3. Development",
                description: "Skilled developers bring the designs to life using clean, efficient code and the latest web technologies, focusing on performance and scalability.",
              },
              {
                icon: <FlaskConical size={36} className="text-blue-600 dark:text-blue-400 mb-4" />,
                title: "4. Testing & QA",
                description: "Rigorous testing is conducted across devices and browsers to ensure functionality, responsiveness, and a bug-free user experience.",
              },
              {
                icon: <Rocket size={36} className="text-blue-600 dark:text-blue-400 mb-4" />,
                title: "5. Launch & Deployment",
                description: "After final approval, we deploy your website to our reliable hosting environment, ensuring a smooth and seamless launch.",
              },
              {
                icon: <LifeBuoy size={36} className="text-blue-600 dark:text-blue-400 mb-4" />,
                title: "6. Support & Growth",
                description: "We provide ongoing support, maintenance, and can assist with future enhancements or digital marketing to help your website grow.",
              },
            ].map((step, index) => (
              <div key={index} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg text-center flex flex-col items-center hover:shadow-xl transition-shadow duration-300">
                {step.icon}
                <h3 className="text-xl font-semibold text-slate-700 dark:text-white mb-3">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed flex-grow">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features Section (Previously Features Section) - Updated */}
      <section className="py-16 md:py-24 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white">
              What Sets Our Web Services Apart
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mt-2 max-w-2xl mx-auto">
              We focus on delivering excellence in every aspect of our web design and hosting services.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Zap size={36} className="text-yellow-500 mb-4" />,
                title: "Super Fast Performance",
                description: "Leveraging free CDNs like Cloudflare and optimized servers, we ensure your website loads at lightning speed for an exceptional user experience.",
              },
              {
                icon: <Shield size={36} className="text-green-500 mb-4" />,
                title: "Robust Security",
                description: "With multi-factor authentication, auto-enabled sFTP, and free SSL certificates (Let's Encrypt), your website's security is our priority.",
              },
              {
                icon: <Globe size={36} className="text-blue-500 mb-4" />,
                title: "Domain & Migration",
                description: "Assistance with domain name registration and hassle-free website migration services to get you started quickly.",
              },
              {
                icon: <Headset size={36} className="text-purple-500 mb-4" />,
                title: "24/7 Expert Support",
                description: "Our dedicated technical support team is available around the clock to assist you with any queries or issues, ensuring smooth operations.",
              },
            ].map((feature, index) => (
              <div key={index} className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl shadow-lg text-center flex flex-col items-center hover:shadow-xl transition-shadow duration-300">
                {feature.icon}
                <h3 className="text-xl font-semibold text-slate-700 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed flex-grow">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyYouNeedAWebsite />
    </div>
  );
}
