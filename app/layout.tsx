import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aditya Ade | Tech Lead Mobile",
  description:
    "Personal portfolio of Aditya Ade, a Tech Lead Mobile and Flutter Developer with 5 years of iOS and Android experience.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
