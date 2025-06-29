'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { User, Mail, Phone, Building, Briefcase, MessageSquare, Loader2, CheckCircle, AlertTriangle } from 'lucide-react';
import PhoneInput, { getCountryCallingCode } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

// Custom flag component using GitHub's country-flag-icons repository
const CountryFlag = ({ country }: { country: string }) => {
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

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  description: string;
}

export function QuoteForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  // Force a re-render after component mount to ensure all styles are applied
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (value: string) => {
    setFormData(prev => ({ ...prev, service: value }));
  };
  
  const handlePhoneChange = (value: string | undefined) => {
    setFormData(prev => ({ ...prev, phone: value || '' }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Something went wrong');
      }

      setSuccess('Your order request has been submitted successfully! We will get back to you shortly.');
      // Reset form
      setFormData({
          fullName: '',
          email: '',
          phone: '',
          company: '',
          service: '',
          description: '',
      });

    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-card p-6 sm:p-8 rounded-lg shadow-lg border border-border">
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input id="fullName" name="fullName" type="text" placeholder="John Doe" required value={formData.fullName} onChange={handleInputChange} className="pl-10" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input id="email" name="email" type="email" placeholder="john.doe@example.com" required value={formData.email} onChange={handleInputChange} className="pl-10" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <div className="relative phone-input-container">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground z-10" />
            {mounted && (
              <PhoneInput
                id="phone"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handlePhoneChange}
                defaultCountry="ET"
                international
                countryCallingCodeEditable={false}
                countryOptionComponent={CountryOption}
                flagComponent={CountryFlag}
                className="pl-10"
              />
            )}
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Company Name (Optional)</Label>
          <div className="relative">
            <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input id="company" name="company" type="text" placeholder="Innovate Corp." value={formData.company} onChange={handleInputChange} className="pl-10" />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="service">Service of Interest</Label>
        <Select name="service" required onValueChange={handleServiceChange} value={formData.service}>
          <SelectTrigger id="service" className="w-full">
            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <div className="pl-6">
              <SelectValue placeholder="Select a service..." />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="web-development">Web Development</SelectItem>
            <SelectItem value="app-development">App Development</SelectItem>
            <SelectItem value="seo-services">SEO Services</SelectItem>
            <SelectItem value="digital-marketing">Digital Marketing</SelectItem>
            <SelectItem value="graphics-design">Graphics Design</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Project Description</Label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <Textarea
            id="description"
            name="description"
            placeholder="Tell us about your project, goals, and any specific requirements..."
            required
            value={formData.description}
            onChange={handleInputChange}
            className="pl-10"
            rows={6}
          />
        </div>
      </div>

      <div>
        <Button type="submit" className="w-full text-lg py-3 flex items-center justify-center" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Submitting...
            </>
          ) : (
            'Get My Free Quote'
          )}
        </Button>
      </div>

      {success && (
        <div className="flex items-center p-4 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-md border border-green-200 dark:border-green-700">
          <CheckCircle className="h-5 w-5 mr-3" />
          <p>{success}</p>
        </div>
      )}

      {error && (
        <div className="flex items-center p-4 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded-md border border-red-200 dark:border-red-700">
          <AlertTriangle className="h-5 w-5 mr-3" />
          <p>{error}</p>
        </div>
      )}
    </form>
  );
}
