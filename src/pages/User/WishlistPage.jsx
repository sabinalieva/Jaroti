import { Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { removeFromWishlist } from "@/redux/slices/wishlistSlice";
import { addToCart } from "@/redux/slices/cartSlice";
import { DeleteIcon } from "@/components/icons";

export const WishlistPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((s) => s.wishlist.items);

  return (
    <div className="w-full bg-white">
      <div className="px-6 py-10 mx-auto max-w-7xl">
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <Link to="/" className="transition hover:text-black">
            Home
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900">Wishlist</span>
        </div>

        <h1 className="mt-10 text-3xl font-extrabold tracking-tight text-gray-900">
          Wishlist
        </h1>

        <div className="grid grid-cols-12 py-8 text-sm font-medium text-gray-500">
          <div className="col-span-6">Product name</div>
          <div className="col-span-3 text-center">Price</div>
          <div className="col-span-3 text-right">Stock status</div>
        </div>

        <div className="border-t border-gray-200" />

        {items.length === 0 ? (
          <div className="py-10 pb-20 text-base text-gray-900">
            No products added to the wishlist
          </div>
        ) : (
          <div className="border-t border-gray-200">
            {items.map((p) => (
              <div
                key={p._id ?? p.id}
                className="grid items-center grid-cols-12 py-6 text-sm border-b"
              >
                <div className="flex items-center col-span-6 gap-6">
                  <button
                    onClick={() => dispatch(removeFromWishlist(p._id ?? p.id))}
                    className="text-xl text-gray-400 cursor-pointer hover:text-red-500"
                  >
                    <DeleteIcon />
                  </button>
<img
  src={import.meta.env.VITE_IMAGE_URL + p.image}
  alt={p.title}
  className="object-contain w-20 h-20 bg-gray-100 rounded"
/>
                  <span className="font-medium">{p.title}</span>
                </div>

                <div className="col-span-3 font-semibold text-center">
                  ${p.price}
                </div>

                <div className="flex items-center justify-end col-span-3 gap-6">
                  <span className="text-green-600">In stock</span>

                  <button
                    onClick={() => {
                      dispatch(addToCart(p));
                      navigate("/cart");
                    }}
                    className="px-6 py-2 text-xs font-semibold text-white bg-black rounded-full"
                  >
                    ADD TO CART
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};