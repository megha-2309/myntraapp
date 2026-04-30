import ProductCard from "./ProductCard";

interface Product {
  id: string;
  _id?: string;
  name: string;
  brand?: string;
  image: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: string;
  mainCategory?: string;
  badge?: string;
  isNew?: boolean;
  rating?: number;
  reviews?: number;
  isFavorite?: boolean;
}

interface ProductGridProps {
  products: Product[];
}

const ProductGrid = ({ products }: ProductGridProps) => {
  return (
    <div className="grid grid-cols-2 gap-4 px-4 pb-24">
      {products.map((product, index) => (
        <div
          key={product.id}
          style={{ animationDelay: `${index * 50}ms` }}
          className="animate-slide-up"
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
