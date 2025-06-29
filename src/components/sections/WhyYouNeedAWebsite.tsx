import { Award, Search, Mail, MapPin, TrendingUp, Rocket } from 'lucide-react';
import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    icon: <Award className="h-8 w-8 text-blue-500 flex-shrink-0" />,
    title: 'How does a website make my business look more professional?',
    description: '84% of consumers believe a website makes your business more credible than having only a social media profile. It’s the perfect place to showcase certifications and awards, and it allows you to use a branded email address (e.g., you@yourcompany.com).',
  },
  {
    icon: <Search className="h-8 w-8 text-blue-500 flex-shrink-0" />,
    title: 'How can a website help me attract new customers?',
    description: 'A well-optimized website helps you rank in Google searches for terms related to your business. This attracts a steady stream of new customers who are actively looking for the products or services you offer.',
  },
  {
    icon: <Mail className="h-8 w-8 text-blue-500 flex-shrink-0" />,
    title: 'Will a website encourage customers to contact me?',
    description: 'Absolutely. Your website makes your contact information easily accessible 24/7. You can include phone numbers, email addresses, and contact forms, allowing potential customers to reach out to you easily.',
  },
  {
    icon: <MapPin className="h-8 w-8 text-blue-500 flex-shrink-0" />,
    title: 'How does integrating Google Maps help?',
    description: 'By embedding a map on your site, you make it effortless for customers to find your physical location. This is especially valuable for local businesses, retail stores, and events.',
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-blue-500 flex-shrink-0" />,
    title: 'How can a website establish my place in the industry?',
    description: 'A professional website allows you to get ahead of your competition, showcase your expertise, and build authority. It’s your opportunity to create a unique online presence that makes you stand apart.',
  },
  {
    icon: <Rocket className="h-8 w-8 text-blue-500 flex-shrink-0" />,
    title: 'Why is a website critical for long-term success?',
    description: 'In an increasingly digital world, a website ensures your business remains visible to billions of internet users. It is a foundational investment for staying competitive and securing your success for the future.',
  },
];

export function WhyYouNeedAWebsite() {
  return (
    <section className="py-12 md:py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white">
            Why Your Business Needs a Website
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mt-4 max-w-3xl mx-auto">
            In today's digital age, a website is not a luxury—it's a necessity. Here’s why investing in a professional online presence is critical for your success.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem value={`item-${index}`} key={index} className="bg-slate-50 dark:bg-slate-800/50 rounded-lg shadow-md px-6">
                <AccordionTrigger className="text-left text-lg font-semibold text-slate-800 dark:text-white hover:no-underline">
                  <div className="flex items-center gap-4">
                    {item.icon}
                    <span>{item.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-base text-slate-600 dark:text-slate-300 pt-2 pb-4">
                  {item.description}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}