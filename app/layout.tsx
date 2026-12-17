import type { Metadata, Viewport } from "next";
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
    default: "Julius · SelfDriven — AI Systems Under Constraints",
    template: "%s · Julius · SelfDriven",
  },
  description:
    "Julius is a machine learning and AI engineering student building and evaluating systems around models — local RAG, sourced knowledge engines, edge computer vision, and agent infrastructure. Case studies with measured evidence and honest limits.",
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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8f2" },
    { media: "(prefers-color-scheme: dark)", color: "#131210" },
  ],
};

// Applied before first paint so a saved light/dark preference does not flash
// the system theme on load. "system" (the default) leaves data-theme unset.
const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-body antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
