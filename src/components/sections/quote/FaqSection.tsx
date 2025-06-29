'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqData = [
  {
    question: 'How long does it take to receive a quote?',
    answer:
      'Our team typically responds with a preliminary quote within 1-2 business days. More complex projects may require a follow-up call to discuss details before we can provide an accurate estimate.',
  },
  {
    question: 'What information should I include in my project description?',
    answer:
      'The more details, the better! Please include your project goals, target audience, key features, any existing materials (like branding guidelines or wireframes), and your estimated timeline and budget.',
  },
  {
    question: 'Is the quote binding?',
    answer:
      'The initial quote is an estimate based on the information you provide. The final price may be adjusted after a detailed discovery and scope definition phase. We are always transparent about any potential changes.',
  },
  {
    question: 'What happens after I submit the form?',
    answer:
      'You will receive an automated confirmation email. Our team will then review your request, and a relevant expert will reach out to you to discuss the next steps, which may include a discovery call or a detailed proposal.',
  },
];

export function FaqSection() {
  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-primary">
          Frequently Asked Questions
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Have questions? We have answers. If you can\'t find what you\'re looking for, feel free to contact us directly.
        </p>
      </div>
      <div className="mt-12 max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {faqData.map((faq, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
