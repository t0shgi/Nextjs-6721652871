// Layout เฉพาะหน้า /products (ซ้อนอยู่ใน Root Layout)
export default function ProductsLayout({ children }: LayoutProps<"/products">) {
  return (
    <div className="rounded-xl border-2 border-dashed border-blue-400 bg-white p-6">
      {children}
    </div>
  );
}
