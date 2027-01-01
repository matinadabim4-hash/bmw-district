import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "BMW District — The BMW Experience",
  description: "A bilingual BMW enthusiast hub for detailed reviews, specifications and comparisons."
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
