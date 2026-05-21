import { useNavigate } from "react-router";
import { IconCart } from "../icons/IconCart";
import { HeartIcon } from "../icons";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";

import { addToCart } from "@/redux/slices/cartSlice";
import { addToWishlist, removeFromWishlist } from "@/redux/slices/wishlistSlice";


const getId = (p) => p?._id ?? p?.id;



export const ProductCard = ({ product }) => {
if (!product) return null;

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const wishlistItems = useSelector((s) => s.wishlist.items);

  const id = getId(product);
  const isWished = wishlistItems.some((i) => getId(i) === id);

  const handleAddToCart = (p) => {
    dispatch(addToCart(p));

    Swal.fire({
      toast: true,
    
      position: "top-end",
      icon: "success",
      title: "Added to cart",
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
    });
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isWished) {
      dispatch(removeFromWishlist(id));
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "info",
        title: "Removed from wishlist",
        showConfirmButton: false,
        timer: 1200,
        timerProgressBar: true,
      });
    } else {
      dispatch(addToWishlist(product));
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Added to wishlist",
        showConfirmButton: false,
        timer: 1200,
        timerProgressBar: true,
      });
    }
  };

  const imgSrc = product?.image
  ? `${import.meta.env.VITE_IMAGE_URL}${product.image}`
  : "";

  return (
    <div className="group">
      <div className="relative bg-gray-100 rounded-xl overflow-hidden">
        {/* RIGHT ICONS */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
          {/* Wishlist */}
          <button
            type="button"
            onClick={toggleWishlist}
            className="w-11 h-11 bg-white hover:bg-red-500 hover:text-white rounded-xl flex items-center justify-center shadow cursor-pointer"
          >
            <HeartIcon
              className={`w-5 h-5 stroke-current ${isWished ? "fill-black" : "fill-none"}`}
            />
          </button>

          {/* Cart */}
          <button
            type="button"
            onClick={() => handleAddToCart(product)}
            className="w-11 h-11 bg-white hover:bg-red-500 hover:text-white rounded-xl flex items-center justify-center shadow cursor-pointer"
          >
            <IconCart />
          </button>
        </div>

        {/* IMAGE */}
        <img
          onClick={() => navigate(`/product/${product._id}`)}
          src={imgSrc}
          alt={product.title}
          className="cursor-pointer w-full h-[290px] object-cover"
        />
      </div>

      {/* TEXT */}
      <div className="mt-6">
        <p
         onClick={() => navigate(`/product/${product._id}`)}
          className="text-lg font-medium text-gray-900 hover:text-red-500 cursor-pointer"
        >
          {product.title}
        </p>
        <p className="mt-2 font-semibold text-gray-900">
          ${Number(product.price).toFixed(2)}
        </p>
      </div>
    </div>
  );
};