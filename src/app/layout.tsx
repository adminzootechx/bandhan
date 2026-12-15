import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Poppins, Noto_Sans_Devanagari } from "next/font/google";
import "@/styles/globals.css";
import Chatbot from "@/components/common/Chatbot";
import WelcomePopup from "@/components/common/WelcomePopup";
import RememberVisit from "@/components/common/RememberVisit";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { siteUrl } from "@/lib/siteConfig";
import { AuthProvider } from "@/lib/auth/useAuth";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

const GTM_ID = "GTM-KHCVRXDP";
const GA_MEASUREMENT_ID = "G-8MG7G5QKQF";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Bandhan Tours | Where Colors Come Alive",
  description: "Experience premium, modern, and curated domestic & international travel bookings with Bandhan Tours.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${poppins.variable} ${devanagari.variable} h-full antialiased`}
    >
      <head>
        <script id="bandhan-theme" dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-foreground font-sans selection:bg-gold/30"
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* Google Tag Manager */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        {/* Google Analytics 4 */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`}
        </Script>
        <ScrollProgress />
        <RememberVisit />
        <AuthProvider>
          {children}
          <Chatbot />
          <WhatsAppButton />
          <WelcomePopup />
        </AuthProvider>
      </body>
    </html>
  );
}
