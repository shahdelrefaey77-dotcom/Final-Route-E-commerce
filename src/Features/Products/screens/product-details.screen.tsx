import ProductDetails from "../components/productDetails";
import ProductInfo from "../components/ProductDetails/ProductInfo";
import ReleatedProducts from "../components/ReleatedProducts";
import { getProductById, getProductsByCategory } from "../server/products.action";

export default async function ProductDetailsScreen({
  productId,
}: {
  productId: string;
}) {

  // 1️⃣ نجيب المنتج مرة واحدة بس
  const productResponse = await getProductById({ id: productId });
  const product = productResponse.data;

  // 2️⃣ نجيب المنتجات من نفس الكاتيجوري
  const relatedResponse = await getProductsByCategory(product.category._id);

  // 3️⃣ نشيل المنتج الحالي
  const relatedProducts = relatedResponse.data.filter(
    (p) => p._id !== product._id
  );

  return (
    <>
      <ProductInfo product={product} />
      <ProductDetails info={product} />
      <ReleatedProducts products={relatedProducts} />
    </>
  );
}