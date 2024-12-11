import { Metadata } from 'next'

const siteConfig = {
  title: 'AI-First Product Studio',
  description: 'Turn your ideas into a working product in just 30 days. AI-first, fast and built to scale your business affordably. Prefer ready-made tools? We\'ve got you covered—no wasted time, just smarter growth.',
  url: 'https://yourdomain.com', // Replace with your actual domain
  ogImage: '/og-image.jpg' // This will be the path to your screenshot
}

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.title,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'AI-First Product Studio Preview'
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
} 