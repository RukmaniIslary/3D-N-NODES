import type { Metadata, Viewport } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/cart/cart-drawer";

const display = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.n-nodes.com"),
  title: {
    default: "N-Nodes — Premium Sneaker Universe",
    template: "%s · N-Nodes",
  },
  description:
    "A futuristic luxury sneaker marketplace. Immersive 3D drops of Jordans, Yeezys, Dunks, Air Force and Air Max with premium glass aesthetics.",
  keywords: ["sneakers", "Jordan", "Yeezy", "Nike", "3D", "luxury", "marketplace"],
  openGraph: {
    title: "N-Nodes — Premium Sneaker Universe",
    description: "Immersive 3D luxury sneaker marketplace.",
    type: "website",
    url: "https://www.n-nodes.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "N-Nodes — Premium Sneaker Universe",
  },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">
        <div className="aurora-bg" aria-hidden />
        <div className="grid-overlay" aria-hidden />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink-950"
        >
          Skip to content
        </a>
        <Navbar />
        <CartDrawer />
        <main id="main" className="min-h-dvh">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
