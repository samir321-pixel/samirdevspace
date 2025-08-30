import { Inter } from "next/font/google";
import "./globals.css";
import profile from "../src/config/profile.json";
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: profile.full_name,
  description: "p",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
