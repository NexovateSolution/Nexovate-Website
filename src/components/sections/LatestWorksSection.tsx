"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";

// Sample portfolio data
const portfolioItems = [
  {
    id: 1,
    title: "Dani Juice Bar Website",
    category: "BAR AND RESTURANT WEBSITE",
    description: "A stunning website for a local juice bar, showcasing their fresh products and vibrant brand.",
    image: "/asset/Dani juice Screenshot.jpg",
    link: "#",
    type: "image",
  },
  {
    id: 2,
    title: "Hotel Booking Website",
    category: "HOTEL WEBSITE",
    description: "A comprehensive booking platform for a hotel, featuring room previews, availability, and online reservations.",
    image: "/asset/Hotel-website Screenshot.jpg",
    link: "#",
    type: "image",
  },
  {
    id: 3,
    title: "Real-time AI Chatbot",
    category: "CHATBOT",
    description: "An intelligent, real-time chatbot integrated into a customer service platform to provide instant support.",
    image: "/asset/Real-time chatbot Screenshot2.jpg",
    link: "#",
    type: "image",
  },
  {
    id: 4,
    title: "Binu Photography",
    category: "PHOTOGRAPHY",
    description: "Professional photography services to capture stunning visuals for personal and business use.",
    image: "/asset/Binu photography Screenshot.jpg",
    link: "#",
    type: "image",
  },
  {
    id: 5,
    title: "Promotional Video",
    category: "VIDEO PRODUCTION",
    description: "An engaging promotional video showcasing our client's services and brand story.",
    videoUrl: "https://www.youtube.com/embed/ljX73VfbMW8",
    link: "https://youtu.be/ljX73VfbMW8",
    type: "video",
  },
];

export function LatestWorksSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on("select", onSelect);

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <section className="py-12 md:py-20 bg-gradient-to-r from-slate-900 via-slate-800 to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Our Latest Works
          </h2>
          <p className="text-lg text-slate-300 mt-4 max-w-3xl mx-auto">
            Check out some of the recent projects we've delivered to our clients.
          </p>
        </div>

        <div className="relative">
          <Carousel setApi={setApi} opts={{ loop: true }} className="w-full">
            <CarouselContent>
              {portfolioItems.map((item) => (
                <CarouselItem key={item.id}>
                  <div className="flex flex-col lg:flex-row items-center gap-8 p-1">
                    <div className="w-full lg:w-1/2 lg:order-last">
                      <div className="relative aspect-video w-full overflow-hidden rounded-lg shadow-2xl bg-black">
                        {item.type === 'video' ? (
                          <iframe
                            src={item.videoUrl}
                            title={item.title}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute top-0 left-0 w-full h-full"
                          ></iframe>
                        ) : (
                          <Image
                            src={item.image!}
                            alt={item.title}
                            layout="fill"
                            objectFit="cover"
                            className="transition-transform duration-300 ease-in-out hover:scale-105"
                          />
                        )}
                      </div>
                    </div>
                    <div className="w-full lg:w-1/2">
                      <div className="p-6 rounded-lg text-center lg:text-left">
                        <div className="text-blue-600 dark:text-blue-400 uppercase text-sm font-medium mb-2 tracking-widest">
                          {item.category}
                        </div>
                        <h3 className="text-3xl font-bold mb-4 text-slate-200 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="text-slate-400 dark:text-slate-300 mb-6 leading-relaxed">
                          {item.description}
                        </p>
                        {item.type === 'video' && (
                          <Button asChild className="bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
                            <Link href={item.link} target="_blank" rel="noopener noreferrer">
                              Watch on YouTube
                            </Link>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex h-12 w-12 bg-slate-800/50 dark:bg-slate-800 border-slate-700 dark:border-slate-700 text-white dark:text-white hover:bg-slate-700" />
            <CarouselNext className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex h-12 w-12 bg-slate-800/50 dark:bg-slate-800 border-slate-700 dark:border-slate-700 text-white dark:text-white hover:bg-slate-700" />
          </Carousel>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`h-3 w-3 rounded-full transition-colors duration-300 ${
                current === index ? "bg-blue-500" : "bg-gray-600 dark:bg-slate-600"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
