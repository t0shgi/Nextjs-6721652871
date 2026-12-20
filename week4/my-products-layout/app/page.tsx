import Link from "next/link";

export default function Home() {
  return (
    <section className="rounded-xl bg-white p-6">
      <h1 className="mb-2 text-3xl font-bold">ยินดีต้อนรับสู่ร้านค้าของอู๊ด</h1>
      <p className="mb-4 text-slate-600">เลือกซื้อสินค้าคุณภาพจากร้านของเรา</p>
      <Link href="/products" className="font-semibold text-emerald-700 underline">
        ดูสินค้าทั้งหมด →
      </Link>
    </section>
  );
}
