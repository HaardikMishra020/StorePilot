import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "StorePilot",
  description: "Billing & Inventory Management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}