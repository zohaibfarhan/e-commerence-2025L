// src/pages/Cart.tsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  clearCart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
} from "@/store/slices/cartslice";
import { Button } from "@/components/ui/button";
import type { RootState } from "@/store";

const Cart: React.FC = () => {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">Your Cart</h1>

      {items.length === 0 ? (
        <p className="text-gray-500 text-lg">🛒 Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center p-4 border rounded-lg bg-white shadow-sm"
            >
              <div className="flex flex-col">
                <p className="font-semibold text-lg">{item.title}</p>
                <p className="text-sm text-gray-600">Rs {item.price} each</p>
              </div>

              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => dispatch(decreaseQuantity(item.title))}
                >
                  −
                </Button>
                <span className="font-semibold">{item.quantity}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => dispatch(increaseQuantity(item.title))}
                >
                  +
                </Button>
              </div>

              <div className="flex items-center gap-4">
                <p className="text-blue-600 font-semibold">
                  Rs {item.price * item.quantity}
                </p>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => dispatch(removeItem(item.title))}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center mt-6 pt-4 border-t">
            <span className="text-lg font-medium">Total:</span>
            <span className="text-xl font-bold text-blue-700">
              Rs {totalPrice}
            </span>
          </div>

          <Button
            variant="destructive"
            className="mt-6"
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </Button>
        </div>
      )}
    </div>
  );
};


export default Cart