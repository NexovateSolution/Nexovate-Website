import type { Metadata } from 'next';
import React from "react";
import Link from "next/link";
import { Users, Megaphone, MessageSquare, TrendingUp, BarChart, Star, Target, ClipboardList, Rocket, Repeat } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Social Media Management Services in Ethiopia | Nexovate",
  description: "Grow your brand with expert social media management in Ethiopia. Nexovate Solution offers content creation, community engagement, and paid ad campaigns to boost your online presence.",
  alternates: {
    canonical: '/social-media-management',
  },
};

export default function SocialMediaManagementPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'serviceType': 'Social Media Management',
    'description': 'Grow your brand with expert social media management in Ethiopia. Nexovate Solution offers content creation, community engagement, and paid ad campaigns to boost your online presence.',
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
            Social Media Management
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-slate-300 mb-10">
            We build and manage powerful social media strategies to grow your brand, engage your community, and drive results.
          </p>
        </div>
      </section>

      {/* Our Comprehensive Services Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">What We Offer</h2>
            <p className="text-lg text-muted-foreground mt-4">
              A complete suite of services to handle every aspect of your social media presence.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[ 
              { icon: Users, title: "Strategy Development", description: "We craft a bespoke social media roadmap aligned with your business goals and target audience." },
              { icon: Megaphone, title: "Content Creation & Curation", description: "Engaging posts, stories, and videos designed to capture attention and reflect your brand's voice." },
              { icon: MessageSquare, title: "Community Management", description: "Active monitoring and engagement with your audience to build a loyal and thriving community." },
              { icon: TrendingUp, title: "Paid Advertising Campaigns", description: "Targeted ad campaigns on platforms like Facebook, Instagram, and LinkedIn to maximize reach and ROI." },
              { icon: BarChart, title: "Analytics & Reporting", description: "In-depth performance tracking and monthly reports to measure success and refine strategies." },
              { icon: Star, title: "Influencer Marketing", description: "Connecting your brand with the right influencers to build credibility and reach new audiences." },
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

      {/* Our Management Process Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Our Proven Process</h2>
            <p className="text-lg text-muted-foreground mt-4">
              A streamlined workflow that ensures consistency, transparency, and outstanding results.
            </p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              {[ 
                { icon: Target, title: "1. Audit & Goal Setting", description: "We analyze your current presence and define clear, measurable objectives for your social media." },
                { icon: ClipboardList, title: "2. Strategy & Planning", description: "Developing a content calendar, ad strategy, and key performance indicators (KPIs)." },
                { icon: Rocket, title: "3. Execution & Engagement", description: "Launching campaigns, posting content, and actively engaging with your community." },
                { icon: Repeat, title: "4. Reporting & Optimization", description: "Analyzing data to optimize for better performance and deliver comprehensive reports." },
              ].map((step, index) => (
                <div key={index} className="bg-card p-6 rounded-lg text-center border border-transparent hover:border-primary transition-colors">
                  <div className="inline-block text-primary mb-4">
                    <step.icon className="w-12 h-12" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 text-center bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Boost Your Social Presence?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let Nexovate Solution manage your social media, so you can focus on running your business. Let's talk!
          </p>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4">
            <Link href="/request-a-quote">Schedule a Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
