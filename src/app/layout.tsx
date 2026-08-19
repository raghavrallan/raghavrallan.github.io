import { profile } from "@/content/profile";
import type { Metadata, Viewport } from "next";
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

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://raghavrallan.github.io";
const description =
  "DevOps Engineer, SRE and Full Stack Systems Engineer. I build and operate reliable, scalable and observable cloud systems on AWS, Azure and GCP — Kubernetes platforms, Terraform infrastructure, GitOps delivery and the observability that keeps them honest.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — DevOps Engineer, SRE & Full Stack Systems Engineer`,
    template: `%s · ${profile.name}`,
  },
  description,
  keywords: [
    "DevOps Engineer",
    "Site Reliability Engineer",
    "SRE",
    "Platform Engineer",
    "Cloud Engineer",
    "Kubernetes",
    "Terraform",
    "AWS",
    "Azure",
    "GCP",
    "Full Stack Engineer",
    "Observability",
    "GitOps",
    profile.name,
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: `${profile.name} — Engineering Systems`,
    title: `${profile.name} — DevOps Engineer, SRE & Full Stack Systems Engineer`,
    description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — DevOps · SRE · Full Stack Systems`,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#05070a",
  colorScheme: "dark",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "DevOps Engineer · Site Reliability Engineer · Full Stack Systems Engineer",
  email: `mailto:${profile.email}`,
  url: siteUrl,
  address: { "@type": "PostalAddress", addressLocality: "Mohali", addressCountry: "IN" },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: [
    "Site Reliability Engineering",
    "Kubernetes",
    "Terraform",
    "AWS",
    "Azure",
    "Google Cloud Platform",
    "CI/CD",
    "Observability",
    "Full Stack Engineering",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#overview"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-ok focus:px-3 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
