"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

// Types for calculator
interface WebsiteType {
  name: string;
  price: number;
}

interface PageOption {
  name: string;
  price: number;
}

interface PaymentSystemOption {
  name: string;
  price: number;
}

interface ProServiceOption {
  name: string;
  price: number;
}

// Data for calculator
const websiteTypes: WebsiteType[] = [
  { name: "Basic Company", price: 7000 },
  { name: "E-commerce website", price: 20000 },
  { name: "Real Estate websites", price: 23000 },
  { name: "Listing websites", price: 23000 },
  { name: "Freelance website", price: 27000 },
  { name: "Hospital website", price: 15000 },
  { name: "Online Course website", price: 25000 },
  { name: "News and Articles website", price: 15000 },
  { name: "Hotel website", price: 25000 },
  { name: "Restaurant and Cafe website", price: 18000 },
  { name: "Portfolio website", price: 7000 },
  { name: "Fashion website", price: 10000 },
];

const pageOptions: PageOption[] = [
  { name: "About us", price: 1000 },
  { name: "Contact us", price: 1000 },
  { name: "Services page", price: 1000 },
];

const paymentSystemOptions: PaymentSystemOption[] = [
  { name: "Telebirr Payment", price: 3000 },
  { name: "International Payments", price: 5000 },
];

const proServiceOptions: ProServiceOption[] = [
  { name: "SEO (Search Engine Optimization)", price: 4000 },
  { name: "Google Analytics", price: 3000 },
  { name: "Website Content Creation", price: 4000 },
  { name: "Blog Platform", price: 3000 },
  { name: "Membership", price: 5000 },
  { name: "Booking", price: 6000 },
  { name: "Multi Vendor for E-commerce", price: 8000 },
];

