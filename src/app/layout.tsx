import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Source_Sans_3 } from "next/font/google";



export const metadata: Metadata = {
  title: 'Kunafa World Hyderabad | Authentic Middle Eastern Desserts',
  description: 'Experience authentic, freshly baked Kunafa at Kunafa World Hyderabad. 100% vegetarian premium desserts. Visit us in Tolichowki.',
  keywords: ["Kunafa Hyderabad, Middle Eastern Desserts, Veg Kunafa, Kunafa World, Hyderabad Desserts"],
  openGraph: {
    "title": "Kunafa World Hyderabad",
    "description": "Premium vegetarian Middle Eastern desserts in Hyderabad.",
    "siteName": "Kunafa World Hyderabad",
    "type": "website"
  },
};

const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans-3",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${sourceSans3.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
