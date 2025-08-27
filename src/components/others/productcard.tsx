import { useDispatch } from "react-redux";
import { addToCart } from "../../store/slices/cartslice";
import { Button } from "../ui/button";

interface ProductCardProps {
  title: string;
  image: string;
  price: number;
}

export function ProductCard({
  title,
  image,
  price,
}: ProductCardProps) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart({ title, price }));
  };

  return (
    <div className="border rounded-2xl shadow-md p-4 bg-white flex flex-col items-center">
      <img
        src={image}
        alt={title}
        className="w-40 h-40 object-cover rounded-md mb-4"
      />
      <h2 className="text-lg font-semibold mb-2 text-center">{title}</h2>
      <p className="text-gray-600 text-sm mb-4">Rs {price}</p>
      <Button
        onClick={handleAddToCart}
        className="bg-blue-600 text-white hover:bg-blue-700"
      >
        Add to Cart
      </Button>
    </div>
  );
}

export default ProductCard;