export function PriceCalculator() {
  const [selectedWebsiteType, setSelectedWebsiteType] = useState<WebsiteType>(websiteTypes[0]);
  const [selectedPages, setSelectedPages] = useState<string[]>([]);
  const [additionalPages, setAdditionalPages] = useState<number>(0);
  const [selectedPaymentSystems, setSelectedPaymentSystems] = useState<string[]>([]);
  const [selectedProServices, setSelectedProServices] = useState<string[]>([]);
  const [additionalLanguages, setAdditionalLanguages] = useState<number>(0);
  const [totalPrice, setTotalPrice] = useState<number>(0);

  // Calculate total price
  useEffect(() => {
    let total = selectedWebsiteType.price;

    // Add selected pages
    selectedPages.forEach(pageName => {
      const page = pageOptions.find(p => p.name === pageName);
      if (page) total += page.price;
    });

    // Add additional pages
    total += additionalPages * 1000;

    // Add payment systems
    selectedPaymentSystems.forEach(paymentName => {
      const payment = paymentSystemOptions.find(p => p.name === paymentName);
      if (payment) total += payment.price;
    });

    // Add pro services
    selectedProServices.forEach(serviceName => {
      const service = proServiceOptions.find(s => s.name === serviceName);
      if (service) total += service.price;
    });

    // Add additional languages
    total += additionalLanguages * 5000;

    setTotalPrice(total);
  }, [
    selectedWebsiteType,
    selectedPages,
    additionalPages,
    selectedPaymentSystems,
    selectedProServices,
    additionalLanguages,
  ]);

  const handlePageToggle = (pageName: string) => {
    setSelectedPages(
      selectedPages.includes(pageName)
        ? selectedPages.filter((p) => p !== pageName)
        : [...selectedPages, pageName]
    );
  };

  const handlePaymentSystemToggle = (paymentName: string) => {
    setSelectedPaymentSystems(
      selectedPaymentSystems.includes(paymentName)
        ? selectedPaymentSystems.filter((p) => p !== paymentName)
        : [...selectedPaymentSystems, paymentName]
    );
  };

  const handleProServiceToggle = (serviceName: string) => {
    setSelectedProServices(
      selectedProServices.includes(serviceName)
        ? selectedProServices.filter((s) => s !== serviceName)
        : [...selectedProServices, serviceName]
    );
  };

  return (
    <section id="price-calculator" className="py-12 md:py-20 bg-gray-50 dark:bg-transparent dark:border-t dark:border-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Price Calculator for Website Design in Ethiopia</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mt-4 max-w-3xl mx-auto">
            Get a transparent, instant estimate for your project. Select the features you need to see the price update in real-time.
          </p>
        </div>

        <div className="relative lg:grid lg:grid-cols-3 lg:gap-12">
          <div className="lg:col-span-2 space-y-8">
            {/* Website Type */}
            <Card className="bg-white dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="text-xl">1. Select Your Website Type</CardTitle>
              </CardHeader>
              <CardContent>
                <Select
                  onValueChange={(value) => {
                    const type = websiteTypes.find((t) => t.name === value);
                    if (type) setSelectedWebsiteType(type);
                  }}
                  defaultValue={selectedWebsiteType.name}
                >
                  <SelectTrigger className="w-full text-base py-6">
                    <SelectValue placeholder="Select a website type" />
                  </SelectTrigger>
                  <SelectContent>
                    {websiteTypes.map((type) => (
                      <SelectItem key={type.name} value={type.name}>
                        {type.name} - {type.price.toLocaleString()} Birr
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Additional Features - Accordion */}
            <Card className="bg-white dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="text-xl">2. Choose Additional Features</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="multiple" className="w-full space-y-4">
                  {/* Pages */}
                  <AccordionItem value="pages" className="border dark:border-slate-700 rounded-lg">
                    <AccordionTrigger className="px-4 text-lg">Pages</AccordionTrigger>
                    <AccordionContent className="p-4 space-y-4">
                      <div className="space-y-2">
                        {pageOptions.map((page) => (
                          <div key={page.name} className="flex items-center space-x-2">
                            <Checkbox
                              id={page.name}
                              checked={selectedPages.includes(page.name)}
                              onCheckedChange={() => handlePageToggle(page.name)}
                            />
                            <Label htmlFor={page.name} className="flex-grow">
                              {page.name}
                            </Label>
                            <span className="text-slate-500 dark:text-slate-400">{page.price.toLocaleString()} Birr</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-4 border-t dark:border-slate-700">
                        <Label htmlFor="additional-pages">Additional Custom Pages</Label>
                        <Input
                          id="additional-pages"
                          type="number"
                          min="0"
                          value={additionalPages}
                          onChange={(e) => setAdditionalPages(Number(e.target.value))}
                          className="mt-2"
                          placeholder="e.g., 3"
                        />
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Payment Systems */}
                  <AccordionItem value="payment" className="border dark:border-slate-700 rounded-lg">
                    <AccordionTrigger className="px-4 text-lg">Payment Systems</AccordionTrigger>
                    <AccordionContent className="p-4 space-y-2">
                      {paymentSystemOptions.map((payment) => (
                        <div key={payment.name} className="flex items-center space-x-2">
                          <Checkbox
                            id={payment.name}
                            checked={selectedPaymentSystems.includes(payment.name)}
                            onCheckedChange={() => handlePaymentSystemToggle(payment.name)}
                          />
                          <Label htmlFor={payment.name} className="flex-grow">
                            {payment.name}
                          </Label>
                          <span className="text-slate-500 dark:text-slate-400">{payment.price.toLocaleString()} Birr</span>
                        </div>
                      ))}
                    </AccordionContent>
                  </AccordionItem>

                  {/* Pro Services */}
                  <AccordionItem value="pro-services" className="border dark:border-slate-700 rounded-lg">
                    <AccordionTrigger className="px-4 text-lg">Pro Services</AccordionTrigger>
                    <AccordionContent className="p-4 space-y-2">
                      {proServiceOptions.map((service) => (
                        <div key={service.name} className="flex items-center space-x-2">
                          <Checkbox
                            id={service.name}
                            checked={selectedProServices.includes(service.name)}
                            onCheckedChange={() => handleProServiceToggle(service.name)}
                          />
                          <Label htmlFor={service.name} className="flex-grow">
                            {service.name}
                          </Label>
                          <span className="text-slate-500 dark:text-slate-400">{service.price.toLocaleString()} Birr</span>
                        </div>
                      ))}
                    </AccordionContent>
                  </AccordionItem>

                  {/* Languages */}
                  <AccordionItem value="languages" className="border dark:border-slate-700 rounded-lg">
                    <AccordionTrigger className="px-4 text-lg">Multi-Language Support</AccordionTrigger>
                    <AccordionContent className="p-4">
                      <Label htmlFor="additional-languages">Additional Languages (e.g., Amharic, Oromo)</Label>
                      <Input
                        id="additional-languages"
                        type="number"
                        min="0"
                        value={additionalLanguages}
                        onChange={(e) => setAdditionalLanguages(Number(e.target.value))}
                        className="mt-2"
                        placeholder="e.g., 2"
                      />
                       <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">5,000 Birr per language</p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <div className="lg:sticky top-24">
              <Card className="bg-white dark:bg-slate-800 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-center">Your Estimated Price</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {/* Base Price */}
                    <div className="flex justify-between font-medium">
                      <span>{selectedWebsiteType.name}</span>
                      <span>{selectedWebsiteType.price.toLocaleString()} Birr</span>
                    </div>

                    {/* Selected Pages */}
                    {selectedPages.length > 0 && (
                      <div className="pl-4 border-l-2 border-slate-200 dark:border-slate-700">
                        <div className="flex justify-between font-medium"><span>Pages</span><span>{selectedPages.reduce((acc, pageName) => acc + (pageOptions.find(p => p.name === pageName)?.price || 0), 0).toLocaleString()} Birr</span></div>
                        {selectedPages.map(pageName => (
                          <div key={pageName} className="flex justify-between text-slate-500 dark:text-slate-400">
                            <span>{pageName}</span>
                            <span>{pageOptions.find(p => p.name === pageName)?.price.toLocaleString()} Birr</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Additional Pages */}
                    {additionalPages > 0 && (
                      <div className="flex justify-between">
                        <span>{additionalPages} Additional Page(s)</span>
                        <span>{(additionalPages * 1000).toLocaleString()} Birr</span>
                      </div>
                    )}

                    {/* Payment Systems */}
                    {selectedPaymentSystems.length > 0 && (
                       <div className="pl-4 border-l-2 border-slate-200 dark:border-slate-700">
                        <div className="flex justify-between font-medium"><span>Payment Systems</span><span>{selectedPaymentSystems.reduce((acc, paymentName) => acc + (paymentSystemOptions.find(p => p.name === paymentName)?.price || 0), 0).toLocaleString()} Birr</span></div>
                        {selectedPaymentSystems.map(paymentName => (
                          <div key={paymentName} className="flex justify-between text-slate-500 dark:text-slate-400">
                            <span>{paymentName}</span>
                            <span>{paymentSystemOptions.find(p => p.name === paymentName)?.price.toLocaleString()} Birr</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Pro Services */}
                    {selectedProServices.length > 0 && (
                      <div className="pl-4 border-l-2 border-slate-200 dark:border-slate-700">
                        <div className="flex justify-between font-medium"><span>Pro Services</span><span>{selectedProServices.reduce((acc, serviceName) => acc + (proServiceOptions.find(s => s.name === serviceName)?.price || 0), 0).toLocaleString()} Birr</span></div>
                        {selectedProServices.map(serviceName => (
                          <div key={serviceName} className="flex justify-between text-slate-500 dark:text-slate-400">
                            <span>{serviceName}</span>
                            <span>{proServiceOptions.find(s => s.name === serviceName)?.price.toLocaleString()} Birr</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Additional Languages */}
                    {additionalLanguages > 0 && (
                      <div className="flex justify-between">
                        <span>{additionalLanguages} Additional Language(s)</span>
                        <span>{(additionalLanguages * 5000).toLocaleString()} Birr</span>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-gray-200 dark:border-slate-700 pt-4 mt-4">
                    <div className="flex justify-between items-center text-2xl font-bold">
                      <span>Total</span>
                      <span className="text-blue-600 dark:text-blue-400">{totalPrice.toLocaleString()} Birr</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
