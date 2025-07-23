import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Analytics } from '@vercel/analytics/react';
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nexovatesolution.com"), 
  title: {
    default: "Nexovate Solution - Leading Tech Solutions in Ethiopia",
    template: `%s | Nexovate Solution`,
  },
  description: "Nexovate Solution is a leading tech Solution Company in Ethiopia offering diverse tech solution and Development services including web/app development, SEO, and digital marketing.",
  icons: {
    icon: [
      { url: '/Nexovate-logo.png', sizes: 'any', type: 'image/png' },
    ],
    apple: '/Nexovate-logo.png',
  },
  openGraph: {
    title: "Nexovate Solution - Leading Tech Solutions in Ethiopia",
    description: "Empowering Ethiopian businesses with cutting-edge technology and digital solutions.",
    url: "https://www.nexovatesolution.com",
    siteName: "Nexovate Solution",
    images: [
      {
        url: "/og-image.png", 
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    'name': 'Nexovate Solution',
    'url': 'https://www.nexovatesolution.com',
    'logo': 'https://www.nexovatesolution.com/Nexovate-logo.png',
    'contactPoint': [
      {
        '@type': 'ContactPoint',
        'telephone': '+251-941-974-737',
        'contactType': 'customer service',
      },
      {
        '@type': 'ContactPoint',
        'telephone': '+251-909-271-200',
        'contactType': 'customer service',
      },
      {
        '@type': 'ContactPoint',
        'telephone': '+251-977-398-592',
        'contactType': 'technical support',
      },
      {
        '@type': 'ContactPoint',
        'telephone': '+251-946-423-229',
        'contactType': 'billing support',
      },
    ],
    'sameAs': [
      'https://www.facebook.com/profile.php?id=61566272570278',
      'https://x.com/Nexovate1?t=pVAvXL9jHHhTJ86AoBmxOw&s=09',
      'https://www.instagram.com/nexovatesolution?igsh=eWppMHM1YmtvdDZw',
      'https://www.linkedin.com/in/nexovate-solution-075aa6371',
      'https://github.com/NexovateSolution',
      'https://t.me/nexovate_solutions',
      'https://www.reddit.com/u/Nexovate-Solution/s/hwaUphOCi9',
      'https://www.tiktok.com/@nexovatesolution?_t=ZM-8xYAnxLTAAg&_r=1',
      'https://youtube.com/@nexovate-v4p?si=b1RMEHoi0RDZZSOv'
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MainLayout>
            {children}
          </MainLayout>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
