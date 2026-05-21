import { Link } from "react-router";
import hero1 from "@/assets/image/hero1.png";
import pearl from "@/assets/image/pearl.png";
import hero2 from "@/assets/image/hero2.png";
import foto1 from "@/assets/image/foto1.jpg";
import foto2 from "@/assets/image/foto2.jpg";
import foto3 from "@/assets/image/foto3.jpg";
import foto4 from "@/assets/image/foto4.jpg";
import foto5 from "@/assets/image/foto5.jpg";
import foto6 from "@/assets/image/foto6.jpg";
import { ArrowIcon } from "@/components/icons";
import { DoubleIcon } from "@/components/icons";
import { ProductCard } from "@/components/ui";


export const HomePageSection = () => {
  return (
    <>
      <div className="grid items-start grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="mt-22 lg:col-span-5 pt-2">
          <h1 className="text-center flex justify-center text-3xl font-black leading-[1.05]">
            Ring Packs and <br /> Matching Sets
          </h1>

          <p className="flex justify-center mt-5 text-sm font-medium tracking-wide text-slate-700">
            NOW ONLY $7 – LIMITED TIME ONLY
          </p>

          <div className="mt-7 flex justify-center">
            <div
              className="
                group relative overflow-hidden
                inline-flex items-center justify-center
                rounded-full bg-black
                px-8 py-3
                text-sm font-semibold tracking-wide text-white
               cursor-pointer
              "
            >
              {/* SAĞA UZANAN QAT */}
              <span
                className="
                  absolute inset-y-0 right-0
                  w-12 bg-slate
                  scale-x-0 origin-right
                  transition-transform duration-300
                  group-hover:scale-x-100
                "
              />

              {/* TEXT */}
              <span className="relative z-10">SHOP NOW</span>

              {/* ICON */}
              <span
                className="
                  relative z-10 ml-2
                  opacity-0 translate-x-[-6px]
                  transition-all duration-300
                  group-hover:opacity-100
                  group-hover:translate-x-0
                "
              >
                <i className="bi bi-chevron-right"></i>
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 gap-3 ">
            <div className="aspect-[4/5] overflow-hidden bg-slate-100
                animate-[slideIn_2s_ease-out]">
              <img
                src={hero2}
                alt="Hero left"
                className="h-full w-full object-contain bg-white"
              />
            </div>

            <div className="aspect-[4/5] overflow-hidden bg-slate-100 animate-[slideIn_2s_ease-out]">
              <img
                src={hero1}
                alt="Hero right"
                className="h-full w-full object-contain bg-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-4 transition duration-300">
        {/* 1 */}
        <div className="flex items-start gap-4">
          <img
            src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2023/02/icon-2x-1-1.png"
            className="w-14 h-14 shrink-0 transition duration-300"
            alt="Free Shipping"
          />
          <div className="flex-1">
            <span className="block font-medium">Free Shipping</span>
            <span className="block text-sm text-gray-500">
              Tell about your service.
            </span>
          </div>
        </div>

        {/* 2 */}
        <div className="flex items-start gap-4">
          <img
            src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2023/02/icon-2x-2-1.png"
            className="w-14 h-14 shrink-0"
            alt="Money Guarantee"
          />
          <div className="flex-1">
            <span className="block font-medium">Money Guarantee</span>
            <span className="block text-sm text-gray-500">
              Within 30 days for an exchange.
            </span>
          </div>
        </div>

        {/* 3 */}
        <div className="flex items-start gap-4">
          <img
            src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2023/02/icon-2x-3-1.png"
            className="w-14 h-14 shrink-0"
            alt="Online Support"
          />

          
          <div className="flex-1">
            <span className="block font-medium">Online Support</span>
            <span className="block text-sm text-gray-500">
              24 hours a day, 7 days a week
            </span>
          </div>
        </div>

        {/* 4 */}
        <div className="flex items-start gap-4">
          <img
            src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2023/02/icon-2x-4-1.png"
            className="w-14 h-14 shrink-0"
            alt="Free In Store Returns"
          />
          <div className="flex-1">
            <span className="block font-medium">Free In Store Returns</span>
            <span className="block text-sm text-gray-500">
              Items with a receipt can be returned
            </span>
          </div>
        </div>
      </div>


      {/* //2SHEKIL OLAN// */}

      <div className=" mt-20 gap-4 grid grid-cols-1 md:grid-cols-2">
        <div className="relative group overflow-hidden">
          <img
            src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2022/12/banner-1.jpg"
            className="
      block w-full
      transition-transform duration-500
      group-hover:scale-115   // 
    "
            alt=""
          />

          <div className="translate-y-26 absolute inset-0 flex flex-col items-center justify-center text-black">
            <p className="text-xl font-bold">UP TO 20 OFF</p>
            <p className="font-bold text-5xl">Love Your Way</p>

            <div className="mt-7 flex justify-center">
              <a
                to="#"
                className="
          group relative
          inline-flex items-center
          overflow-hidden
          rounded-full bg-black
          px-8 py-3
          text-sm font-semibold tracking-wide text-white
          origin-center               
          transition-transform duration-300
          group-hover:scale-105        
        "
              >
                <span className="relative z-10">
                  SHOP NOW
                </span>


                <span
                  className="
            relative z-10 ml-2
            translate-x-0
            transition-transform duration-300
            group-hover:translate-x-2
          "
                >
                  <i className="bi bi-chevron-right"></i>
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className="relative group overflow-hidden ">
          <img
            src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2022/12/banner-2.jpg"
            className="
      block w-full
      transition-transform duration-500
      group-hover:scale-115   // 🔧 DƏYİŞDİ (105 → 115)
    "
            alt=""
          />

          <div className="translate-y-26 absolute inset-0 flex flex-col items-center justify-center text-black">
            <p className="text-xl font-bold">NEW COLLECTION</p>
            <p className="font-bold text-5xl">Mix Layered Necklace</p>

            <div className="mt-7 flex justify-center">
              <Link
                to="#"
                className="
          group relative
          inline-flex items-center
          overflow-hidden
          rounded-full bg-black
          px-8 py-3
          text-sm font-semibold tracking-wide text-white
          origin-center               
          transition-transform duration-300
          group-hover:scale-105        
        "
              >
                <span className="relative z-10">
                  SHOP NOW
                </span>

             
                <span
                  className="
            relative z-10 ml-2
            translate-x-0
            transition-transform duration-300
            group-hover:translate-x-2
          "
                >
                  <i className="bi bi-chevron-right"></i>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>



   

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      </div>

      <div className="pb-20"></div>

      <div
        className="
        relative w-full h-[400px] md:h-[600px]
        bg-cover bg-center bg-no-repeat bg-fixed
      "
        style={{
          backgroundImage: `url(${pearl})`,
        }}
      >

        <div className=" absolute inset-0 bg-black/35 z-10" />

 
        <div className=" relative z-20 h-full flex flex-col items-center justify-center text-center px-16 text-white">

          <h2 className="pb-2 text-6xl md:text-7xl font-bold mb-4 drop-shadow-lg">
            The Latest Look
          </h2>

          <p className="pb-12 text-xl md:text-3xl max-w-xl mb-8 drop-shadow-md font-medium">
            New arrivals have hit the site.<br />
            Shop them all before they all sell out!
          </p>

          <button className="
     px-7 py-3 bg-black text-white 
      font-medium rounded-full 
      hover:bg-red-500 transition shadow-lg
    ">
            SHOP NEW ARRIVALS
          </button>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="pt-20 flex justify-center text-2xl font-bold text-gray-900 mb-8 text-center md:text-left">
          FEATURE PRODUCT
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 gap-y-10">
        
        </div>
      </div>



      <section className="max-w-9xl mx-auto py-16 ">
    
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
     

          <div>
            <img
              src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2023/02/necklace-2.jpg"
              alt=""
              className="w-150 h-118 object-cover"
            />
          </div>
     

          <div className="text-center lg:text-left">
            <h1 className="text-center text-4xl lg:text-5xl font-extrabold leading-tight">
              Necklaces and<br />Pendants for Women
            </h1>

            <p className="text-center mt-4 text-gray-500">
              Now Only $7 – Limited Time Only
            </p>

            <div className="justify-center flex"><button
              className="justify-center items-center mt-8 px-10 py-4 bg-black text-white rounded-full font-semibold hover:bg-red-500 transition"
            >
              SHOP NOW
            </button></div>

           
            <div className="mt-10 grid grid-cols-3 gap-6">
              <img
                src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2023/02/necklace-3.jpg"
                className="w-full object-cover"
              />
              <img
                src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2023/02/necklace-2.jpg"
                className="w-full object-cover"
              />
              <img
                src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2023/02/necklace-1.jpg"
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>


      <section className="py-24">
        <h2 className="text-center text-xl font-bold tracking-widest pb-12 ">
          SHOP BY CATEGORY
        </h2>

        <div className="font-regular text-sm max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 ">

          <ul className="space-y-4">
            <li><a href="" className="hover:text-red-500">Jewelry</a></li>
            <li><a href="" className="hover:text-red-500">Earring Accessories</a></li>
            <li><a href="" className="hover:text-red-500">Jewellery Sets</a></li>
            <li><a href="/category/rope-chain" className="hover:text-red-500">Rope Chain</a></li>
            <li><a href="/category/sensitive-jewellery" className="hover:text-red-500">Sensitive Jewellery</a></li>
          </ul>

          <ul className="space-y-4">
            <li><a href="" className="hover:text-red-500">90s</a></li>
            <li><a href="" className="hover:text-red-500">Figaro Chain</a></li>
            <li><a href="" className="hover:text-red-500">Link Chain</a></li>
            <li><a href="" className="hover:text-red-500">Rose Gold Essentials</a></li>
            <li><a href="" className="hover:text-red-500">Silver Essentials</a></li>
          </ul>

          <ul className="space-y-4">
            <li><a href="" className="hover:text-red-500">Boutique Collection</a></li>
            <li><a href="" className="hover:text-red-500">Gold Essentials</a></li>
            <li><a href="" className="hover:text-red-500">Mariner Chain</a></li>
            <li><a href="" className="hover:text-red-500">Rose Gold Plated Sterling Silver</a></li>
            <li><a href="" className="hover:text-red-500">Sterling Silver</a></li>
          </ul>

         
          <ul className="space-y-4">
            <li><a href="" className="hover:text-red-500">Cubic Zirconia</a></li>
            <li><a href="" className="hover:text-red-500">Gold Plated Sterling Silver</a></li>
            <li><a href="" className="hover:text-red-500">Precious Pieces</a></li>
            <li><a href="" className="hover:text-red-500">Semi Precious Elements</a></li>
            <li><a href="/shop" className="group flex items-center text-gray-900
               transition hover:text-red-500 hover:underline ">Shop all <DoubleIcon className="w-3 h-3 transition group-hover:text-red-500" /></a></li>
          </ul>

        </div>
      </section>
      <section className="py-1">
        <a
          href="https://www.instagram.com"
          target="_blank"
          className="relative block 
    group"
        >
    
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 px-6 ">
            <div className="h-40">
              <img src={foto6} />
            </div>
            <div className="h-40 md h-44 lg:h-48">
              <img src={foto1} /> </div>
            <div className="h-40 md h-44 lg:h-48">
              <img src={foto2} /> </div>
            <div className="h-40 md h-44 lg:h-48">
              <img src={foto3} /> </div>
            <div className="h-40 md h-44 lg:h-48">
              <img src={foto4} /> </div>
            <div className="h-40 md h-44 lg:h-48">
              <img src={foto5} /> </div>
          </div>
    
          <div
            className="
        absolute inset-0
        flex items-center justify-center
        pointer-events-none
        transition-opacity duration-300
        group-hover:opacity-0
      "
          >
            <div
              className="
          bg-white
          px-8 py-3
          rounded-full
          flex items-center gap-3
          shadow-xl
          font-semibold
          tracking-wide
        "
            >
    
              <span className="text-black flex gap-1"><i className="bi bi-instagram"></i>INSTASHOP</span>
            </div>
          </div>
        </a>
      </section>

    </>
  );
};