import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "npm Dependency Cost Calculator",
  description: "Calculate the real cost of your npm dependencies — bundle size, security vulnerabilities, maintenance burden, and licensing."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c7c0dbe0-5728-438f-812c-8705274ccf47"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
