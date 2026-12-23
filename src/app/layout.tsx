import type { Metadata, Viewport } from "next";
import { Akaya_Kanadaka, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeAndSoundProvider } from "@/components/ThemeAndSoundProvider";
import { CommandPalette } from "@/components/CommandPalette";
import { PixelCursor } from "@/components/PixelCursor";
import { Analytics } from "@vercel/analytics/next";

const akayaKanadaka = Akaya_Kanadaka({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-akaya",
  display: "swap",
  preload: true,
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  themeColor: "#232323",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aniebietpeter.vercel.app"),
  title: {
    default: "Aniebiet Peter — Product Designer",
    template: "%s · Aniebiet Peter",
  },
  description:
    "I design digital experiences from how a product is structured down to the smallest things people interact with.",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    url: "https://aniebietpeter.vercel.app",
    siteName: "Aniebiet Peter",
    title: "Aniebiet Peter — Product Designer",
    description:
      "5 years of experience designing digital products across security intelligence, AI health, creator tools, and consumer mobile apps.",
    type: "website",
    images: [
      {
        url: "/media/og-share.png",
        width: 1200,
        height: 630,
        alt: "Aniebiet Peter — Product Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aniebiet Peter — Product Designer",
    description:
      "5 years of experience designing digital products across security intelligence, AI health, creator tools, and consumer mobile apps.",
    creator: "@aniebietpeter_",
    images: ["/media/og-share.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${akayaKanadaka.variable} ${plusJakartaSans.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Alan+Sans:wght@400;500;600&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#232323] text-[#f4f4f4] antialiased">
        <ThemeAndSoundProvider>
          <PixelCursor />
          {children}
          <CommandPalette />
        </ThemeAndSoundProvider>
        <Analytics />
      </body>
    </html>
  );
}
