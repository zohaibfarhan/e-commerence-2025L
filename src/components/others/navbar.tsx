import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import type { RootState } from "@/store";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export default function Navbar() {
  const totalItemCount = useSelector((state: RootState) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
      <div className="text-2xl font-bold text-blue-600">MyLogo</div>

      <div className="hidden md:flex gap-6 text-gray-700 text-base font-medium">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="outline" className="text-blue-600 border-blue-600 hover:bg-blue-600 hover:text-white">
          Login
        </Button>

        <Link to="/cart">
          <Button className="relative text-blue-600 border-blue-600 hover:bg-blue-600 hover:text-white">
            Cart
            {totalItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {totalItemCount}
              </span>
            )}
          </Button>
        </Link>

        <div className="md:hidden">
          <Menu className="w-6 h-6 text-gray-700" />
        </div>
      </div>
    </nav>
  );
}
