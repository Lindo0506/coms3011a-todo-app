import "./globals.css";

export const metadata = {
  title: "Todo — COMS3011A",
  description: "Local-first todo app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
