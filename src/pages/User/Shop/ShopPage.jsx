import { Link, useParams } from "react-router-dom";
import { ArrowDown } from "@/components/icons";
import { DropDown } from "@/components/ui/DropDown";
import { Pagination } from "@/components/ui/Pagination";
import { ProductCard } from "@/components/ui/ProductCard";
import { useGetProductsQuery } from "@/redux/services/admin/products.Api";
import { useState } from "react"; // NEW

export const ShopPage = () => {
  const [currentPage, setCurrentPage] = useState(1); // NEW
  const productsPerPage = 8; // NEW

  const { data, isLoading } = useGetProductsQuery();
  const { category } = useParams();

  if (isLoading) return <p className="p-5">Loading...</p>;

  const filteredProducts = category
    ? data?.products?.filter((p) => {
        const productCategory = p?.category?.toLowerCase().trim();
        const urlCategory = category?.toLowerCase().trim();

        if (urlCategory === "handbags") {
          return productCategory.includes("handbags");
        }

        return productCategory === urlCategory;
      })
    : data?.products;

  // NEW
  const totalPages = Math.ceil((filteredProducts?.length || 0) / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;

  const displayProducts = filteredProducts?.slice(startIndex, endIndex); // NEW

  return (
    <div className="bg-white">
      <div className="px-6 py-10 mx-auto max-w-7xl">
        <p className="text-sm text-gray-400">
          <Link to="/" className="transition cursor-pointer hover:text-black">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link
            to="/shop/accessories"
            className="transition cursor-pointer hover:text-black"
          >
            Shop
          </Link>
          <span className="mx-2">/</span>
          <span className="text-red-500">
            {category
              ? category.charAt(0).toUpperCase() + category.slice(1)
              : "Shop"}
          </span>
        </p>

        <h1 className="mt-8 text-3xl font-bold tracking-tight ">
          {category
            ? category.charAt(0).toUpperCase() + category.slice(1)
            : "Shop"}
        </h1>

        {/* <div className="flex items-center justify-between gap-8 mt-12">
          <div className="flex flex-wrap items-center gap-x-12 gap-y-6">
            <DropDown />

            <button className="flex items-center gap-2 text-sm font-bold tracking-widest text-black">
              COLOR<ArrowDown />
            </button>

            <button className="flex items-center gap-2 text-sm font-bold tracking-widest text-black">
              BRAND<ArrowDown />
            </button>

            <button className="flex items-center gap-2 text-sm font-bold tracking-widest text-black">
              MATERIALS <ArrowDown />
            </button>

            <button className="flex items-center gap-2 text-sm font-bold tracking-widest text-black">
              GEMSTONES <ArrowDown />
            </button>

            <button className="flex items-center gap-2 text-sm font-bold tracking-widest text-black">
              STYLE <ArrowDown />
            </button>
          </div>

          <button className="flex items-center gap-2 text-sm font-bold tracking-widest text-black">
            SORT BY LATEST<ArrowDown />
          </button>
        </div> */}

        <div className="grid grid-cols-1 gap-10 mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {displayProducts?.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>

        <div className="h-14" />
      </div>

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};