import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-4 text-3xl font-bold">My Products (Array & .map())</h1>
      <Link href="/products" className="text-blue-600 underline">
        ไปหน้ารายการสินค้า →
      </Link>
    </main>
  );
}
