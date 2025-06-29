"use client";

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { User, Mail, BookText, MessageSquare, Phone } from 'lucide-react';
import PhoneInput, { getCountryCallingCode, Country } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

// Custom flag component using GitHub's country-flag-icons repository
const CountryFlag = ({ country }: { country: Country }) => {
  if (!country) return null;
  
  return (
    <img
      src={`https://cdn.jsdelivr.net/gh/lipis/flag-icons/flags/4x3/${country.toLowerCase()}.svg`}
      alt={`${country} flag`}
      style={{
        width: '24px',
        height: '16px',
        objectFit: 'cover',
        borderRadius: '1px',
        display: 'block'
      }}
    />
  );
};

// Define the prop types for the custom country option component
interface CountryOptionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  country: string;
  label: string;
  countryOptionComponent?: React.ElementType;
}

// A custom component to render each country option in the dropdown
const CountryOption = (props: CountryOptionProps) => {
  const { country, label, ...rest } = props;
  // The library passes this prop down, but it's not a valid HTML attribute.
  // We must delete it from the 'rest' object before spreading it onto the button.
  delete rest.countryOptionComponent;
  
  return (
    <button
      {...rest}
      type="button"
      className="flex items-center w-full text-left p-2 hover:bg-muted rounded-md"
    >
      <span className="w-6 h-4 mr-3 flex items-center justify-center">
        {country && <CountryFlag country={country} />}
      </span>
      <span className="flex-grow">{label}</span>
      {country && (
        <span className="text-muted-foreground text-sm">
          +{getCountryCallingCode(country)}
        </span>
      )}
    </button>
  );
};

export default function ContactForm() {
  const [phone, setPhone] = useState<string | undefined>();
  const [status, setStatus] = useState('');

  // Force a re-render after component mount to ensure all styles are applied
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('Submitting...');
    const formData = new FormData(event.currentTarget);
    formData.set('phone', phone || '');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        setStatus('Your message has been sent successfully!');
        (event.target as HTMLFormElement).reset();
        setPhone(undefined);
      } else {
        setStatus(`Failed to send message. ${result.error}`);
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('Error: Could not send message.');
    }
  };

  return (
    <div className="bg-card p-6 sm:p-8 rounded-lg shadow-lg border border-border">
      <h2 className="text-3xl font-bold mb-6">Send us a Message</h2>
      
      {/* These styles override any conflicting styles */}
      <style jsx global>{`
        .PhoneInput {
          display: flex;
          align-items: center;
        }
        
        .PhoneInputCountryIcon {
          width: 24px;
          height: 16px;
          border-radius: 1px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: visible;
          margin-right: 8px;
        }
        
        .PhoneInputCountryIcon--border {
          /* Remove default box shadow that might be causing issues */
          box-shadow: none !important;
          background-color: transparent !important;
        }
      `}</style>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input name="fullName" type="text" placeholder="Full Name" className="pl-10" required />
        </div>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input name="email" type="email" placeholder="Email Address" className="pl-10" required />
        </div>
        <div className="relative phone-input-container">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground z-10" />
          {mounted && (
            <PhoneInput
              name="phone"
              placeholder="Phone Number"
              value={phone}
              onChange={setPhone}
              defaultCountry="ET"
              international
              countryCallingCodeEditable={false}
              countryOptionComponent={CountryOption}
              flagComponent={CountryFlag}
              className="pl-10"
            />
          )}
        </div>
        <div className="relative">
          <BookText className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input name="subject" type="text" placeholder="Subject" className="pl-10" required />
        </div>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <Textarea name="message" placeholder="Your Message..." className="pl-10" rows={6} required />
        </div>
        <div>
          <Button type="submit" className="w-full text-lg py-6">Send Message</Button>
        </div>
        {status && <p className="text-center text-sm mt-4">{status}</p>}
      </form>
    </div>
  );
}