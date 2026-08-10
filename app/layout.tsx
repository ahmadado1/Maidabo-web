import type { Metadata, Viewport } from "next";
import { Lora, Source_Sans_3 } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SITE } from "@/lib/content";
import "./globals.css";

const serif = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#f7f3ec",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Supporting widows and orphans`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Maidabo Foundation supports widows and orphans through education, health, and empowerment programmes in Nigeria and Niger.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: SITE.name,
  },
  formatDetection: {
    telephone: true,
    email: true,
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — Supporting widows and orphans`,
    description:
      "Community-driven support for widows and orphans through food distribution, empowerment, education, and health programmes.",
    images: [
      {
        url: "/pic/IMG_0002.JPG",
        width: 1200,
        height: 630,
        alt: "Women from communities served by Maidabo Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Supporting widows and orphans`,
    description:
      "Community-driven support for widows and orphans through food distribution, empowerment, education, and health programmes.",
    images: ["/pic/IMG_0002.JPG"],
  },
  icons: {
    icon: "/pic/project.png",
    apple: "/pic/project.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="flex min-h-[100dvh] flex-col font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
