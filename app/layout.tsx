import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "$LOFI on SUI",
  description: "Your Favorite Yeti on SUI",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html>
      <body className="body-2">{children}</body>
    </html>
  );
}
