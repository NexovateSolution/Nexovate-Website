import '@/app/globals.css'

// This file is only needed to satisfy Next.js build requirements
// Your actual app functionality comes from the App Router in src/app
export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />
}
