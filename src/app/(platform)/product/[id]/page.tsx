import ProductDetailsScreen from "@/Features/Products/screens/product-details.screen";

type ProjectDetailsPageProps={
  params: Promise<{id : string}>
}

export default  async function ProductDetailsPage({params}:ProjectDetailsPageProps){
  const {id}= await params;

  return<>
  <ProductDetailsScreen productId={id}/>
  </>

}
