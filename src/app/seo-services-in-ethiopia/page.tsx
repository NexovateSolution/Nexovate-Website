import type { Metadata } from 'next';
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, BarChart, TrendingUp, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Expert SEO Services in Ethiopia | Boost Your Google Ranking",
  description: "Drive growth with Nexovate Solution's expert SEO services in Ethiopia. We specialize in on-page, off-page, technical, and local SEO to boost your visibility and attract qualified traffic.",
  alternates: {
    canonical: '/seo-services-in-ethiopia',
  },
};

export default function SEOServicesInEthiopia() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'serviceType': 'Search Engine Optimization',
    'description': "Drive growth with Nexovate Solution's expert SEO services in Ethiopia. We specialize in on-page, off-page, technical, and local SEO to boost your visibility and attract qualified traffic.",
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
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-800 via-slate-900 to-black text-white py-20 md:py-28 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white dark:text-gray-100">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              SEARCH ENGINE OPTIMIZATION IN ETHIOPIA
            </h1>
            <p className="text-lg md:text-xl mb-8">
              Boost your online visibility and drive tangible business outcomes with our expert SEO services in Ethiopia.
            </p>
            <Link href="/get-a-quote">
              <Button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#0D1B2A] dark:border-gray-600 dark:text-gray-100 dark:hover:bg-gray-700 dark:hover:text-white px-8 py-5">
                Request Order
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* What is SEO Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center text-[#0D1B2A] dark:text-white">
              What is SEO?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              SEO stands for Search Engine Optimization. It's the practice of optimizing your website to increase its visibility when people search for products or services related to your business on search engines like Google, Bing, and others.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              The better visibility your pages have in search results, the more likely you are to garner attention and attract prospective and existing customers to your business. In today's digital landscape, SEO is a fundamental marketing strategy for businesses of all sizes.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-100 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#0D1B2A] dark:text-white">Our SEO Services</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col items-center text-center p-8 bg-white dark:bg-gray-900 rounded-lg shadow-md">
              <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
                <Search className="w-10 h-10 text-[#0D1B2A] dark:text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-[#0D1B2A] dark:text-white">On-Page SEO</h3>
              <p className="text-gray-600 dark:text-gray-300">
                We optimize individual pages on your website to rank higher and earn more relevant traffic in search engines. This includes optimizing content, HTML source code, meta tags, images, and internal linking structure.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-8 bg-white dark:bg-gray-900 rounded-lg shadow-md">
              <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
                <BarChart className="w-10 h-10 text-[#0D1B2A] dark:text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-[#0D1B2A] dark:text-white">Off-Page SEO</h3>
              <p className="text-gray-600 dark:text-gray-300">
                We improve your website's reputation and authority through activities outside of your website, such as building high-quality backlinks, social media marketing, and influencer outreach.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-8 bg-white dark:bg-gray-900 rounded-lg shadow-md">
              <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
                <TrendingUp className="w-10 h-10 text-[#0D1B2A] dark:text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-[#0D1B2A] dark:text-white">Technical SEO</h3>
              <p className="text-gray-600 dark:text-gray-300">
                We optimize the technical aspects of your website to improve search engine crawling and indexing. This includes improving site speed, mobile-friendliness, site architecture, and fixing technical issues.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-8 bg-white dark:bg-gray-900 rounded-lg shadow-md">
              <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
                <Target className="w-10 h-10 text-[#0D1B2A] dark:text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-[#0D1B2A] dark:text-white">Local SEO</h3>
              <p className="text-gray-600 dark:text-gray-300">
                We help your business appear in local search results, Google Maps, and directory listings. This is especially important for businesses that serve specific geographical areas in Ethiopia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits of SEO Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center text-[#0D1B2A] dark:text-white">
            Benefits of SEO for Your Business
          </h2>

          <div className="max-w-3xl mx-auto space-y-8">
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A] dark:text-white">
                Increased Organic Traffic
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                SEO helps you rank higher in search engine results, which means more people will find and visit your website. This increased visibility leads to more organic (non-paid) traffic to your site.
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A] dark:text-white">
                Better User Experience
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                SEO isn't just about search engines—it's also about improving your website for your visitors. A well-optimized site tends to load faster, be mobile-friendly, and provide relevant content, all of which contribute to a positive user experience.
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A] dark:text-white">
                Higher Conversion Rates
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                SEO-optimized websites load faster, are easy to navigate, and display well on mobile devices, all of which can help improve conversion rates. Plus, SEO helps attract more qualified traffic—people who are actually interested in what you offer.
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A] dark:text-white">
                Long-Term Strategy
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                While paid advertising stops generating traffic the moment you stop paying, SEO continues to deliver results over time. With consistent effort, the results from SEO can last for years, making it a sound long-term investment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center text-[#0D1B2A] dark:text-white">
              Why Choose Nexovate Solution for SEO Services in Ethiopia?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 text-center">
              We provide tailored SEO solutions that match the unique needs and challenges of businesses in Ethiopia.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-[#0D1B2A] dark:bg-blue-600 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-white font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A] dark:text-white">
                    Local Expertise
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    We understand the Ethiopian market and can optimize your website for local search, helping you reach your target audience more effectively.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-[#0D1B2A] dark:bg-blue-600 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-white font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A] dark:text-white">
                    Transparent Reporting
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    We provide regular, detailed reports on your SEO progress, showing you exactly how our strategies are impacting your online visibility and business growth.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-[#0D1B2A] dark:bg-blue-600 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-white font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A] dark:text-white">
                    Ethical Practices
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    We only use white-hat SEO techniques that adhere to search engine guidelines, ensuring sustainable, long-term results for your business.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-[#0D1B2A] dark:bg-blue-600 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-white font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-[#0D1B2A] dark:text-white">
                    Comprehensive Approach
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    We don't just focus on one aspect of SEO—we provide a comprehensive approach that includes on-page, off-page, technical, and local SEO to maximize your online presence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-[#0D1B2A] dark:text-white">Ready to Improve Your Search Rankings?</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Get in touch with our SEO experts today
          </p>

          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300 mb-8">
            Partner with <strong>Nexovate Solution</strong> for expert SEO services in Ethiopia. Our team of skilled professionals will help you climb search engine rankings and attract more qualified traffic to your website.
          </p>

          <div className="flex justify-center space-x-4">
            <Link
              href="/contact"
              className="bg-[#0D1B2A] text-white px-6 py-3 rounded-md hover:bg-opacity-90 transition-colors"
            >
              Contact Us
            </Link>
            <Link
              href="/get-a-quote"
              className="bg-white dark:bg-gray-800 text-[#0D1B2A] dark:text-white border border-[#0D1B2A] dark:border-gray-600 px-6 py-3 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Request Order
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
