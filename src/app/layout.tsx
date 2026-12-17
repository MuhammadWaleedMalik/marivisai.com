import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { NotificationProvider } from "@/components/NotificationContext";

export const metadata: Metadata = {
  icons: {"icon":"/marivisai.ico"},

  title: "marivisai",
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
        <div data-domain-logo="true" style={{padding:"8px clamp(12px, 4vw, 56px)",borderBottom:"1px solid #d9dde3",background:"#fbfcfd",color:"#161d25"}}><a href="/" aria-label="marivisai.com home" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",fontWeight:700,textDecoration:"none"}}><img src="/marivisai.ico" alt="" width="32" height="32" style={{objectFit:"contain"}} />marivisai.com</a></div>
        
        <NotificationProvider>
          <Header />
          <main className="min-h-screen pt-20">
            {children}
          </main>
          <Footer />
        </NotificationProvider>
      <aside data-deployment-contacts="" aria-label="Demo phone and admin sign-in" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem 1.5rem", padding: "0.75rem 1rem", borderTop: "1px solid #d8e0e7", background: "#f5f7f9", color: "#1e293b", fontSize: "0.875rem", lineHeight: 1.6 }}>
        <span><strong>Mock phone</strong> 12345678</span>
        <span><strong>Admin sign-in email</strong> admin@marivisai.com</span>
      </aside>
      </body>
    </html>
  );
}


