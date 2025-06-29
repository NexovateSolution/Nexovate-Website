// src/components/sections/about/OurTeamSection.tsx
import React from "react";
import Image from "next/image";
import { Users, Lightbulb, BarChart2, Palette, Smartphone, Search, Megaphone } from "lucide-react"; // Example icons

export function OurTeamSection() {
  return (
    <section className="py-16 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-6">
              Our Dedicated Team
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
              At Nexovate Solution, our strength lies in our diverse and passionate team of professionals. We are a collective of creative designers, skilled developers, strategic marketers, and meticulous project managers, all committed to bringing your digital ambitions to life.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Together, we specialize in crafting bespoke solutions across{" "}
              <span className="font-semibold text-blue-600 dark:text-blue-400">website design and hosting</span>,
              cutting-edge <span className="font-semibold text-green-600 dark:text-green-400">mobile app development</span>,
              impactful <span className="font-semibold text-purple-600 dark:text-purple-400">SEO strategies</span>,
              captivating <span className="font-semibold text-yellow-500 dark:text-yellow-400">graphics design</span>,
              engaging <span className="font-semibold text-pink-500 dark:text-pink-400">social media management</span>,
              and results-driven <span className="font-semibold text-red-500 dark:text-red-400">paid advertising campaigns</span>.
              Our collaborative approach ensures that every project benefits from our shared expertise and unwavering dedication to excellence.
            </p>
          </div>
          <div className="lg:w-1/2 flex flex-col items-center justify-center p-8 bg-slate-50 dark:bg-slate-800 rounded-lg shadow-xl mt-8 lg:mt-0">
            <div className="relative w-32 h-32 md:w-40 md:h-40 mb-6">
              <Image
                src="/logo .png" // Assuming logo is in public folder and named "logo .png"
                alt="Nexovate Solution Logo"
                layout="fill"
                objectFit="contain" // Use 'contain' if the logo isn't square or to prevent cropping
              />
            </div>
            <h3 className="text-2xl font-semibold text-slate-700 dark:text-white mb-2">Nexovate Solution</h3>
            <p className="text-gray-600 dark:text-gray-400 text-center italic">
              Innovate. Create. Elevate.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4 text-blue-600 dark:text-blue-400">
                <Users title="Team Collaboration" size={28}/>
                <Lightbulb title="Innovative Ideas" size={28}/>
                <BarChart2 title="Strategic Growth" size={28}/>
                <Palette title="Creative Design" size={28} />
                <Smartphone title="Mobile Solutions" size={28} />
                <Search title="SEO & Discovery" size={28} />
                <Megaphone title="Effective Marketing" size={28} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
