import type React from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Md. Ebrahim — Full-Stack & MERN Web Developer",
  description:
    "Full-stack web developer specializing in Next.js, React, TypeScript, Node.js, and MongoDB. Crafting fast, scalable, and modern web applications.",
  keywords:
    "Md. Ebrahim, MERN developer, Full Stack Developer, Next.js Developer, React Developer, Node.js, TypeScript, MongoDB, Web Development, Portfolio",
  authors: [{ name: "Md. Ebrahim" }],
  creator: "Md. Ebrahim",
  publisher: "Md. Ebrahim",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ebrahim-beta.vercel.app",
    title: "Md. Ebrahim — Full-Stack Web Developer Portfolio",
    description:
      "Full-stack web developer building modern products with Next.js, TypeScript, React, Node.js, and MongoDB.",
    siteName: "Md. Ebrahim Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Ebrahim — Full-Stack Web Developer Portfolio",
    description:
      "Full-stack web developer building modern products with Next.js, TypeScript, React, Node.js, and MongoDB.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#10B981" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Md. Ebrahim",
              jobTitle: "Full-Stack Web Developer",
              worksFor: {
                "@type": "Organization",
                name: "SDB IT",
              },
              url: "https://ebrahim-beta.vercel.app",
              sameAs: [
                "https://github.com/mohinranait",
                "https://www.linkedin.com/in/mohinrana/",
              ],
              knowsAbout: [
                "Next.js",
                "React",
                "TypeScript",
                "Node.js",
                "MongoDB",
                "Express.js",
                "Tailwind CSS",
              ],
              description:
                "Full-stack MERN web developer building fast, scalable web applications.",
            }),
          }}
        />
      </head>
      <body className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster richColors position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
