import "./globals.css";

export const metadata = {
  title: "Aocheng",
  description: "Aocheng official website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
