// src/components/sections/about/OurExpertiseSection.tsx
import React from "react";
import { Zap, Smartphone, Code, Users, Palette } from "lucide-react"; // Example icons

const expertiseAreas = [
  {
    icon: <Code size={32} className="mb-4 text-blue-500 dark:text-blue-400" />,
    title: "Software Development",
    description: "Crafting robust and scalable software solutions tailored to your business needs.",
  },
  {
    icon: <Smartphone size={32} className="mb-4 text-green-500 dark:text-green-400" />,
    title: "Mobile App Development",
    description: "Building intuitive and high-performance mobile applications for iOS and Android.",
  },
  {
    icon: <Zap size={32} className="mb-4 text-purple-500 dark:text-purple-400" />,
    title: "Website Design & Development",
    description: "Creating visually stunning and user-friendly websites that convert visitors into customers.",
  },
  {
    icon: <Users size={32} className="mb-4 text-red-500 dark:text-red-400" />,
    title: "Project Management",
    description: "Ensuring your projects are delivered on time and within budget, with clear communication.",
  },
  {
    icon: <Palette size={32} className="mb-4 text-yellow-500 dark:text-yellow-400" />,
    title: "Graphics & Visual Design",
    description: "Designing compelling visuals, from logos to complete brand identities and marketing materials.",
  },
];

export function OurExpertiseSection() {
  return (
    <section className="py-16 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white">
            Our Core Expertise
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mt-2 max-w-2xl mx-auto">
            We leverage a diverse set of skills to bring your digital visions to life.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertiseAreas.map((item, index) => (
            <div
              key={index}
              className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 text-center transform hover:-translate-y-1"
            >
              {item.icon}
              <h3 className="text-xl font-semibold mb-2 text-slate-700 dark:text-white">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
