import { products } from "@/app/data/products";
import PageTitle from "@/components/PageTitle";
import ProductCard from "@/components/ProductCard";

const formatNumber = (n: number) => n.toLocaleString("th-TH");

export default function ProductsPage() {
  
  const totalItems = products.length;
  const grandTotal = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  return (
    <div>
      <PageTitle
        title="สินค้าทั้งหมด"
        subtitle={`ทั้งหมด ${formatNumber(totalItems)} รายการ มีมูลค่ารวม ${formatNumber(grandTotal)} บาท`}
      />

      {/* วนลูปและส่ง props */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}