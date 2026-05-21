import { Link } from "react-router-dom";
import { ArrowDown } from "@/components/icons";

export const DropDown = () => {
  return (
    <div className="relative group inline-block">

      {/* BUTTON */}
      <button
        className="flex items-center text-sm font-bold tracking-widest"
      >
        CATEGORIES
        <ArrowDown className=" group-hover:rotate-180" />
      </button>

      {/* DROPDOWN MENU */}
      <div
        className="
          absolute left-0 top-full
          w-56 bg-white shadow-2xl py-4
          
          opacity-0 invisible translate-y-2
          group-hover:opacity-100 
          group-hover:visible
          group-hover:translate-y-0
          
          transition-all duration-300
          z-50
        "
      >
        <Link
          to="/shop/rings"
          className="block px-6 py-2 hover:text-red-500 transition"
        >
          Accessories
        </Link>

        <Link
          to="/shop/bracelets"
          className="block px-6 py-2 hover:text-red-500 transition"
        >
          Bracelets
        </Link>

        <Link
          to="/shop/earrings"
          className="block px-6 py-2 hover:text-red-500 transition"
        >
          Earrings
        </Link>

        <Link
          to="/shop/necklaces"
          className="block px-6 py-2 hover:text-red-500 transition"
        >
          Necklaces
        </Link>



        <Link to="/shop/bodyJewelry"
          className="block px-6 py-2 hover:text-red-500 transition">
          Body Jewelry
        </Link>

        <Link to="/shop/glasses"
          className="block px-6 py-2 hover:text-red-500 transition">
          Glasses
        </Link>

        <Link to="/shop/handbags"
          className="block px-6 py-2 hover:text-red-500 transition">
          Handbags
        </Link>


        <Link to="/shop/Anklets"
          className="block px-6 py-2 hover:text-red-500 transition">
          Anklets
        </Link>

        <div />
      </div>
    </div>
  );
}


// Accessories(33)
// Anklets(5)
// Body Jewelry(13)
// Bracelets(5)
// Earrings(8)
// Glasses(4)
// Handbags(9)
// Jewelry(20)
// Necklaces(3)
// New in(23)
// Pendants(3)
// Piercings(8)
// Rings(4)
// Watches(4)