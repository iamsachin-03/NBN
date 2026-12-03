import type { Metadata } from "next";
import { Noto_Sans, Noto_Serif } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "./providers";
import { SITE_NAME, SITE_NAME_HINDI, SITE_DOMAIN } from "@/lib/brand";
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
  icons: {
    icon: {
      url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23FDF6E3'/%3E%3Crect x='1' y='1' width='30' height='30' fill='none' stroke='%23D97706' stroke-width='1.5'/%3E%3Crect x='3' y='3' width='26' height='26' fill='%23C41E3A' stroke='%23EA580C' stroke-width='1'/%3E%3Ccircle cx='16' cy='12' r='3' fill='%23F59E0B'/%3E%3Ctext x='16' y='23' text-anchor='middle' fill='white' font-size='8' font-family='sans-serif' font-weight='bold'%3ENBN%3C/text%3E%3C/svg%3E",
      type: "image/svg+xml",
    },
  },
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
        </Providers>
      </body>
    </html>
  );
}
