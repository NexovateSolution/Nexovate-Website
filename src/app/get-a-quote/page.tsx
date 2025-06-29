import type { Metadata } from 'next';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { FaqSection } from '@/components/sections/quote/FaqSection';

export const metadata: Metadata = {
  title: 'Request Order | Nexovate Solution',
  description: 'Request a personalized quote for our web development, design, and digital marketing services. Fill out our form to get started.',
};

export default function GetAQuotePage() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-black text-white py-20 px-4 text-center shadow-xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Get a Personalized Quote</h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-slate-300">
          Ready to start your next project with us? Fill out the form below, and one of our experts will get back to you shortly with a customized quote.
        </p>
      </div>

      {/* Form Section */}
      <div className="bg-background text-foreground">
        <div className="container mx-auto px-4 py-16 sm:py-24">
          <div className="max-w-3xl mx-auto">
            <QuoteForm />
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4">
          <FaqSection />
        </div>
      </div>
    </>
  );
}
