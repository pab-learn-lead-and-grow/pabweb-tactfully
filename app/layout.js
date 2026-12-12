import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Radhya/Navbar";
import Footer from "../components/Radhya/Footer";
import Script from "next/script";
import AutoPopupModal from "@/components/Radhya/AutoPopupModal";



const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ['300','400','500','600','700'],
  variable: "--font-inter",
});


const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://radhyaeducationacademy.com";

const hostname = new URL(siteUrl).hostname;
const isStaging = hostname.startsWith("staging.");

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
  default: "Best Online MBA Counselling & University Comparison in India",
},

  description:
    "Explore India's top UGC-approved Online MBA universities with Radhya Education Academy. Compare fees, courses and eligibility with personalized expert guidance.",

  keywords: [
"online MBA counselling",
"online MBA",
"UGC approved online universities",
"online MBA admission",
"online MBA comparison",
"career counselling",
"online universities",
"executive MBA"
],

  authors: [{ name: "Radhya Education Academy" }],

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Radhya Education Academy",
    title:
      "Expert Online MBA Counselling & University Comparison",
    description:
      "Compare India's top UGC-approved Online MBA universities. Get personalized guidance, university comparison & career-focused recommendations.",
    images: [
      {
        url: "/radhyaLogo.png",
        width: 180,
        height: 60,
        alt: "Radhya Education Academy Logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Radhya Education Academy | Best Online & Distance Education Consultancy",
    description:
      "Compare India's top UGC-approved Online MBA universities. Get personalized guidance, university comparison & career-focused recommendations.",
    images: ["/radhyaLogo.png"],
    creator: "@radhyaeducation",
  },

  alternates: {},

  robots: isStaging
    ? {
        index: false,
        follow: false,
      }
    : {
        index: true,
        follow: true,
      },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://bkcaoaoebbzrhbsfkjbm.supabase.co" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://bkcaoaoebbzrhbsfkjbm.supabase.co" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PJYRD1BLTD"
          strategy="afterInteractive"
        />
        <Script id="ga-script" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PJYRD1BLTD', {
  debug_mode: window.location.hostname === "localhost",
});
          `}
        </Script>
        <Script
          id="organization-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "@id": "https://radhyaeducationacademy.com/#organization",
              "name": "Radhya Education Academy",
              "url": "https://radhyaeducationacademy.com",
              "description": "Radhya Education Academy is an education counselling platform helping students and working professionals compare UGC-approved online universities and choose the right Online MBA and higher education programmes through personalized expert guidance.",
              "areaServed": "India",
              "sameAs": []
            })
          }}
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="RSS Feed"
          href="/rss.xml"
        />
        
        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1329477829287394');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1329477829287394&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}
        
<Script id="tawk-to-chat" strategy="afterInteractive">
  {`
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    // Send custom tawk.to events to Google Analytics 4
    window.trackTawkEvent = function(eventName, extraParams) {
      if (typeof window.gtag !== "function") {
        console.warn("GA4 gtag is not available:", eventName);
        return;
      }

      window.gtag("event", eventName, {
        event_category: "tawk_chat",
        page_location: window.location.href,
        page_title: document.title,
        page_path: window.location.pathname,
        ...extraParams
      });

      console.log("[GA4 Tawk Event]", eventName);
    };

    // 1. Widget successfully loaded
    window.Tawk_API.onLoad = function() {
      window.trackTawkEvent("tawk_widget_loaded");
    };

    // 2. Visitor opens the chat window
    window.Tawk_API.onChatMaximized = function() {
      window.trackTawkEvent("tawk_chat_opened");
    };

    // 3. Chat widget starts
    window.Tawk_API.onChatStarted = function() {
      window.trackTawkEvent("tawk_chat_started");
    };

    // 4. Visitor submits pre-chat details
    window.Tawk_API.onPrechatSubmit = function(data) {
      window.trackTawkEvent("tawk_prechat_submitted");
    };

    // 5. Visitor sends a message
    window.Tawk_API.onChatMessageVisitor = function(message) {
      window.trackTawkEvent("tawk_message_sent");
    };

    // 6. Chat ends
    window.Tawk_API.onChatEnded = function() {
      window.trackTawkEvent("tawk_chat_ended");
    };

    // Load the original tawk.to widget
    (function () {
      var s1 = document.createElement("script");
      var s0 = document.getElementsByTagName("script")[0];

      s1.async = true;
      s1.src = "https://embed.tawk.to/6ae1e6071de17b347450ba92/1k616l43a";
      s1.charset = "UTF-8";
      s1.setAttribute("crossorigin", "*");

      s0.parentNode.insertBefore(s1, s0);
    })();
  `}
</Script>

      </head>
     <body className={`${inter.className} scrollbar-hide`}>
        <Navbar />
        {children}
        <AutoPopupModal />
        <div id="global-footer">
  <Footer />
</div>
      </body>
    </html>
  );
}
