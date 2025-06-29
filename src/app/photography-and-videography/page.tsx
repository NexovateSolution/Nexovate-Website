import type { Metadata } from 'next';
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Camera, Video, Clapperboard, Users, Lightbulb, CheckCircle, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Photography & Videography Services in Ethiopia | Nexovate",
  description: "Professional photography and videography services in Ethiopia. We specialize in corporate, brand, event, and product visuals to bring your story to life. Contact us for a consultation.",
  alternates: {
    canonical: '/photography-and-videography',
  },
};

export default function PhotographyVideographyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'serviceType': 'Photography and Videography',
    'description': 'Professional photography and videography services in Ethiopia. We specialize in corporate, brand, event, and product visuals to bring your story to life. Contact us for a consultation.',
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
            Professional Photography & Videography
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-slate-300 mb-10">
            Capturing moments, telling stories, and bringing your vision to life with stunning visuals.
          </p>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Our Visual Services</h2>
            <p className="text-lg text-muted-foreground mt-4">
              High-quality photo and video solutions tailored to meet your brand's unique needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[ 
              { icon: Camera, title: "Corporate & Brand Photography", description: "Professional headshots, office environments, and brand stories that build trust and credibility." },
              { icon: Video, title: "Promotional & Commercial Videos", description: "Engaging video content for marketing campaigns, social media, and websites that drives action." },
              { icon: Clapperboard, title: "Event Coverage", description: "Comprehensive photo and video coverage for conferences, ceremonies, and corporate events." },
              { icon: Users, title: "Product Photography", description: "Crisp, clean, and creative product shots for e-commerce, catalogs, and advertising." },
              { icon: Lightbulb, title: "Documentary & Storytelling", description: "Powerful visual narratives that connect with your audience on an emotional level." },
              { icon: Rocket, title: "Aerial Drone Footage", description: "Breathtaking aerial shots and video to give your projects a dynamic and cinematic perspective." },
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

      {/* Our Creative Process Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">How We Work</h2>
            <p className="text-lg text-muted-foreground mt-4">
              A collaborative process to ensure your vision is perfectly captured from start to finish.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[ 
              { icon: Lightbulb, title: "1. Consultation & Planning", description: "We discuss your vision, goals, and logistical needs to create a detailed project plan and shot list." },
              { icon: Camera, title: "2. The Shoot", description: "Our experienced team uses top-tier equipment to capture high-quality footage and images." },
              { icon: CheckCircle, title: "3. Post-Production", description: "Expert editing, color grading, and retouching to bring your visuals to their full potential." },
              { icon: Rocket, title: "4. Final Delivery", description: "You receive the final, polished assets in your desired formats, ready for use." },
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

      {/* Call to Action Section */}
      <section className="py-20 text-center bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Capture Your Story?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how our photography and videography services can elevate your brand. Get in touch today!
          </p>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4">
            <Link href="/request-a-quote">Book a Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
