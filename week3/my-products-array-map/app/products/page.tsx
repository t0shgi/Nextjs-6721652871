import { products } from "../data/products";

// แสดงตัวเลขแบบมีจุลภาคคั่นหลักพัน เช่น 1,234,567
const formatNumber = (n: number) => n.toLocaleString("th-TH");

export default function ProductsPage() {
  // จำนวนรายการทั้งหมด = ขนาดของ Array
  const totalItems = products.length;

  // ยอดรวมทั้งหมด = รวม (ราคาต่อชิ้น × จำนวน) ของทุกรายการ
  const grandTotal = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-2 text-3xl font-bold">รายการสินค้า</h1>

      <div className="mb-6 flex flex-wrap gap-4">
        <div className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800">
          จำนวนรายการทั้งหมด:{" "}
          <span className="font-bold">{formatNumber(totalItems)}</span> รายการ
        </div>
        <div className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800">
          ยอดรวมทั้งหมด:{" "}
          <span className="font-bold">{formatNumber(grandTotal)}</span> บาท
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full bg-white text-left text-gray-800">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">ชื่อสินค้า</th>
              <th className="p-3">หมวดหมู่</th>
              <th className="p-3 text-right">ราคาต่อชิ้น</th>
              <th className="p-3 text-right">จำนวน</th>
              <th className="p-3 text-right">ราคารวม</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t border-gray-200">
                <td className="p-3">{product.name}</td>
                <td className="p-3">{product.category}</td>
                <td className="p-3 text-right">{formatNumber(product.price)}</td>
                <td className="p-3 text-right">
                  × {formatNumber(product.quantity)}
                </td>
                <td className="p-3 text-right font-semibold">
                  = {formatNumber(product.price * product.quantity)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
