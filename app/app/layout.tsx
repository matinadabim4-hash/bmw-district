import "./globals.css";

export const metadata = {
  title: "BMW District | The BMW Experience",
  description: "The ultimate BMW enthusiast destination."
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
