import { useState } from "react";
import { IconClose } from "@/components/icons";

//External Packages
import toast from "react-hot-toast";

//RTK Query
import { useCreateNewProductMutation } from "@/redux/services/admin/products.Api.js";

//Swal2
import Swal from "sweetalert2";

export const AddNewProductModal = ({ hideModal }) => {
  const [price, setPrice] = useState(null);
  const [category, setCategory] = useState(null);
  const [title, setTitle] = useState(null);
  const [stock, setStock] = useState(null);
  const [images, setImages] = useState([]);


  const [createNewProduct] = useCreateNewProductMutation();


  const handleImages = (e) => {
    setImages([...e.target.files]);
  };

 const handleSubmit = async () => {
  try {
    if (!title) {
      toast.error("Title is required");
      return;
    }
    if (!price) {
      toast.error("Price is required");
      return;
    }
    if (!stock) {
      toast.error("Stock is required");
      return;
    }
    if (!category) {
      toast.error("Category is required");
      return;
    }
    if (images.length === 0) {
      toast.error("File is required");
      return;
    }

    const formdata = new FormData();

    formdata.append("title", title);
    formdata.append("price", price);
    formdata.append("stock", stock);
    formdata.append("category", category);

    images.forEach((img) => {
      formdata.append("product", img);
    });

    console.log(title, price, stock, category);
    console.log(images);

    await createNewProduct(formdata).unwrap();

    Swal.fire({
      title: "Successfully!",
      text: "New product created!",
      icon: "success",
    });

    hideModal();
  } catch (error) {
    console.log(error);
    toast.error(error?.data?.message || "something went wrong");
  }
};

  return (
    <div
      onClick={hideModal}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/20"
    >
      <div
        onClick={hideModal}
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px] z-0"
      />
      <div className="relative w-full flex items-center justify-center p-4">
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-3xl max-h-[calc(100vh-2rem)] rounded-3xl bg-white shadow-2xl border border-gray-100 overflow-hidden flex flex-col"
        >
          {/* HEADER */}
          <div className="flex items-center justify-between px-6 py-5 border-b">
            <button>
              <h2 className="text-xl font-semibold tracking-tight text-gray-900">
                Add new product
              </h2>
            </button>

            <button
              onClick={hideModal}
              aria-label="Close modal"
              type="button"
              className="w-10 h-10 rounded-xl border border-gray-200 hover:bg-gray-50 active:scale-[0.98] transition flex items-center justify-center cursor-pointer"
            >
              <IconClose />
            </button>
          </div>

          {/* BODY */}
          <div className="p-6 overflow-y-auto flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* LEFT */}
              <div className="space-y-5">
                <div>
                  <label className="text-sm font-semibold text-gray-900">
                    Title
                  </label>
                  <input
                    onInput={({ target }) => setTitle(target.value)}
                    type="text"
                    placeholder="e.g. Gold Ring"
                    className="mt-2 w-full h-12 rounded-xl border border-gray-200 px-4 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-4 focus:ring-red-100 focus:border-red-300 transition"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-900">
                      Price
                    </label>
                    <div className="mt-2 relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                        $
                      </span>
                      <input
                        onInput={({ target }) => setPrice(target.value)}
                        type="text"
                        placeholder="0.00"
                        className="w-full h-12 rounded-xl border border-gray-200 pl-10 pr-4 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-4 focus:ring-red-100 focus:border-red-300 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-900">
                      Stock
                    </label>
                    <input
                      onChange={({ target }) => setStock(target.value)}
                      type="text"
                      placeholder="e.g. 12"
                      className="mt-2 w-full h-12 rounded-xl border border-gray-200 px-4 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-4 focus:ring-red-100 focus:border-red-300 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-900">
                    Category
                  </label>
   <select
  value={category}
  onChange={({ target }) => setCategory(target.value)}
  className="mt-2 w-full h-12 rounded-xl border border-gray-200 px-3 text-gray-900 outline-none focus:ring-4 focus:ring-red-100 focus:border-red-300 transition bg-white cursor-pointer"
>
  <option value="">
    Select category
  </option>
  <option value="accessories">Accessories</option>
  <option value="jewelry">Jewelry</option>
  <option value="handbags">Handbags</option>
</select>
                </div>
              </div>

              {/* RIGHT */}
              <div className="space-y-5">
                <div>
                  <label className="text-sm font-semibold text-gray-900">
                    Images
                  </label>

                  <div className="mt-2 rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-5">
                    <div className="flex items-start gap-4">
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">
                          Upload product images
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                          Drag & drop or click the button.
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <label className="inline-flex cursor-pointer items-center justify-center rounded-2xl bg-black px-6 py-4 text-white font-semibold">
                            Choose files
                            <input
                              type="file"
                              multiple
                              onChange={handleImages}
                              className="hidden"
                            />
                          </label>

                          <button
                            type="button"
                            onClick={() => setImages([])}
                            className="h-11 px-5 rounded-xl border border-gray-200 bg-white text-gray-900 font-semibold hover:bg-gray-50 active:scale-[0.98] transition cursor-pointer"
                          >
                            Remove all
                          </button>
                        </div>

                        <p className="mt-3 text-sm text-gray-500">
                          {images.length > 0
                            ? `${images.length} file selected`
                            : "No file chosen"}
                        </p>

                        <div className="mt-3 space-y-1 text-sm text-gray-500">
                          {images.length > 0 &&
                            images.map((file, index) => (
                              <p key={index}>{file.name}</p>
                            ))}
                        </div>
                      </div>
                    </div>

                    {/* Preview placeholders */}
                    {/* <div className="mt-5 grid grid-cols-3 gap-3">
                      {[1, 2, 3].map((x) => (
                        <div
                          key={x}
                          className="aspect-square rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-gray-400"
                        >
                          Preview
                        </div>
                      ))}
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="px-6 py-5 border-t bg-white">
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-end">
              <button
                onClick={hideModal}
                className="h-12 px-6 rounded-xl border border-gray-200 bg-white text-gray-900 font-semibold hover:bg-gray-50 active:scale-[0.98] transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="h-12 px-6 rounded-xl bg-black text-white font-semibold hover:bg-gray-900 active:scale-[0.98] transition cursor-pointer"
              >
                Save product
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};