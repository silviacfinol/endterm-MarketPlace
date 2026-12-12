import type { Metadata } from "next";
//import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./context/AuthContext";
import Header from "./components/Header";
import { ProductChangesProvider } from "./context/ProductChangesContext";


export const metadata: Metadata = {
  title: "MarketLens",
  description: "Explore the MarketLens product catalog.",
};

export default function RootLayout({ 
  children,
}: Readonly<{ children: React.ReactNode;}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-market-canvas font-sans text-market-ink antialiased">
        <AuthProvider>
          <ProductChangesProvider>
            <Header />
            {children}
          </ProductChangesProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
