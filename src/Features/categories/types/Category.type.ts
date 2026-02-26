// Single Category
export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;   // ممكن تحوليها Date بعدين لو هتعملي parsing
  updatedAt: string;
}

// Metadata
export interface CategoriesMetadata {
  currentPage: number;
  numberOfPages: number;
  limit: number;
}

// Full Response
export interface CategoriesResponse {
  results: number;
  metadata: CategoriesMetadata;
  data: Category[];
}
