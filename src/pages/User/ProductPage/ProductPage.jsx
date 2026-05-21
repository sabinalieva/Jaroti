import {
  FacebookIcon,
  TwitterIcon,
  PinterestIcon,
} from "@/components/icons";
import { ShareIcon } from "@/components/icons/ShareIcon";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link, useParams } from "react-router-dom"; // ✅ DÜZƏLDİ
import Swal from "sweetalert2";
import { useEffect, useState } from "react";
import { addToCart } from "@/redux/slices/cartSlice.js";
import { addToWishlist, removeFromWishlist } from "@/redux/slices/wishlistSlice.js";
import { useGetProductsQuery } from "@/redux/services/admin/products.Api";

const getId = (p) => p?._id ?? p?.id;

export const ProductPage = () => {
  const { id } = useParams();
  const { data, isLoading } = useGetProductsQuery();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlistItems = useSelector((s) => s.wishlist.items);

  const [selectedImage, setSelectedImage] = useState("");
  const [images, setImages] = useState([]);
  const product = data?.products?.find((p) => String(p._id) === String(id));

  const gallery = product?.images?.length
    ? product.images
    : product?.image
      ? [product.image, product.image, product.image]
      : [];

  useEffect(() => {
    if (gallery.length > 0) {
      setSelectedImage(gallery[0]);
    }
  }, [gallery]);

  if (isLoading) return <p className="p-5">Loading...</p>;
  if (!product) return <p>Product not found</p>;

  const productId = getId(product);
  const isWished = wishlistItems.some((i) => getId(i) === productId);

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

  const toggleWishlist = () => {
    if (isWished) {
      dispatch(removeFromWishlist(productId));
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

  return (
    <section className="bg-white">
      <div className="px-6 py-12 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

          {/* LEFT */}
          <div className="grid grid-cols-[90px_1fr] gap-6">
            <div className="space-y-4">
              {gallery.map((img, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedImage(img)}
                  className="overflow-hidden bg-white border rounded-md cursor-pointer"
                >
                  <img
                    src={`${import.meta.env.VITE_IMAGE_URL}${img}`}
                    className="object-cover w-full h-24"
                    alt={product.title}
                  />
                </div>
              ))}
            </div>

            <div className="relative overflow-hidden rounded-xl bg-gray-50">
              <img
                src={`${import.meta.env.VITE_IMAGE_URL}${selectedImage}`}
                className="object-contain w-full h-full"
                alt={product.title}
              />
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <h1 className="mt-3 text-4xl font-extrabold">{product.title}</h1>

            <div className="flex items-end gap-4 mt-4">
              <span className="text-5xl font-extrabold">
                ${Number(product.price).toFixed(2)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleAddToCart(product)}
              className="w-full mt-8 text-white bg-black rounded-full h-14"
            >
              ADD TO CART
            </button>

            <button onClick={toggleWishlist} className="mt-4">
              {isWished ? "Remove from wishlist" : "Add to wishlist"}
            </button>

            {/* Share */}
            <div className="relative flex items-center gap-2 mt-6 cursor-pointer group hover:text-red-500">
              <ShareIcon className="w-5 h-5" /> Share

              <div className="absolute flex gap-3 ml-3 transition opacity-0 left-full group-hover:opacity-100">
                <FacebookIcon />
                <TwitterIcon />
                <PinterestIcon />
              </div>
            </div>

            <div className="pt-6 mt-8 text-sm border-t">
              <span className="font-bold">BRANDS:</span> Guess
            </div>

            <div className="mt-6 text-sm">
              <Link to="/shop">← Back to shop</Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};