import { useState } from "react";
import { useEffect } from "react";
export const Pagination = ({ totalPages = 3, currentPage, setCurrentPage }) => {
     useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [currentPage]);
   const handlePageChange = (page) => {
  
    setCurrentPage(page);
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <div className="flex items-center justify-center gap-6 mt-20 mb-10">
      <button
        onClick={prevPage}
        className="flex items-center justify-center w-10 h-10 text-lg text-gray-900 transition rounded-full hover:bg-black hover:text-white"
      >
        <i className="bi bi-chevron-double-left"></i>
      </button>

      {[...Array(totalPages)].map((_, index) => {
        const page = index + 1;

        return (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition
              ${
                currentPage === page
                  ? "bg-black text-white"
                  : "text-gray-900 hover:bg-black hover:text-white"
              }
            `}
          >
            {page}
          </button>
        );
      })}

      <button
        onClick={nextPage}
        className="flex items-center justify-center w-10 h-10 text-lg text-gray-900 transition rounded-full hover:bg-black hover:text-white"
      >
        <i className="bi bi-chevron-double-right"></i>
      </button>
    </div>
  );
};