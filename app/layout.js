import { Inter } from "next/font/google";
import "./globals.css";
import profile from "../src/config/profile.json";
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: profile.full_name,
  description: "",
};

/**
 * The root layout of the app, which sets up the HTML skeleton and loads
 * the font and global styles.
 *
 * @param {React.ReactNode} children The page content.
 * @returns {React.ReactElement} The HTML element.
 */
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
