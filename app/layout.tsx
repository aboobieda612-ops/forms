import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import Providers from "@/providers/providers";

const qomraFont = localFont({
  src: [
    {
      path: "../fonts/itfQomraArabic-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "..//fonts/itfQomraArabic-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "..//fonts/itfQomraArabic-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "..//fonts/itfQomraArabic-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "..//fonts/itfQomraArabic-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-qomra", // optional, for CSS variable / Tailwind use
  display: "swap",
});
export const metadata: Metadata = {
  title: "Templates",
  description: "Templates for the application",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${qomraFont.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
