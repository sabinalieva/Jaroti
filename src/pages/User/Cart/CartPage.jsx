import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { changeCount, removeFromCart, clearCart } from "@/redux/slices/cartSlice";
import { DeleteIcon } from "@/components/icons";

export const CartPage = () => {
  const dispatch = useDispatch();
  const cart = useSelector((s) => s.cart.items);
  const wishlist = useSelector((s) => s.wishlist.items);

  // ✅ id-ni həm id, həm _id-dən götürsün
  const getId = (p) => p?._id ?? p?.id;

  const total = cart.reduce((sum, i) => {
    const count = i.count ?? 1;
    return sum + Number(i.price) * count;
  }, 0);

  // ================= EMPTY CART =================
  if (cart.length === 0) {
    return (
      <section className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-8">
          <p className="text-sm text-gray-400">
            <Link to="/" className="hover:text-black transition">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Shopping Cart</span>
          </p>

          <h1 className="mt-8 text-2xl font-bold">Shopping Cart</h1>
        </div>

        <div className="max-w-7xl mx-auto px-6 text-center mt-16">
          <p className="text-lg text-gray-700">Your cart is currently empty.</p>

          <Link
            to="/shop"
            className="mt-10 inline-flex px-8 py-4 rounded-full bg-black text-white font-semibold"
          >
            RETURN TO SHOP
          </Link>
        </div>
      </section>
    );
  }

  // ================= FULL CART =================
  return (
    <section className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <h1 className="text-2xl font-bold">Shopping Cart</h1>

        <button
          type="button"
          onClick={() => dispatch(clearCart())}
          className="cursor-pointer hover:text-red-500 mt-4 px-4 py-2 border rounded-lg text-sm"
        >
          Clear cart
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 grid lg:grid-cols-[1fr_320px] gap-10">
        {/* ITEMS */}
        <div className="space-y-4">
          {cart.map((item) => {
            const id = getId(item); 
            const count = item.count ?? 1;
            const lineTotal = Number(item.price) * count;

          const imgSrc = `${import.meta.env.VITE_IMAGE_URL}${item.image}`;

            return (
              <div key={id} className="flex gap-5 border rounded-xl p-4">
                <img
                  src={imgSrc}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://demo.theme-sky.com/jaroti/wp-content/uploads/2022/03/03.jpg";
                  }}
                  className="w-20 h-20 object-contain bg-gray-50 rounded-lg"
                  alt={item.title}
                />

                <div className="flex-1">
                  <p className="font-semibold">{item.title}</p>

                  <p className="text-sm text-gray-500">
                    ${Number(item.price).toFixed(2)}
                  </p>

                  <div className="flex items-center gap-2 mt-3">
                    <button
                      type="button"
                      onClick={() => dispatch(changeCount({ id, delta: -1 }))}
                      className="cursor-pointer w-8 h-8 border rounded"
                    >
                      -
                    </button>

                    <span className="font-semibold">{count}</span>

                    <button
                      type="button"
                      onClick={() => dispatch(changeCount({ id, delta: 1 }))}
                      className=" cursor-pointer w-8 h-8 border rounded"
                    >
                      +
                    </button>

                    <button
                      type="button"
                      onClick={() => dispatch(removeFromCart(id))}
                      className=" cursor-pointer ml-4 text-red-600 text-sm"
                    >
                      <DeleteIcon />
                    </button>
                  </div>
                </div>

                <div className="font-bold">${lineTotal.toFixed(2)}</div>
              </div>
            );
          })}
        </div>

        {/* SUMMARY */}
        <div className="border rounded-xl p-6 h-fit">
          <p className="font-bold text-lg">Order summary</p>

          <div className="flex justify-between mt-4 text-sm">
            <span>Items</span>
            <span>{cart.reduce((s, i) => s + (i.count ?? 1), 0)}</span>
          </div>

          <div className="flex justify-between mt-2">
            <span>Total</span>
            <span className="font-bold">${total.toFixed(2)}</span>
          </div>

          <button type="button" className="mt-6 w-full bg-black text-white py-3 rounded-full">
            CHECKOUT
          </button>

          <Link
            to="/shop"
            className="block text-center mt-3 py-3 bg-gray-100 rounded-full"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      </div>
    </section>
  );
};