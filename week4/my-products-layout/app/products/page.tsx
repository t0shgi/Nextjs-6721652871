import { products } from "../data/products";

const formatNumber = (n: number) => n.toLocaleString("th-TH");

// สถานะสินค้าตามจำนวนคงเหลือ (if / else if / else)
function getStatus(quantity: number) {
  if (quantity >= 5) {
    return "มีสินค้าเพียงพอ";
  } else if (quantity >= 3) {
    return "เหลือน้อย";
  } else {
    return "ใกล้หมด";
  }
}

export default function ProductsPage() {
  const totalItems = products.length;
  const grandTotal = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  return (
    <div>
      <h1 className="text-3xl font-bold">สินค้าทั้งหมด</h1>
      <p className="mb-6 text-slate-500">
        เลือกซื้อสินค้าจากร้านของเรา ทั้งหมด {formatNumber(totalItems)} รายการ ·
        มูลค่ารวม {formatNumber(grandTotal)} บาท
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => {
          const status = getStatus(product.quantity);

          return (
            <div key={product.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="mb-2 flex gap-2">
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">
                  {product.category}
                </span>

                {/* && แสดงป้ายเฉพาะสินค้าที่ราคาเกิน 1,000 บาท */}
                {product.price > 1000 && (
                  <span className="rounded-full bg-purple-100 px-2 py-0.5 text-xs text-purple-700">
                    สินค้าราคาสูง
                  </span>
                )}
              </div>

              <h2 className="font-semibold">{product.name}</h2>
              <p className="my-2 text-2xl font-bold text-emerald-700">
                {formatNumber(product.price)}{" "}
                <span className="text-sm font-normal text-slate-400">บาท</span>
              </p>

              <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-sm">
                <span className="text-slate-500">
                  คงเหลือ <b>{formatNumber(product.quantity)}</b> ชิ้น
                </span>

                {/* Ternary เปลี่ยน className ให้แต่ละสถานะมีสีต่างกัน */}
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    status === "มีสินค้าเพียงพอ"
                      ? "bg-green-100 text-green-700"
                      : status === "เหลือน้อย"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
