import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Froggy Runner - Leap, Risk, Earn on Abstract",
  description: "A skill-based Web3 endless runner game on Abstract Testnet with AGW integration",
  keywords: ["Web3", "Gaming", "Abstract", "Blockchain", "Play-to-Earn", "NFT"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
