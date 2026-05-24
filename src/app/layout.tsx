import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ANKA - We love sharing stories through a cup of coffee",
  description: "ANKA is a cozy coffee shop in Bali, perfect for students to study, work in groups, or enjoy a cup of coffee. Located near schools in Denpasar.",
  keywords: ["cafe Bali", "coffee shop Denpasar", "study cafe Bali", "ANKA coffee", "cafe near school Bali"],
  authors: [{ name: "ANKA Coffee" }],
  openGraph: {
    title: "ANKA - We love sharing stories through a cup of coffee",
    description: "Cozy coffee shop in Bali, perfect for students. Great atmosphere, delicious menu, and free WiFi.",
    url: "https://anka-coffee.com",
    siteName: "ANKA Coffee",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}