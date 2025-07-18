import type { Metadata } from 'next';
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Palette, PenTool, Layers, Sparkles, Users, CheckSquare, Bot, GitBranch, Target, Clock, LifeBuoy, Award, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Professional Graphic Design Services | Logo, Branding, UI/UX",
  description: "Elevate your brand with Nexovate Solution's expert graphic design services in Ethiopia. We specialize in logo design, brand identity, marketing materials, and UI/UX to make your business stand out.",
  alternates: {
    canonical: '/graphics-designing',
  },
};

export default function GraphicsDesignPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'serviceType': 'Graphic Design',
    'description': "Elevate your brand with Nexovate Solution's expert graphic design services in Ethiopia. We specialize in logo design, brand identity, marketing materials, and UI/UX to make your business stand out.",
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
    <div className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-800 via-slate-900 to-black text-white py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Creative Graphic Design Services
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-slate-300 mb-10">
            We craft stunning visuals that tell your brand's story, captivate your audience, and drive business growth.
          </p>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Our Design Expertise</h2>
            <p className="text-lg text-muted-foreground mt-4">
              From logos to complete brand identities, we provide a full spectrum of design services.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[ 
              { icon: Palette, title: "Logo & Brand Identity", description: "Create a memorable brand with a unique logo, color palette, and typography that reflects your values." },
              { icon: PenTool, title: "Marketing & Advertising", description: "Design compelling brochures, flyers, social media graphics, and digital ads that convert." },
              { icon: Layers, title: "UI/UX Design", description: "Craft intuitive and beautiful user interfaces for web and mobile apps that enhance user experience." },
              { icon: ImageIcon, title: "Custom Illustrations", description: "Bring your ideas to life with bespoke illustrations for websites, marketing materials, and more." },
              { icon: Sparkles, title: "Packaging Design", description: "Develop eye-catching product packaging that stands out on the shelves and attracts customers." },
              { icon: Award, title: "Presentation Design", description: "Transform your presentations into powerful stories with professional and engaging slide designs." },
            ].map((service, index) => (
              <div key={index} className="bg-background p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
                <div className="inline-block p-4 bg-primary/10 text-primary rounded-full mb-4">
                  <service.icon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Design Process Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Our Creative Process</h2>
            <p className="text-lg text-muted-foreground mt-4">
              We follow a structured process to ensure every design is creative, strategic, and perfectly aligned with your goals.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[ 
              { icon: Target, title: "1. Discovery & Strategy", description: "We start by understanding your business, audience, and objectives to build a solid creative brief." },
              { icon: GitBranch, title: "2. Concept & Design", description: "Our designers explore creative directions and develop initial concepts for your review and feedback." },
              { icon: CheckSquare, title: "3. Refinement & Revision", description: "We refine the chosen design based on your feedback, making sure every detail is perfect." },
              { icon: LifeBuoy, title: "4. Delivery & Support", description: "You receive all final files in required formats, and we provide support for any future needs." },
            ].map((step, index) => (
              <div key={index} className="bg-card p-6 rounded-lg text-center">
                <div className="inline-block text-primary mb-4">
                  <step.icon className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Showcase Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">A Glimpse of Our Work</h2>
            <p className="text-lg text-muted-foreground mt-4">
              We take pride in the quality and creativity of our designs. Here are a few examples.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[ 
              { src: "/asset/fasion-design.jpg", alt: "Fashion Design", description: "A vibrant and modern design for a fashion campaign.", blurDataURL: "/asset/fasion-design.jpg" },
              { src: "/asset/airlines suggestion.jpg", alt: "Airlines Branding Mockup", description: "Conceptual branding and livery for a new airline branding.", blurDataURL: "/asset/airlines suggestion.jpg" },
              { src: "/asset/Ethio-athlete.jpg", alt: "Ethio-Athlete Promotional Poster", description: "A dynamic poster design celebrating an Ethiopian athlete.", blurDataURL: "/asset/Ethio-athlete.jpg" },
            ].map((item, index) => (
              <div key={index} className="bg-background rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow flex flex-col">
                <div className="relative w-full h-80"> {/* Fixed height container */}
                  <Image 
                    src={item.src} 
                    alt={item.alt} 
                    layout="fill" 
                    objectFit="cover" 
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    placeholder="blur"
                    blurDataURL={item.blurDataURL}
                  />
                </div>
                <div className="p-4 flex-grow">
                  <p className="text-muted-foreground text-center">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 text-center bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Elevate Your Brand's Visuals?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's create something amazing together. Partner with Nexovate Solution to bring your creative vision to life.
          </p>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4">
            <Link href="/request-a-quote">Get a Free Quote</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
