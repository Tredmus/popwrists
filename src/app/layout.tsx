import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter_Tight } from "next/font/google";
import "./globals.css";

const fontDisplay = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["400", "600", "800"],
});

const fontBody = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "PopWrists — Wear the Royal Pop on your wrist",
  description:
    "A 3D-printed adapter and strap system that turns the AP × Swatch Royal Pop pocket watch into a wristwatch. Join the waitlist.",
  openGraph: {
    title: "PopWrists — Wear the Royal Pop on your wrist",
    description:
      "The wrist adapter the AP × Swatch Royal Pop collab forgot to include. 8 colorways, infinite combinations.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable} scroll-smooth`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
