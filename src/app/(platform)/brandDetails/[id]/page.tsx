import { getBrandById, getBrandProducts } from "../../../../features/brands/server/brands.actions";
import ProductCard from "../../../../features/Products/companents/ProductCard";
import { Product } from "../../../../features/Products/types/product.type";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;

  // Fetch brand details and products in parallel
  const [brandResponse, productsResponse] = await Promise.all([
    getBrandById(id),
    getBrandProducts(id)
  ]);

  const brandName = brandResponse.data.name;
  const products = productsResponse.data;

  return (
    <div className="container py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {brandName}
        </h1>
        <div className="h-1 w-16 bg-linear-to-r from-blue-500 to-purple-500 rounded-full" />
        {brandName && (
          <p className="text-gray-600 text-sm sm:text-base mt-3">
            Products in this brand
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {products.map((product: Product) => (
          <ProductCard key={product._id} info={product} />
        ))}
      </div>
    </div>
  );
}