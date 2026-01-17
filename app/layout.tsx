import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "../assets/styles/globals.css";
import { APP_NAME, SERVER_URL } from "../lib/constants";

const inter = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    template: `%s | ${APP_NAME}`,
    default: APP_NAME,
  },
  description: "A Modern web app built with Next.js ",
  metadataBase: new URL(SERVER_URL),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className}  antialiased`}>{children}</body>
    </html>
  );
}
