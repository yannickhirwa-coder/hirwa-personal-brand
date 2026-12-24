
import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/components/theme-provider";
import Navbar from "@/components/navbar";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  description:
    "IT student and aspiring software developer exploring artificial intelligence, networking, programming and emerging technologies.",
  sameAs: [
    "https://github.com/yannickhirwa-coder",
    "https://www.linkedin.com/in/hirwa-mpore-michel-yannick-762850360",
  ],
  knowsAbout: [
    "Information Technology",
    "Software Development",
    "Artificial Intelligence",
    "Computer Networking",
    "Web Development",
    "Programming",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: `${SITE_NAME} | Technology & Innovation`,
    template: `%s | ${SITE_NAME}`,
  },

  description:
    "Official personal website of Hirwa Mpore Michel Yannick. Explore my IT learning journey, software development interests, projects and technology experiments.",

  applicationName: SITE_NAME,

  keywords: [
    "Hirwa Mpore Michel Yannick",
    "Hirwa Mpore",
    "Yannick Hirwa",
    "IT student Rwanda",
    "Software development",
    "Artificial intelligence",
    "Technology",
    "Rwanda",
  ],

  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Technology & Innovation`,
    description:
      "Discover my technology journey, projects, skills and ideas.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />

        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
