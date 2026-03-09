
export type CartResponse = {
  status: string;
  message?: string;
  numOfCartItems: number;
  cartId: string;
  data: CartData;
};

export type CartData = {
  _id: string;
  cartOwner: string;
  products: CartProduct[];
  createdAt: string;
  updatedAt: string;
  __v: number;
  totalCartPrice: number;
};

export type CartProduct = {
  count: number;
  _id: string;
  product: Product;
  price: number;
};

export type Product = {
  subcategory: SubCategory[];
  _id: string;
  title: string;
  quantity: number;
  imageCover: string;
  category: Category;
  brand: Brand;
  ratingsAverage: number;
  id: string;
};

export type SubCategory = {
  _id: string;
  name: string;
  slug: string;
  category: string;
};

export type Category = {
  _id: string;
  name: string;
  slug: string;
  image: string;
};

export type Brand = {
  _id: string;
  name: string;
  slug: string;
  image: string;
};