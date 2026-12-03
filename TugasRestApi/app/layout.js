import "./globals.css";

export const metadata = {
  title: "CineList - Movie Discovery",
  description: "Katalog film dan manajemen koleksi film"
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}