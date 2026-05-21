import { IconMapPin } from "@/components/icons";
import { IconClose } from "@/components/icons";
import { Link } from "react-router";
import { NavLink } from "react-router";
import { useNavigate } from "react-router";
import { useState } from "react";
import { SearchIcon } from "@/components/icons";
import { useSelector } from "react-redux";



export const Header = ({ onChange }) => {


const cartItems = useSelector((s) => s.cart.items);
const wishlistItems = useSelector((s) => s.wishlist.items);

const cartCount = cartItems.reduce((sum, i) => sum + (i.count ?? 1), 0);
const wishlistCount = wishlistItems.length;

  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const values = [
    "Ring",
    "Necklace",
    "Bracelet",
    "Earning",
    "Handbags"]
  const filteredValues = values.filter(v => v.toLowerCase().includes(query.toLowerCase().trim()));
  const [show, setShow] = useState(false);

  return (
    <header className="font-albert font-medium w-full bg-white">
      <div className="flex justify-between items-center px-4 ">

 
        <div className="flex items-center gap-4">

      
          <div className="relative">
            {!show}
            <button
              onClick={() => setShow(true)}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:text-red-500"
            >

              <SearchIcon />
            </button>

 
            {show && (
              <div className="fixed top-0 z-50 bg-white">
                <div className="top-0 left-0 w-screen bg-white  h-[100px]">
                  <div className="px-4">
                    <div className="bg-white p-4 ">
                      <div className="relative">
                        <input
                          autoFocus
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          placeholder="Search for products..."
                          className="w-full text-lg border px-3 py-2 rounded-lg outline-none"

                        />

                        <button
                          onClick={() => {
                            setShow(false);
                            setQuery("");
                          }}
                          className="absolute right-3 top-1/2 -translate-y-1/2 hover:text-red-500 cursor-pointer"
                        >
                          <IconClose />
                        </button>
                      </div>

                      {/* NƏTİCƏLƏR */}
                      {query && (
                        <div className="w-full mt-2 bg-white shadow-lg rounded-lg overflow-hidden">
                          {filteredValues.length > 0 ? (
                            filteredValues.map((v, i) => (
                              <button
                                onClick={() => {
                                  onChange(v)
                                  setShow(false)
                                }}
                                key={i}
                                className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                              >
                                {v}
                              </button>
                            ))
                          ) : (
                            <div className="px-3 py-2 text-gray-400">Not found</div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* FIND STORE */}
          <IconMapPin />
          <Link className="hover:text-red-500">
            FIND STORE
          </Link>
        </div>

        {/* ================= LOGO ================= */}
        <div className="flex justify-center py-5">
          <Link to="/">
            <img
              src="https://demo.theme-sky.com/jaroti/wp-content/themes/jaroti/images/logo.png"
              className="h-10"
              alt="Jaroti logo"
            />
          </Link>
        </div>

        {/* -------- SAĞ TƏRƏF -------- */}
        <div className="flex items-center gap-4">

          {/* NEED HELP */}
          <span className="hover:text-red-500 cursor-pointer hidden md:block text-sm font-albert font-bold">
            NEED HELP?
          </span>

          {/* User */}
          <button
            onClick={() => navigate("/register")}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:text-red-500 cursor-pointer"
          >
            <i className="fa-regular fa-user"></i>
          </button>

          {/* Wishlist */}
          <button
            onClick={() => navigate("/wishlist")}
            className="relative w-9 h-9 rounded-full flex items-center justify-center hover:text-red-500 cursor-pointer"
          >
            <i className="fa-regular fa-heart"></i>
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] px-1 rounded-full">
                {wishlistCount}
              </span>
            )}

          </button>

          {/* Cart */}
          <button
            onClick={() => navigate("/cart")}

            className="relative w-9 h-9 rounded-full flex items-center justify-center hover:text-red-500 cursor-pointer"
          >
            <i className="fa-solid fa-cart-shopping"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] px-1 rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* NAV */}
      <nav className="flex justify-center gap-8 pb-4 text-[15px] cursor-pointer">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex items-center gap-1 ${isActive ? "text-red-500" : "hover:text-red-500"
            }`
          }
        >
          Home
        </NavLink>

        <Link
          to="/shop/jewelry"
          className="flex items-center gap-1 hover:text-red-500"
        >
          Jewelry
        </Link>

        <Link
          to="/shop/handbags"
          className="flex items-center gap-1 hover:text-red-500"
        >
          Handbags
        </Link>

        <Link
          to="/shop/accessories"
          className="flex items-center gap-1 hover:text-red-500"
        >
          Accessories
        </Link >


        <Link to="/about" className="hover:text-red-500">
          About
        </Link>

      </nav>
    </header>
  )
}
