import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Patthamon Charaschimpleekul — AI Engineering Portfolio",
  description:
    "Patthamon Charaschimpleekul: undergraduate in Artificial Intelligence and Industrial Technology. Research in scientific machine learning (ocean forecasting, radio astronomy, health informatics) and LLM systems; former Data & AI intern at SCG Chemicals.",
  openGraph: {
    title: "Patthamon Charaschimpleekul — AI Engineering Portfolio",
    description: "Research and engineering portfolio in scientific machine learning and LLM systems.",
    images: ["/figures/frb-concept.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600;8..60,700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
