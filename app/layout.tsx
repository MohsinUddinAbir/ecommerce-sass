import type { Metadata } from "next";
import LayoutBase from "./components/LayoutBase";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-commerce Dashboard",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`antialiased`}>
        <LayoutBase>{children}</LayoutBase>
      </body>
    </html>
  );
}
