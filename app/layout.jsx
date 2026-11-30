import "./globals.css";

export const metadata = {
  title: "Matelor — Parfums de caractère",
  description:
    "Découvrez les parfums Matelor : des fragrances singulières et des sillages de caractère.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
