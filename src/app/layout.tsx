import { Studio } from "./Studio";
import "./globals.css";
import { Open_Sans, Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-paragraph",
  display: "swap",
});

export const metadata = {
  title: "Joachim Mwengi | Football Analytics",

  description:
    "Software engineering, machine learning, computer vision and football analytics.",

  icons: {
    icon: [
      {
        url: "/icons/favicon-light.ico",
        type: "image/x-icon",
        sizes: "16x16 32x32 48x48",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icons/favicon-dark.ico",
        type: "image/x-icon",
        sizes: "16x16 32x32 48x48",
        media: "(prefers-color-scheme: dark)",
      },
    ],

    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

const initialTheme = `(function () {
  const system = matchMedia('(prefers-color-scheme: dark)');
  let saved;
  try { saved = localStorage.getItem('jm-theme'); } catch {}
  const root = document.documentElement;
  function apply() {
    root.dataset.theme = saved === 'light' || saved === 'dark'
      ? saved : system.matches ? 'dark' : 'light';
  }
  apply();
  system.addEventListener('change', () => {
    if (!root.hasAttribute('data-manual')) apply();
  });
})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${openSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialTheme }} />
      </head>
      <body>
        <Studio />
        {children}
        <footer>
          <a href="https://github.com/Joachim-Wambua">GitHub</a>
          <a href="https://www.linkedin.com/in/joachim-wambua/">LinkedIn</a>
          <a href="#home">Back to top ↑</a>
        </footer>
      </body>
    </html>
  );
}
