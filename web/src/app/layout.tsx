import type { Metadata, Viewport } from "next";
import { Noto_Sans, Noto_Serif } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { Providers } from "./providers";
import { SITE_NAME, SITE_NAME_HINDI, SITE_DOMAIN, SITE_URL } from "@/lib/brand";
import { BRAND_COLORS } from "@/components/og/BrandMark";
import { getExperience } from "@/lib/experience-server";
import "./globals.css";

const notoSans = Noto_Sans({
  subsets: ["latin", "devanagari"],
  variable: "--font-body",
  display: "swap",
});

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} | ${SITE_NAME_HINDI} — North Bihar Platform`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "North Bihar Now — the digital platform for Mithila and Tirhut: verified news, jobs & upskilling, local marketplace, heritage culture, government service links, and district advertising. Muzaffarpur to Purnia.",
  keywords: [
    "North Bihar platform",
    "North Bihar Now",
    "North Bihar news",
    "North Bihar jobs",
    "North Bihar marketplace",
    "Muzaffarpur",
    "Darbhanga",
    "Madhubani",
    "Seemanchal",
    "Mithila",
    "northbiharnow",
  ],
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "hi_IN",
    alternateLocale: ["en_IN"],
  },
  twitter: { card: "summary_large_image" },
  appleWebApp: { capable: true, title: "NBN", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: BRAND_COLORS.sindoor,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const experience = await getExperience();
  return (
    <html
      lang="hi"
      className={`madhubani-site ${notoSans.variable} ${notoSerif.variable}`}
      data-audience={experience.audience}
      data-region-theme={experience.theme}
      data-text={experience.text}
      data-contrast={experience.contrast}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("nbn-theme");var d=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d)document.documentElement.classList.add("dark");}catch(e){}})();`,
          }}
        />
      </head>
      <body className="madhubani-wall font-body min-h-screen" suppressHydrationWarning>
        <Providers experience={experience}>
          <div className="madhubani-site-frame">
            <Header />
            <main className="madhubani-main">{children}</main>
            <Footer />
          </div>
          <ServiceWorkerRegister />
        </Providers>
      </body>
    </html>
  );
}
