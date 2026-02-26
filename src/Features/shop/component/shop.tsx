// components/GetAllProducts.tsx
import ProductCard from "@/Features/Products/components/ProductCard";
import { getProducts } from "@/Features/Products/server/products.action";

export default async function GetAllProducts() {
  const response = await getProducts();

  return (
    <section className="py-10">
      <div className="container mx-auto">
        <div className="mb-6 text-sm text-gray-500">Showing {response.data.length} products</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {response.data.map((product) => (
            <ProductCard key={product._id} info={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
