import type { Metadata } from "next";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export const metadata: Metadata = {
  metadataBase: new URL("https://mzain-protfolio.vercel.app"),
  title: "Muhammad Zain Farrukh | AI/ML & Systems Automation Engineer",
  description:
    "AI/ML & Systems Automation Engineer with nearly four years of experience in production computer vision, multi-stream YOLO systems, LLM automation, Python backends, and full-stack engineering.",
  keywords: [
    "Muhammad Zain Farrukh",
    "AI/ML Engineer",
    "Systems Automation Engineer",
    "Computer Vision",
    "YOLOv8",
    "YOLOv5",
    "FastAPI",
    "Next.js",
    "RAG",
    "LLM",
    "RTSP",
    "PPE Detection",
    "Full Stack Developer",
    "SAP ABAP",
    "Lahore",
    "Pakistan"
  ],
  authors: [{ name: "Muhammad Zain Farrukh" }],
  creator: "Muhammad Zain Farrukh",
  openGraph: {
    type: "website",
    url: "https://mzain-protfolio.vercel.app",
    title: "Muhammad Zain Farrukh | AI/ML & Systems Automation Engineer",
    description:
      "AI/ML & Systems Automation Engineer specializing in production computer vision, multi-stream YOLO systems, LLM/RAG applications, and automation pipelines.",
    siteName: "Muhammad Zain Farrukh Portfolio",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Muhammad Zain Farrukh — AI/ML & Systems Automation Engineer"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Zain Farrukh | AI/ML & Systems Automation Engineer",
    description:
      "Building intelligent production systems — from 50-stream RTSP computer vision to LLM/RAG agents and automation pipelines.",
    images: ["/profile.jpg"]
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ScrollProgress />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
