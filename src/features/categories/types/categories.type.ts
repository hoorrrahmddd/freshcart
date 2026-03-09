export type Category = {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;   
  updatedAt: string;
};

export type CategoriesMetadata = {
  currentPage: number;
  numberOfPages: number;
  limit: number;
};

export type CategoriesResponse = {
  results: number;
  metadata: CategoriesMetadata;
  data: Category[];
};