import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import { CartProvider } from "@/context/CartContext";
import { Toaster } from "react-hot-toast";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Nexora",
  description: "Electronics Store",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html lang="en" suppressHydrationWarning>

      <body>

        <ThemeProvider>

          <CartProvider>
            {children}

            <Footer />

<Toaster
        position="top-right"
        toastOptions={{
          duration: 2000,
        }}
      />

          </CartProvider>

        </ThemeProvider>

      </body>

    </html>
  );
}
