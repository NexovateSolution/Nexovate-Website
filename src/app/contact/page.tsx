import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaTelegram,
  FaGithub,
  FaReddit,
  FaTiktok,
  FaYoutube
} from 'react-icons/fa';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ContactForm from '@/components/forms/ContactForm';

export const metadata: Metadata = {
  title: "Contact Us - Request Order or Ask a Question",
  description: "Contact Nexovate Solution in Addis Ababa, Ethiopia. Reach out for a free consultation on web design, app development, SEO, and more. Call us or fill out our contact form today.",
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  const socialLinks = [
    { name: "Facebook", icon: FaFacebook, href: "https://www.facebook.com/profile.php?id=61566272570278" },
    { name: "Twitter", icon: FaTwitter, href: "https://x.com/Nexovate1?t=pVAvXL9jHHhTJ86AoBmxOw&s=09" },
    { name: "Instagram", icon: FaInstagram, href: "https://www.instagram.com/nexovatesolution?igsh=eWppMHM1YmtvdDZw" },
    { name: "LinkedIn", icon: FaLinkedin, href: "https://www.linkedin.com/in/nexovate-solution-075aa6371?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
    { name: "Telegram", icon: FaTelegram, href: "https://t.me/nexovate_solutions" },
    { name: "Github", icon: FaGithub, href: "https://github.com/NexovateSolution" },
    { name: "Reddit", icon: FaReddit, href: "https://www.reddit.com/u/Nexovate-Solution/s/hwaUphOCi9" },
    { name: "TikTok", icon: FaTiktok, href: "https://www.tiktok.com/@nexovatesolution?_t=ZM-8xYAnxLTAAg&_r=1" },
    { name: "YouTube", icon: FaYoutube, href: "https://youtube.com/@nexovate-v4p?si=b1RMEHoi0RDZZSOv" },
  ];

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-800 via-slate-900 to-black text-white py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Get in Touch</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-slate-300">
            We're here to help and answer any question you might have. We look forward to hearing from you.
          </p>
        </div>
      </section>

      {/* Contact Form and Details Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Contact Information */}
            <div className="bg-card p-8 rounded-lg shadow-lg">
              <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
              <p className="text-muted-foreground mb-8">
                Fill up the form and our team will get back to you within 24 hours. Or, reach out to us directly through one of the channels below.
              </p>
              <div className="space-y-6">
                <div className="flex items-start">
                  <Phone className="w-6 h-6 mr-4 mt-1 text-primary" />
                  <div className="flex flex-col space-y-1">
                    <Link href="tel:+251941974737" className="text-lg hover:text-primary transition-colors">+251 941 974 737</Link>
                    <Link href="tel:+251909271200" className="text-lg hover:text-primary transition-colors">+251 909 271 200</Link>
                    <Link href="tel:+251977398592" className="text-lg hover:text-primary transition-colors">+251 977 398 592</Link>
                    <Link href="tel:+251946423229" className="text-lg hover:text-primary transition-colors">+251 946 423 229</Link>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="w-6 h-6 mr-4 mt-1 text-primary" />
                  <Link href="mailto:nexovatesolution@gmail.com" className="text-lg hover:text-primary transition-colors">nexovatesolution@gmail.com</Link>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 mr-4 mt-1 text-primary" />
                  <span className="text-lg">Lideta, Addis Ababa, Ethiopia</span>
                </div>
              </div>

              {/* Follow Us Section */}
              <div className="pt-6 border-t border-border mt-8">
                <h3 className="text-xl font-semibold mb-4 text-foreground">Follow Us</h3>
                <div className="flex flex-wrap items-center gap-5">
                  {socialLinks.map((social) => (
                    <Link
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label={social.name}
                    >
                      <social.icon className="h-6 w-6" />
                    </Link>
                  ))
                  }
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <ContactForm />

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground mb-12">
              Have questions? We've got answers. If you can't find what you're looking for, feel free to contact us directly.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>What kind of services does Nexovate Solution offer?</AccordionTrigger>
                <AccordionContent>
                  We offer a wide range of digital services including website design and hosting, mobile app development, SEO, graphics design, social media management, and professional photography/videography. Our goal is to be your one-stop-shop for digital excellence.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>How long does it take to build a website?</AccordionTrigger>
                <AccordionContent>
                  The timeline for a website project varies depending on its complexity, features, and the amount of content. A typical small business website takes about 4-6 weeks from start to finish. We'll provide a detailed project timeline after our initial consultation.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Do you provide support after the project is completed?</AccordionTrigger>
                <AccordionContent>
                  Yes, absolutely! We offer various maintenance and support packages to ensure your website or application remains up-to-date, secure, and running smoothly. We believe in building long-term partnerships with our clients.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>How do I get started?</AccordionTrigger>
                <AccordionContent>
                  Getting started is easy! Simply fill out the contact form above with your project details, or give us a call. We'll schedule a free, no-obligation consultation to discuss your needs and how we can help you achieve your goals.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}
