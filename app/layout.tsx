import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { WalletProvider } from "@/components/Shell";
import ShellWrapper from "@/components/ShellWrapper";
import Web3Provider from "@/components/Web3Provider";
import { bootstrap } from "@/src/core/bootstrap";

// Initialize Core Dependency Injection
bootstrap();

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "ForecastOS - The Bloomberg Terminal for Prediction Markets",
  description: "Real-time AI monitoring and prediction analysis powered by AI Agents and USDC on Arc Testnet.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-[#FAFBFC]`}>
        <Web3Provider>
          <WalletProvider>
            <ShellWrapper>{children}</ShellWrapper>
          </WalletProvider>
        </Web3Provider>
      </body>
    </html>
  );
}

