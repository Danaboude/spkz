import type { Metadata } from "next";
import { Poppins, Federo } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const federo = Federo({
  variable: "--font-federo",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "SPKZ Token - The Speakeasy Token",
  description: "SPKZ is a limited-supply social token unlocking exclusive access, perks, and early experiences across the Mostro.xyz ecosystem.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${federo.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
