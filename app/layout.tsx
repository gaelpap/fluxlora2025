import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flux LoRA Generator",
  description: "Generate images using Flux LoRA models",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
