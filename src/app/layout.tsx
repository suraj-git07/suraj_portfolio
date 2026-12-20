import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "../styles/globals.css";
import { ThemeProvider } from "@/components/themeContext";

/* Tight grotesque for headlines and body, italic serif for the accent words,
   mono for labels — the three voices the whole site is set in. */
const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://suraj-portfolio-c0mpmpfy8-surajgit07s-projects.vercel.app";

const DESCRIPTION =
  "Data Engineer building batch and streaming pipelines with PySpark, Kafka, Snowflake and Airflow — and AI agents that investigate and monitor them. Databricks Professional and SnowPro Core certified.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Suraj Mishra — Data Engineer · AI Agents & Automation",
    template: "%s · Suraj Mishra",
  },
  description: DESCRIPTION,
  keywords: [
    "Suraj Mishra",
    "Data Engineer",
    "AI Agents",
    "Root Cause Analysis",
    "Data Pipeline Monitoring",
    "PySpark",
    "Apache Kafka",
    "Snowflake",
    "dbt",
    "Apache Airflow",
    "Databricks",
    "AWS",
    "Azure",
    "Delta Lake",
  ],
  authors: [{ name: "Suraj Mishra", url: "https://github.com/suraj-git07" }],
  creator: "Suraj Mishra",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Suraj Mishra — Data Engineer · AI Agents & Automation",
    description:
      "Data pipelines you can trust, and AI agents that explain why they broke.",
    siteName: "Suraj Mishra",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suraj Mishra — Data Engineer · AI Agents & Automation",
    description:
      "Data pipelines you can trust, and AI agents that explain why they broke.",
    creator: "@Suraj_Mishra7",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B0A09",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${sans.variable} ${serif.variable} ${mono.variable}`}
    >
      <body className="font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
