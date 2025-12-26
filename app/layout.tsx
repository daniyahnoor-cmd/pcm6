import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pakistan Climate Venture Map",
  description: "Interactive backcasting map (2025 → 2040) for Pakistan’s climate venture ecosystem."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
