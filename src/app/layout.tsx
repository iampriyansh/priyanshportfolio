
import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import Script from "next/script"
import { site } from "@/data/site"
import { socialMetadata } from "@/lib/metadata"
import "./globals.css"
import "./city.css"

const geist = localFont({
  src: "./fonts/geist.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
})

const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--font-jetbrains-mono",
  weight: "400",
  display: "swap",
  preload: false,
})

const title = `${site.fullName} | Software & Mobile App Developer in Noida`

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: "%s — " + site.fullName,
  },
  description: site.description,
  authors: [{ name: site.fullName }],
  verification: {
    google: "dV1vqtFd2138KhHO9pKwGkCuGQ1f6V2OJFupK2TnCkM",
  },
  ...socialMetadata(title, site.description, "/"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: "/favicon.svg",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf9f6",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={geist.variable + " " + mono.variable}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
              if (localStorage.getItem("portfolio-theme") === "dark") {
                document.documentElement.dataset.theme = "dark";
              }
            } catch {}`,
          }}
        />
      </head>

      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>

        {children}

        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
        >
          {`
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
              var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MGRPMFT3');
          `}
        </Script>
      </body>
    </html>
  )
}
