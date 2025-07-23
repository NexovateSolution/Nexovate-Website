import type { Metadata } from 'next';
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Smartphone, Code, PieChart, CheckCircle, Rocket, Palette, ShieldCheck, TrendingUp, Bot, GitBranch, Layers, Target, Clock, LifeBuoy } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Custom App Development Services | iOS & Android",
  description: "Build high-performance, feature-rich mobile apps for iOS and Android with Nexovate Solution. We are a leading app development company in Ethiopia, creating custom solutions that drive user engagement and deliver business results.",
  alternates: {
    canonical: '/app-development',
  },
};

export default function AppDevelopmentPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'serviceType': 'Mobile Application Development',
    'description': 'Build high-performance, feature-rich mobile apps for iOS and Android with Nexovate Solution. We are a leading app development company in Ethiopia, creating custom solutions that drive user engagement and deliver business results.',
    'provider': {
      '@type': 'Organization',
      'name': 'Nexovate Solution',
    },
    'areaServed': {
      '@type': 'Country',
      'name': 'Ethiopia',
    },
  };

  return (
    <div className="bg-white dark:bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-800 via-slate-900 to-black text-white py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Custom Mobile App Development
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-slate-300 mb-10">
            We build feature-rich, high-performance mobile apps for iOS and Android that drive user engagement and deliver business results.
          </p>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
            <Link href="/contact">Start Your Project</Link>
          </Button>
        </div>
      </section>

      {/* Our App Solutions Section */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white">
              Comprehensive App Solutions
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mt-4 max-w-3xl mx-auto">
              From native iOS & Android development to cross-platform solutions, we cover the full spectrum of mobile app creation.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {/* iOS Development Card */}
            <div className="bg-white dark:bg-slate-800/50 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col">
              <div className="flex items-center text-blue-600 dark:text-blue-400 mb-5">
                <Smartphone size={40} className="mr-4 flex-shrink-0" />
                <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white">iOS App Development</h3>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6 flex-grow">
                We craft beautiful, intuitive, and high-performance iOS applications that leverage the full power of Apple's ecosystem, providing seamless experiences across iPhones, iPads, and Apple Watches.
              </p>
            </div>
            {/* Android Development Card */}
            <div className="bg-white dark:bg-slate-800/50 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col">
              <div className="flex items-center text-green-600 dark:text-green-400 mb-5">
                <Bot size={40} className="mr-4 flex-shrink-0" />
                <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white">Android App Development</h3>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6 flex-grow">
                Our team builds scalable and secure Android apps that run flawlessly on the vast range of Android devices, reaching the largest segment of mobile users worldwide with engaging features.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Development Process Section */}
      <section className="py-16 md:py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white">Our Agile Development Process</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mt-4 max-w-3xl mx-auto">We follow a transparent and collaborative process to ensure your project is a success from start to finish.</p>
          </div>
          <div className="relative">
            {/* The connecting line */}
            <div className="hidden md:block absolute top-5 left-1/2 w-0.5 h-[calc(100%-2.5rem)] bg-slate-200 dark:bg-slate-800"></div>
            {[ 
              { icon: <Target className="w-8 h-8" />, title: "Discovery & Strategy", description: "We start by understanding your vision, goals, and target audience to create a detailed project roadmap." },
              { icon: <Palette className="w-8 h-8" />, title: "UI/UX Design", description: "Our designers create intuitive, user-friendly interfaces and engaging prototypes that bring your app concept to life." },
              { icon: <Code className="w-8 h-8" />, title: "Development & Testing", description: "Our developers write clean, efficient code while our QA team rigorously tests for bugs and performance issues." },
              { icon: <Rocket className="w-8 h-8" />, title: "Deployment & Launch", description: "We handle the entire app store submission process and support you through a successful launch." },
            ].map((step, index) => (
              <div key={index} className="md:flex items-center w-full mb-8">
                <div className="md:w-1/2 md:pr-8 md:text-right">
                  <div className="md:hidden">
                    <div className="flex items-center gap-4 mb-2">
                      <div className="bg-blue-500 text-white rounded-full h-12 w-12 flex items-center justify-center">{step.icon}</div>
                      <h3 className="text-xl font-bold text-slate-800 dark:text-white">{step.title}</h3>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">{step.description}</p>
                  </div>
                  <div className="hidden md:block">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{step.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{step.description}</p>
                  </div>
                </div>
                <div className="hidden md:flex md:w-auto items-center justify-center">
                  <div className="bg-blue-500 text-white rounded-full h-12 w-12 flex items-center justify-center z-10">{step.icon}</div>
                </div>
                <div className="md:w-1/2 md:pl-8"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner With Us Section */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white">Why Partner With Us?</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mt-4 max-w-3xl mx-auto">We are more than just developers. We are your strategic partners in building successful digital products.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[ 
              { icon: <ShieldCheck className="h-10 w-10 text-blue-500" />, title: "Quality & Security", description: "We build robust, secure, and scalable applications that protect your data and your users' privacy." },
              { icon: <TrendingUp className="h-10 w-10 text-blue-500" />, title: "Future-Proof Technology", description: "We use modern, future-proof technologies to ensure your app remains relevant and easy to maintain." },
              { icon: <Clock className="h-10 w-10 text-blue-500" />, title: "On-Time Delivery", description: "Our agile process ensures we meet deadlines and deliver your project on time and within budget." },
              { icon: <GitBranch className="h-10 w-10 text-blue-500" />, title: "Transparent Process", description: "We maintain clear communication and provide regular updates, so you’re always involved in key decisions." },
              { icon: <Layers className="h-10 w-10 text-blue-500" />, title: "Custom Solutions", description: "We don't use templates. Every app is custom-built to meet your specific business goals and user needs." },
              { icon: <LifeBuoy className="h-10 w-10 text-blue-500" />, title: "Ongoing Support", description: "Our relationship doesn’t end at launch. We provide continued support and maintenance to keep your app optimal." },
            ].map((benefit, index) => (
              <div key={index} className="bg-white dark:bg-slate-800/50 p-8 rounded-lg shadow-lg text-center transform hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center items-center mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{benefit.title}</h3>
                <p className="text-slate-600 dark:text-slate-300">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Build Your Mobile App?</h2>
          <p className="text-xl max-w-2xl mx-auto mb-8">
            Let's turn your idea into a reality. Contact us today to discuss your project with our team of experts.
          </p>
          <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-slate-100 font-bold px-8 py-3">
            <Link href="/get-a-quote">Request a Free Quote</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
