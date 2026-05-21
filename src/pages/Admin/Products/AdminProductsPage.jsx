import { useState } from "react"

import {
    AddNewProductModal,
    AdminHeaderPage,
    AdminTablePage

}
from "./components"

export const AdminProductsPage = () => {
    const [showAddProductModal, setShowAddProductModal] = useState(false);
    return(
         <main className="flex-1 min-w-0 h-screen overflow-hidden flex flex-col">
          < AdminHeaderPage showModal= {() => setShowAddProductModal(true)} 
          />
          <section className="px-8 sm:px-6 lg:px-10 py-6 flex-1 overflow-y-auto">
            {/* FILTERS */}
              <div className="lg:col-span-12">
                <div className="rounded-2xl bg-white border border-gray-200/70 p-4 sm:p-5 flex flex-col h-full min-h-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold">Accessories</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Manage products, pricing, stock and visibility.
                      </p>
                    </div>

                      <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
                          <span className="w-2 h-2 rounded-full bg-gray-300" />
                        </div>
                        <input
                          placeholder="Search product..."
                          className="w-full sm:w-72 rounded-xl border bg-white pl-9 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10 focus:border-black/20"
                        />
                      </div>
                    </div>
                <AdminTablePage />
                {showAddProductModal && <AddNewProductModal hideModal = {() => setShowAddProductModal(false) }/>}
                </div>
              </div>

              {/* RIGHT PANEL */}
          
           
          </section>
        </main>
    

    )
} 