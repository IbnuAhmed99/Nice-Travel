import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nice Travel | Discover More",
  description: "Your trusted partner for travel, flights, holidays, visas and Umrah journeys.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}