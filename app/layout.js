import "./globals.css";

export const metadata = {
  title: "TabNews em Construção",
  description: "O TabNews está sendo reconstruído.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
