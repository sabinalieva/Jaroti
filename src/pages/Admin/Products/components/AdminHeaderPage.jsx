export const AdminHeaderPage = ({showModal}) =>{
    return(
         <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
            <div className="px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs tracking-widest text-gray-400">
                  PRODUCTS / ACCESSORIES
                </p>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight truncate">
                  Accessories Management
                </h2>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
              

                <button 
                onClick={showModal}
                className="inline-flex items-center gap-2 rounded-xl bg-black text-white px-4 py-2 text-sm font-semibold hover:bg-gray-900 transition cursor-pointer">
                  + Add Product
                </button>
              </div>
            </div>
          </header>
    )
} 