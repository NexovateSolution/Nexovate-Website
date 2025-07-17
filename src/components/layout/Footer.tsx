import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Send,
  Youtube,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Custom TikTok Icon
const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.03-4.83-.95-6.46-2.9-1.6-1.92-2.3-4.41-2.06-6.81.22-2.23 1.12-4.28 2.58-5.82 1.58-1.66 3.74-2.64 5.96-2.64.09 1.52.02 3.04.02 4.56-.8.01-1.59.02-2.38.02-.38 0-.77.04-1.15.08-.49.06-.97.2-1.42.41-.64.31-1.22.73-1.69 1.25-.47.52-.88 1.13-1.19 1.79-.24.51-.41 1.06-.52 1.61-.12.6-.18 1.2-.18 1.8.01.32.02.63.05.95.06.54.2 1.08.41 1.59.32.77.8 1.47 1.42 2.04.62.57 1.33.97 2.1 1.21.77.24 1.57.33 2.36.29.79-.04 1.57-.21 2.3-.51.65-.26 1.26-.63 1.8-1.08.54-.45.98-.98 1.34-1.56.31-.5.54-1.05.69-1.62.15-.57.22-1.15.22-1.72V.02z" />
  </svg>
);

// Custom Reddit Icon
const RedditIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M12,0C5.373,0,0,5.373,0,12c0,6.627,5.373,12,12,12s12-5.373,12-12C24,5.373,18.627,0,12,0z M12,21.818 c-5.417,0-9.818-4.401-9.818-9.818S6.583,2.182,12,2.182s9.818,4.401,9.818,9.818S17.417,21.818,12,21.818z M16.364,11.364 c0,0.828-0.672,1.5-1.5,1.5s-1.5-0.672-1.5-1.5c0-0.828,0.672-1.5,1.5-1.5S16.364,10.536,16.364,11.364z M7.636,11.364 c0,0.828,0.672,1.5,1.5,1.5s1.5-0.672,1.5-1.5c0-0.828-0.672-1.5-1.5-1.5S7.636,10.536,7.636,11.364z M12,15.273 c-2.209,0-4,1.791-4,4c0,0.552,0.448,1,1,1h6c0.552,0,1-0.448,1-1C16,17.064,14.209,15.273,12,15.273z" />
  </svg>
);

export function Footer() {
  const services = [
    { name: "Website Design and Hosting", href: "/website-design-and-hosting" },
    { name: "SEO (Search Engine Optimization)", href: "/seo-services-in-ethiopia" },
    { name: "Mobile App Development", href: "/app-development" },
    { name: "Graphics Designing", href: "/graphics-designing" },
    { name: "Social Media Management", href: "/social-media-management" },
    { name: "Photography and Videography", href: "/photography-and-videography" },
  ];

  const companyLinks = [
    { name: "About Us", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
    { name: "Request Order", href: "/get-a-quote" },
  ];

  const socialLinksRow1 = [
    { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/profile.php?id=61566272570278" },
    { name: "Twitter", icon: Twitter, href: "https://x.com/Nexovate1?t=pVAvXL9jHHhTJ86AoBmxOw&s=09" },
    { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/nexovatesolution?igsh=eWppMHM1YmtvdDZw" },
    { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/nexovate-solution-075aa6371?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
    { name: "Telegram", icon: Send, href: "https://t.me/nexovate_solutions" },
  ];

  const socialLinksRow2 = [
    { name: "Github", icon: Github, href: "https://github.com/NexovateSolution" },
    { name: "Reddit", icon: RedditIcon, href: "https://www.reddit.com/u/Nexovate-Solution/s/hwaUphOCi9" },
    { name: "TikTok", icon: TikTokIcon, href: "https://www.tiktok.com/@nexovatesolution?_t=ZM-8xYAnxLTAAg&_r=1" },
    { name: "YouTube", icon: Youtube, href: "https://youtube.com/@nexovate-v4p?si=b1RMEHoi0RDZZSOv" },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Company Info */}
          <div className="space-y-4 md:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <Image
                src="/Nexovate-logo.png"
                alt="Nexovate Solution Logo"
                width={60}
                height={60}
              />
              <span className="text-2xl font-bold text-white">Nexovate</span>
            </Link>
            <p className="text-sm">
              Empowering Ethiopian businesses with cutting-edge technology and digital solutions.
            </p> 
            <div className="pt-2 space-y-3">
              <div className="flex space-x-3">
                {socialLinksRow1.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <social.icon className="h-6 w-6" />
                    <span className="sr-only">{social.name}</span>
                  </Link>
                ))}
              </div>
              <div className="flex space-x-3">
                {socialLinksRow2.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <social.icon className="h-6 w-6" />
                    <span className="sr-only">{social.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Our Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Our Services</h3>
            <ul className="space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.name}>
                  <Link href={service.href} className="hover:text-white transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Company</h3>
            <ul className="space-y-2 text-sm">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Get in Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <span className="font-semibold text-white">A:</span>
                <span>Lideta, Addis Ababa, Ethiopia</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="font-semibold text-white">P:</span>
                <div className="flex flex-col space-y-1">
                  <Link href="tel:+251941974737" className="hover:text-white transition-colors">
                    +251 941 974 737
                  </Link>
                  <Link href="tel:+251909271200" className="hover:text-white transition-colors">
                    +251 909 271 200
                  </Link>
                  <Link href="tel:+251977398592" className="hover:text-white transition-colors">
                    +251 977 398 592
                  </Link>
                  <Link href="tel:+251946423229" className="hover:text-white transition-colors">
                    +251 946 423 229
                  </Link>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <span className="font-semibold text-white">E:</span>
                <Link href="mailto:nexovatesolution@gmail.com" className="hover:text-white transition-colors">
                  nexovatesolution@gmail.com
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center text-sm">
          <p className="text-slate-400">
            &copy; {new Date().getFullYear()} Nexovate Solution. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}