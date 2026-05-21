import { IconClose } from "../icons";
import { useNavigate } from "react-router-dom";


export const CartModal = ({ onClose }) => {
     const navigate = useNavigate();
  return (
   <div 
    onClick={onClose}
    className="fixed  inset-0 z-50 flex items-center justify-center bg-black/60"
      >
         <div
        onClick = {(e)=> e.stopPropagation()}
        className="w-[520px] bg-white p-6 rounded-3xl"
        >
        <div className="flex items-center justify-between pb-4 border-b ">
          <h2 className="text-lg font-semibold">
            PRODUCT IS ADDED TO CART
          </h2>

          <div
            onClick={onClose}
            className="w-10 h-10 bg-black text-white rounded-2xl flex items-center justify-center cursor-pointer"
          >
            <IconClose />
          </div>
        </div>

       
        <div className="flex gap-6 py-6">
          <img
            src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2022/03/03.jpg"
            className="w-28 h-28 object-contain bg-gray-100"
          />
          <div>
            <p className="text-lg font-medium">
              Gold–Plated Pearl Drop Earrings
            </p>
            <p className="mt-2 font-semibold">$179.99</p>
          </div>
        </div>

        
        <div className="flex gap-4 pt-4 border-t">
          <button onClick={()=> navigate("/cart")}
          className="flex-1 bg-red-700 text-white py-4 rounded-full font-semibold cursor-pointer">
            VIEW CART
          </button>
          <button className="flex-1 bg-black text-white py-4 rounded-full font-semibold">
            CHECKOUT
          </button>
        </div>

      </div>
    </div>
  );
};
