import type { Metadata } from "next";
import "./globals.css";
import { ClientLayout } from "@/components/ClientLayout";

export const metadata: Metadata = {
  title: "Forever Us | Proposal Experience",
  description:
    "A heartfelt proposal experience crafted with love, moments, and memories to cherish forever."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-romantic-gradient relative min-h-screen font-sans text-gray-800">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
