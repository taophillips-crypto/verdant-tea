import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Verdant Tea — Single-Origin Teas & Accessories",
    template: "%s | Verdant Tea",
  },
  description:
    "Premium single-origin teas sourced directly from family farms across Asia. Gyokuro, Oolong, Matcha, and more.",
  openGraph: {
    siteName: "Verdant Tea",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
