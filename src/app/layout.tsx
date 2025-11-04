import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import AppProviders from "./AppProviders";

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Movie Database",
  description: "Full Stack Movie Database Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={roboto.className}>
        <AppProviders>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
