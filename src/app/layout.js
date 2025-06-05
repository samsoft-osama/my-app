import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "SRV'D - Cannabis Delivery Management System",
  description: "Advanced cannabis delivery management system with NYC borough-based route optimization. Manage orders, track deliveries, and optimize routes in real-time.",
  keywords: "cannabis delivery, NYC delivery, route optimization, delivery management, dispensary management",
  openGraph: {
    title: "SRV'D - Cannabis Delivery Management System",
    description: "Advanced cannabis delivery management system with NYC borough-based route optimization",
    type: "website",
    locale: "en_US",
    siteName: "SRV'D",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>
      </body>
    </html>
  );
}
