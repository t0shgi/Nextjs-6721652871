import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ฟอนต์ภาษาไทย
const notoSans = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["thai", "latin"],
});

// เปลี่ยน title เป็นชื่อเว็บของตัวเอง
export const metadata: Metadata = {
  title: "อู๊ด การช่าง",
  description: "เว็บร้านค้าสินค้า",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-100 text-slate-800">
        {/* เมนูนำทาง — แสดงทุกหน้า */}
        <header className="mx-4 mt-4 rounded-xl bg-emerald-900 px-6 py-3 text-white">
          <nav className="flex flex-row gap-6">
            <Link href="/" className="hover:underline">หน้าแรก</Link>
            <Link href="/products" className="hover:underline">สินค้า</Link>
            <Link href="/about" className="hover:underline">เกี่ยวกับ</Link>
            <Link href="/contact" className="hover:underline">ติดต่อ</Link>
          </nav>
        </header>

        <main className="flex-1 p-4">{children}</main>

        {/* footer — แสดงทุกหน้า */}
        <footer className="mx-4 mb-4 rounded-xl bg-slate-200 px-6 py-3 text-sm text-slate-500">
          © 2026 อู๊ด การช่าง
        </footer>
      </body>
    </html>
  );
}
