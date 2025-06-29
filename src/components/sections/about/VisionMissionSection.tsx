// src/components/sections/about/VisionMissionSection.tsx
import React from "react";
import { Eye, Target } from "lucide-react"; // Example icons

export function VisionMissionSection() {
  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-lg shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-center text-blue-600 dark:text-blue-400 mb-4">
              <Eye size={40} className="mr-4 flex-shrink-0" />
              <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Our Vision</h2>
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Our team is dedicated to delivering innovative, cost-effective, and timely solutions that drive the growth of small and medium-sized businesses in Ethiopia. By providing high-quality & professional work managed by mature processes, we help forward-thinking companies achieve and surpass their business goals.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-lg shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-center text-green-600 dark:text-green-400 mb-4">
              <Target size={40} className="mr-4 flex-shrink-0" />
              <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Our Mission</h2>
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              To deliver high-end and professional technology to our invaluable clients, empowering their businesses. Nexovate Solution is sincerely committed to working hard to achieve profit-oriented results for our clients throughout Ethiopia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
