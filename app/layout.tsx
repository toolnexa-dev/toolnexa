import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://toolnexa.com"),

  title: {
    default: "ToolNexa - Free Online PDF, Image, Text & Developer Tools",
    template: "%s | ToolNexa",
  },

  description:
    "ToolNexa is a free online toolkit offering PDF, Image, Text, QR Code and Developer tools. Fast, secure and easy to use.",

  keywords: [
    "ToolNexa",
    "PDF Tools",
    "Image Tools",
    "Text Tools",
    "Developer Tools",
    "JSON Formatter",
    "JWT Decoder",
    "UUID Generator",
    "QR Generator",
    "Word Counter",
    "Online Tools",
    "Free Tools",
  ],

  authors: [
    {
      name: "ToolNexa",
    },
  ],

  creator: "ToolNexa",
  publisher: "ToolNexa",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "ToolNexa - Free Online Tools",
    description:
      "Powerful free PDF, Image, Text and Developer tools in one place.",
    url: "https://toolnexa.com",
    siteName: "ToolNexa",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "ToolNexa - Free Online Tools",
    description:
      "PDF, Image, Text and Developer tools available free online.",
  },

  icons: {
    icon: "/favicon.ico",
  },
};


export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}