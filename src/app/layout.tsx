import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Відстеження відправлень | DHL Express Україна",
  description: "Відстежуйте статус вашої посилки та керуйте доставкою онлайн.",
  icons: {
    icon: '/favicon.ico', // Ми додамо це на наступному кроці
  },
};

// Забороняємо масштабування на мобільних (щоб виглядало як нативний додаток)
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body className={`${inter.className} bg-gray-100 text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}