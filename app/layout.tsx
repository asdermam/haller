import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://asdermam.github.io/haller/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Dr. Haller Kft. | Könyvelés és gazdálkodási tanácsadás Pécsen",
  description:
    "Könyvelés, bérszámfejtés, adózási ügyintézés és gazdálkodási tanácsadás Pécsen, több mint 35 év szakmai tapasztalattal.",
  icons: {
    icon: `${siteUrl}favicon.png`,
    shortcut: `${siteUrl}favicon.png`,
  },
  openGraph: {
    title: "Dr. Haller — Könyvelés és gazdálkodási tanácsadás",
    description: "Pécs szívében, vállalkozások mellett 1990 óta.",
    type: "website",
    locale: "hu_HU",
    url: siteUrl,
    images: [`${siteUrl}og.png`],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${siteUrl}og.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
