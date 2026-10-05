import type { Metadata } from "next";
import "@fontsource/maple-mono/400.css";
import "@fontsource/maple-mono/500.css";
import "@fontsource/maple-mono/600.css";
import "@fontsource/maple-mono/700.css";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: "Julius · SelfDriven — AI, Edge & Robotics",
    template: "%s · Julius · SelfDriven",
  },
  description: "Building intelligent systems from models to production. Julius · SelfDriven is an AI systems engineer shipping local AI, edge computer vision, agent systems, and reproducible agent tooling — with real commit history.",
  // Origin only: Next appends the configured basePath (/self_driven) to
  // file-based metadata URLs (opengraph-image.png etc.), so including the
  // path here would double it.
  metadataBase: new URL("https://franckinani.github.io"),
  // Absolute URL on purpose: metadataBase is origin-only (basePath is appended
  // by Next for file-based metadata, but not for a plain path here).
  alternates: {
    types: {
      "application/rss+xml": `${SITE_URL}/rss.xml`,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body className="font-body antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
