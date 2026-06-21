import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chimuanya Favour Igboanugo — Appointment Setter & Customer Support Specialist",
  description:
    "Remote-ready professional specializing in high-volume appointment setting, customer support, and project coordination. Available immediately.",
  openGraph: {
    title: "Chimuanya Favour Igboanugo",
    description: "Appointment Setter · Customer Support · Remote-Ready",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
