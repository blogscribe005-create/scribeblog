import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import FontAwesomeConfig from "./fontawesome";
import { ClientContextProvider } from "../../services/ClientContextProvider";
import { GoogleAnalytics } from "@next/third-parties/google";
import CookieBanner from "../../components/CookieBanner/CookieBanner";
import Script from "next/script";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.scribeblog.co.uk"),
  title: "Scribe – Guest Posting Platform | Technology, Business, Lifestyle & Education",
  description:
    "Submit your guest post and get published on Scribe — expert perspectives across technology, business, lifestyle, and education for curious, informed readers.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: "Scribe Editorial Team" }],
  publisher: "Scribe",
  keywords: [
    "guest posting",
    "write for us",
    "technology blog",
    "business articles",
    "lifestyle content",
    "education blog",
    "submit guest post",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <FontAwesomeConfig />
        <Script
          id="gtm-consent-mode"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                'ad_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied',
                'analytics_storage': 'denied',
                'wait_for_update': 500
              });
            `,
          }}
        />
        <GoogleAnalytics gaId="G-LSP428B8FH" />
        <ClientContextProvider>
          <Script
            id="schema-website"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "WebSite",
                "name": "Scribe",
                "url": "https://www.scribeblog.co.uk",
                "description": "Independent property guides and market insights.",
              }),
            }}
          />
          <Script
            id="schema-organization"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Organization",
                "name": "Scribe",
                "url": "https://www.scribeblog.co.uk",
                "logo": "https://www.scribeblog.co.uk/logo.png",
                "sameAs": [],
              }),
            }}
          />
          <Header />
          <CookieBanner />
          <main className="main-content flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 lg:py-12">
            {children}
          </main>
          <Footer />
        </ClientContextProvider>
      </body>
    </html>
  );
}
