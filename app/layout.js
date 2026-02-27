import "./globals.css";

export const metadata = {
  title: "HeroForge",
  description: "Simple hero picker for kids"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
