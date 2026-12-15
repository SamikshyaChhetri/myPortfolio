import { Toaster } from "@/components/ui/sonner";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { accentInitScript } from "@/lib/accent";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const SITE_URL = "https://samikshyachhetri.com.np";
const TITLE = "Samikshya Baniya Chhetri — Full Stack Developer";
const DESCRIPTION =
  "Full stack developer at Sajilo Softwares in Kathmandu, building SajiloHMS (hotel management) and SajiloRMS (restaurant management & POS) with React, TypeScript and Node.js.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Samikshya Baniya Chhetri",
    "Samikshya Chhetri",
    "Full Stack Developer",
    "Software Engineer Nepal",
    "React Developer Kathmandu",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript",
    "SajiloHMS",
    "SajiloRMS",
    "Sajilo Softwares",
    "Portfolio",
  ],
  authors: [{ name: "Samikshya Baniya Chhetri", url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Samikshya Baniya Chhetri",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@Samuu_hehe",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* apply the saved primary colour before first paint */}
        <script dangerouslySetInnerHTML={{ __html: accentInitScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-zinc-950 antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          themes={["dark", "light"]}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
