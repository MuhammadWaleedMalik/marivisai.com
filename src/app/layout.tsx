import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { NotificationProvider } from "@/components/NotificationContext";

export const metadata: Metadata = {
  title: "marivisai | AI-Powered Maritime Safety and Fleet Monitoring",
  description: "marivisai's FleetVision platform gives ship operators real-time AI-powered visibility across every vessel. Improve safety, reduce risk, and protect your fleet from shore.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased selection:bg-[#00e5ff] selection:text-black">
        <NotificationProvider>
          <Header />
          <main className="min-h-screen pt-20">
            {children}
          </main>
          <Footer />
        </NotificationProvider>
      </body>
    </html>
  );
}


