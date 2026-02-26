
export interface SubCategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

export interface ProductCategory {
  _id: string;
  name: string;
  slug: string;
  image: string;
}
export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}
export interface Product {   
  _id: string;
  id: string;
  title: string;
  availableColors?: string[];
  slug: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount?: number;
  sold: number;
  images: string[];
  imageCover: string;
  subcategory: SubCategory[];
  category: ProductCategory;
  brand: Brand;
  ratingsQuantity: number;
  ratingsAverage: number;
  createdAt: string;
  updatedAt: string;
}
export interface ProductsMetaData {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  nextPage?: number;
}

export interface ProductsResponse {
  results: number;
  metadata: ProductsMetaData;
  data: Product[];
}

export interface SingleProductResponse{
    data:Product;
}
