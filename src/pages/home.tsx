
import ProductCard from "@/components/others/productcard";

function Home() {
  const products = [
    {
      title: "Wireless Headphones",
      image: "https://via.placeholder.com/150?text=Headphones",
      price: 2999,
    },
    {
      title: "Smart Watch",
      image: "https://via.placeholder.com/150?text=Watch",
      price: 1499,
    },
    {
      title: "Gaming Mouse",
      image: "https://via.placeholder.com/150?text=Mouse",
      price: 899,
    },
    {
      title: "Bluetooth Speaker",
      image: "https://via.placeholder.com/150?text=Speaker",
      price: 1999,
    },
    {
      title: "Fitness Tracker",
      image: "https://via.placeholder.com/150?text=Tracker",
      price: 1199,
    },
  ];


  return (
    <>
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            title={product.title}
            image={product.image}
            price={product.price}
          />
        ))}
      </div>

    </>
  );
}

export default Home;
