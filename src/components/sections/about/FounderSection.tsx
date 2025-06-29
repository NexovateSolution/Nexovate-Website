// src/components/sections/about/FounderSection.tsx
import React from "react";
import Image from "next/image";
import { Linkedin, Twitter, Instagram } from "lucide-react"; // Example social icons

// Props for the component - replace with actual data
interface FounderSectionProps {
  name?: string;
  title?: string;
  bio?: string;
  aim?: string;
  imageUrl?: string;
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
  };
}

export function FounderSection({
  name = "Founder's Name", // Placeholder
  title = "CEO & Lead Innovator", // Placeholder
  bio = "A passionate technologist and visionary leader dedicated to driving innovation and delivering exceptional value to clients. With years of experience in the tech industry, [Founder's Name] established Nexovate Solution to empower businesses in Ethiopia through cutting-edge digital solutions.", // Placeholder
  aim = "To be a catalyst for digital transformation in Ethiopia, helping businesses leverage technology to achieve unprecedented growth and success. My commitment is to build lasting partnerships and deliver solutions that not only meet but exceed expectations.", // Placeholder
  imageUrl = "/images/placeholder-founder.jpg", // Placeholder - ensure this image exists in public/images or provide a URL
  socialLinks = {
    linkedin: "#", // Placeholder
    twitter: "#",   // Placeholder
    // instagram: "#", // Example: Add if needed
  }
}: FounderSectionProps) {
  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white">
            Meet Our Founder
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mt-2 max-w-2xl mx-auto">
            The driving force behind Nexovate Solution's vision and success.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-start bg-white dark:bg-slate-700 shadow-xl rounded-lg p-8 md:p-12 gap-8 md:gap-12">
          <div className="md:w-1/3 text-center md:text-left flex flex-col items-center md:items-start">
            <div className="relative w-48 h-48 md:w-60 md:h-60 mx-auto md:mx-0 rounded-full overflow-hidden shadow-lg border-4 border-blue-500 dark:border-blue-400 mb-6">
              <Image
                src={imageUrl}
                alt={name || "Founder"}
                layout="fill"
                objectFit="cover"
                className="rounded-full"
              />
            </div>
            <h3 className="text-2xl font-bold mb-1 text-slate-800 dark:text-white text-center md:text-left w-full">{name}</h3>
            <p className="text-blue-600 dark:text-blue-400 font-medium mb-4 text-center md:text-left w-full">{title}</p>
            {socialLinks && (
              <div className="flex justify-center md:justify-start space-x-4 w-full">
                {socialLinks.linkedin && socialLinks.linkedin !== "#" && (
                  <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${name} LinkedIn Profile`} className="text-gray-500 hover:text-blue-700 dark:text-gray-400 dark:hover:text-blue-500 transition-colors">
                    <Linkedin size={24} />
                  </a>
                )}
                {socialLinks.twitter && socialLinks.twitter !== "#" && (
                  <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label={`${name} Twitter Profile`} className="text-gray-500 hover:text-sky-500 dark:text-gray-400 dark:hover:text-sky-400 transition-colors">
                    <Twitter size={24} />
                  </a>
                )}
                {socialLinks.instagram && socialLinks.instagram !== "#" && (
                  <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${name} Instagram Profile`} className="text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-500 transition-colors">
                    <Instagram size={24} />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="md:w-2/3 text-center md:text-left mt-8 md:mt-0">
            <h4 className="text-xl font-semibold mb-3 text-slate-700 dark:text-white">About {name}</h4>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              {bio?.replace("[Founder's Name]", name || "Our Founder")}
            </p>
            <h4 className="text-xl font-semibold mb-3 text-slate-700 dark:text-white">Our Aim</h4>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {aim}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
