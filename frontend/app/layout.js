import "./globals.css";

export const metadata = {
  title: "API Platform — Dashboard",
  description: "API Key Licensing Platform Demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
