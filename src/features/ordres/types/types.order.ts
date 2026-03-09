export type OrderResponse = {
  shippingAddress: ShippingAddress;
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: string;
  isPaid: boolean;
  isDelivered: boolean;
  _id: string;
  user: User;
  cartItems: CartItem[];
  createdAt: string;
  updatedAt: string;
  id: number;
  __v: number;
};

export type ShippingAddress = {
  details: string;
  phone: string;
  city: string;
};

export type User = {
  _id: string;
  name: string;
  email: string;
  phone: string;
};

export type CartItem = {
  count: number;
  price: number;
  _id: string;
  product: Product;
};

export type Product = {
  _id: string;
  title: string;
  imageCover: string;
  ratingsAverage: number;
  ratingsQuantity: number;
  id: string;
  category: Category;
  brand: Brand;
  subcategory: SubCategory[];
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

export type SubCategory = {
  _id: string;
  name: string;
  slug: string;
  category: string;
};