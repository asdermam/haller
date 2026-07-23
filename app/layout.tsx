import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const metadataBase = host ? new URL(`${protocol}://${host}`) : undefined;

  return {
    metadataBase,
    title: "Dr. Haller Kft. | Könyvelés és gazdálkodási tanácsadás Pécsen",
    description: "Könyvelés, bérszámfejtés, adózási ügyintézés és gazdálkodási tanácsadás Pécsen, több mint 35 év szakmai tapasztalattal.",
    icons: { icon: "/favicon.png", shortcut: "/favicon.png" },
    openGraph: {
      title: "Dr. Haller — Könyvelés és gazdálkodási tanácsadás",
      description: "Pécs szívében, vállalkozások mellett 1990 óta.",
      type: "website",
      locale: "hu_HU",
      images: ["/og.png"],
    },
    twitter: { card: "summary_large_image", images: ["/og.png"] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
