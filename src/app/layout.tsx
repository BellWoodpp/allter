import type { Metadata } from "next";
import Script from "next/script";
import AppFooter from "./(site)/_components/AppFooter";
import AppHeader from "./(site)/_components/AppHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Letter Boxed Answers | Daily Solver & Strategy Guide",
    template: "%s | Letter Boxed Answers",
  },
  description:
    "Learn how to craft winning Letter Boxed answers with clear strategy breakdowns, responsive tools, and a solver that validates every move.",
  icons: [
    {
      rel: "icon",
      url: "/favicon.ico",
    },
    {
      rel: "icon",
      url: "https://r2bucket.aletterboxedanswers.com/logo/letteranswers.ico",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          async
          data-key="QQ16/Bg4Fk+nH85oRvTjpw"
        />
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6581885234407347"
          async
          crossOrigin="anonymous"
        />
        <div className="layout-default">
          <AppHeader />
          <main className="layout-default__main">{children}</main>
          <AppFooter />
        </div>
      </body>
    </html>
  );
}
