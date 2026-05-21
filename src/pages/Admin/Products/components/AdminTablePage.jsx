//RTK QUERY
import {
  useGetProductsQuery,
  useDeleteProductMutation
} from "@/redux/services/admin/products.Api"

import { DeleteIcon } from "@/components/icons";
import Swal from "sweetalert2";

export const AdminTablePage = () => {
  const { data, isLoading } = useGetProductsQuery();
  const [deleteProduct] = useDeleteProductMutation();

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id).unwrap();
      Swal.fire({
        title: "Deleted!",
        text: "Product deleted successfully!",
        icon: "success",
      });
    } catch {
      Swal.fire({
        title: "Error!",
        text: "Failed to delete product!",
        icon: "error",
      });
    }
  };

  if (isLoading) return <p className="p-5">Loading...</p>;

  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border flex-1 min-h-0 flex flex-col">
      <div className="overflow-x-auto">
        <table className="min-w-[900px] w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs tracking-widest text-gray-500">
              <th className="px-5 py-4">PRODUCT</th>
              <th className="px-1 py-4">CATEGORY</th>
              <th className="px-2 py-4">PRICE</th>
              <th className="px-2 py-4">STOCK</th>
              <th className="px-2 py-4 ">ACTIONS</th>
            </tr>
          </thead>

          <tbody className="divide-y bg-white">
            {/* ROW 1 */}
            {
              data?.products?.map(product => {
                return (

                  <tr key={product._id}
                    className="hover:bg-gray-50/60 transition">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl border bg-gray-100 bg-cover bg-center" 
                        style={{
                          backgroundImage: `url(${import.meta.env.VITE_IMAGE_URL + product.image})`
                        }}
                        />
                        <div>
                          <p className="font-semibold">{product.title}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-1 py-4">
                      <span className="inline-flex items-center rounded-full border bg-white px-3 py-1 text-xs font-semibold">
                        {product.category}
                      </span>
                    </td>

                    <td className="px-2 py-4 font-semibold">{product.price}</td>

                    <td className="px-2 py-4">
                      <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border bg-emerald-50 border-emerald-200 text-emerald-700">
                        {product.stock}
                      </span>

                    </td>
                    <td className="px-2 py-4">
                      <button onClick={() => handleDelete(product._id)} className="p-1.5 rounded-md hover:bg-red-100 text-red-600 transition-colors cursor-pointer" title="Delete">
                        <DeleteIcon />
                      </button>
                    </td>
                  </tr>

                )
              })
            }


          </tbody>
        </table>
      </div>








      {/* FOOT TABLE */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-4 bg-white border-t">
        <p className="text-xs text-gray-500">
          Showing <span className="font-semibold text-gray-900">1–4</span>{" "}
          of <span className="font-semibold text-gray-900">56</span> items
        </p>

        <div className="flex items-center gap-2">
          <button className="rounded-xl border bg-white px-3 py-2 text-xs font-semibold hover:bg-gray-50 transition">
            Prev
          </button>
          <button className="rounded-xl bg-black text-white px-3 py-2 text-xs font-semibold hover:bg-gray-900 transition">
            1
          </button>
          <button className="rounded-xl border bg-white px-3 py-2 text-xs font-semibold hover:bg-gray-50 transition">
            2
          </button>
          <button className="rounded-xl border bg-white px-3 py-2 text-xs font-semibold hover:bg-gray-50 transition">
            3
          </button>
          <button className="rounded-xl border bg-white px-3 py-2 text-xs font-semibold hover:bg-gray-50 transition">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}