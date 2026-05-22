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
        <div className="pt-2 mt-22 lg:col-span-5">
          <h1 className="text-center flex justify-center text-3xl font-black leading-[1.05]">
            Ring Packs and <br /> Matching Sets
          </h1>

          <p className="flex justify-center mt-5 text-sm font-medium tracking-wide text-slate-700">
            NOW ONLY $7 – LIMITED TIME ONLY
          </p>

          <div className="flex justify-center mt-7">
            <div
              className="relative inline-flex items-center justify-center px-8 py-3 overflow-hidden text-sm font-semibold tracking-wide text-white bg-black rounded-full cursor-pointer group"
            >
              {/* SAĞA UZANAN QAT */}
              <span
                className="absolute inset-y-0 right-0 w-12 transition-transform duration-300 origin-right scale-x-0 bg-slate group-hover:scale-x-100"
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
                className="object-contain w-full h-full bg-white"
              />
            </div>

            <div className="aspect-[4/5] overflow-hidden bg-slate-100 animate-[slideIn_2s_ease-out]">
              <img
                src={hero1}
                alt="Hero right"
                className="object-contain w-full h-full bg-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="grid grid-cols-1 gap-8 transition duration-300 mt-14 md:grid-cols-4">
        {/* 1 */}
        <div className="flex items-start gap-4">
          <img
            src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2023/02/icon-2x-1-1.png"
            className="transition duration-300 w-14 h-14 shrink-0"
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

      <div className="grid grid-cols-1 gap-4 mt-20 md:grid-cols-2">
        <div className="relative overflow-hidden group">
          <img
            src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2022/12/banner-1.jpg"
            className="block w-full transition-transform duration-500 group-hover:scale-115 //"
            alt=""
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center text-black translate-y-26">
            <p className="text-xl font-bold">UP TO 20 OFF</p>
            <p className="text-5xl font-bold">Love Your Way</p>

            <div className="flex justify-center mt-7">
              <a
                to="#"
                className="relative inline-flex items-center px-8 py-3 overflow-hidden text-sm font-semibold tracking-wide text-white transition-transform duration-300 origin-center bg-black rounded-full group group-hover:scale-105"
              >
                <span className="relative z-10">
                  SHOP NOW
                </span>


                <span
                  className="relative z-10 ml-2 transition-transform duration-300 translate-x-0 group-hover:translate-x-2"
                >
                  <i className="bi bi-chevron-right"></i>
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden group ">
          <img
            src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2022/12/banner-2.jpg"
            className="
      block w-full
      transition-transform duration-500
      group-hover:scale-115   // 🔧 DƏYİŞDİ (105 → 115)
    "
            alt=""
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center text-black translate-y-26">
            <p className="text-xl font-bold">NEW COLLECTION</p>
            <p className="text-5xl font-bold">Mix Layered Necklace</p>

            <div className="flex justify-center mt-7">
              <Link
                to="#"
                className="relative inline-flex items-center px-8 py-3 overflow-hidden text-sm font-semibold tracking-wide text-white transition-transform duration-300 origin-center bg-black rounded-full group group-hover:scale-105"
              >
                <span className="relative z-10">
                  SHOP NOW
                </span>

             
                <span
                  className="relative z-10 ml-2 transition-transform duration-300 translate-x-0 group-hover:translate-x-2"
                >
                  <i className="bi bi-chevron-right"></i>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>



   

      <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
      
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

        <div className="absolute inset-0 z-10 bg-black/35" />

 
        <div className="relative z-20 flex flex-col items-center justify-center h-full px-16 text-center text-white ">

          <h2 className="pb-2 mb-4 text-6xl font-bold md:text-7xl drop-shadow-lg">
            The Latest Look
          </h2>

          <p className="max-w-xl pb-12 mb-8 text-xl font-medium md:text-3xl drop-shadow-md">
            New arrivals have hit the site.<br />
            Shop them all before they all sell out!
          </p>

          <button className="py-3 font-medium text-white transition bg-black rounded-full shadow-lg px-7 hover:bg-red-500">
            SHOP NEW ARRIVALS
          </button>

        </div>
      </div>

      <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <h2 className="flex justify-center pt-20 mb-8 text-2xl font-bold text-center text-gray-900 md:text-left">
          FEATURE PRODUCT
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 gap-y-10">
        
        </div>
      </div>



      <section className="py-16 mx-auto max-w-9xl ">
    
        <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
     

          <div>
            <img
              src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2023/02/necklace-2.jpg"
              alt=""
              className="object-cover w-150 h-118"
            />
          </div>
     

          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-extrabold leading-tight text-center lg:text-5xl">
              Necklaces and<br />Pendants for Women
            </h1>

            <p className="mt-4 text-center text-gray-500">
              Now Only $7 – Limited Time Only
            </p>

            <div className="flex justify-center"><button
              className="items-center justify-center px-10 py-4 mt-8 font-semibold text-white transition bg-black rounded-full hover:bg-red-500"
            >
              SHOP NOW
            </button></div>

           
            <div className="grid grid-cols-3 gap-6 mt-10">
              <img
                src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2023/02/necklace-3.jpg"
                className="object-cover w-full"
              />
              <img
                src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2023/02/necklace-2.jpg"
                className="object-cover w-full"
              />
              <img
                src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2023/02/necklace-1.jpg"
                className="object-cover w-full"
              />
            </div>
          </div>
        </div>
      </section>


      <section className="py-24">
        <h2 className="pb-12 text-xl font-bold tracking-widest text-center ">
          SHOP BY CATEGORY
        </h2>

        <div className="grid max-w-6xl grid-cols-1 mx-auto text-sm font-regular sm:grid-cols-2 md:grid-cols-4 ">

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
            <li><a href="/shop" className="flex items-center text-gray-900 transition group hover:text-red-500 hover:underline ">Shop all <DoubleIcon className="w-3 h-3 transition group-hover:text-red-500" /></a></li>
          </ul>

        </div>
      </section>
      <section className="py-1">
        <a
          href="https://www.instagram.com"
          target="_blank"
          className="relative block group"
        >
    
          <div className="grid grid-cols-2 gap-4 px-6 md:grid-cols-3 lg:grid-cols-6 ">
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
            className="absolute inset-0 flex items-center justify-center transition-opacity duration-300 pointer-events-none group-hover:opacity-0"
          >
            <div
              className="flex items-center gap-3 px-8 py-3 font-semibold tracking-wide bg-white rounded-full shadow-xl "
            >
    
              <span className="flex gap-1 text-black"><i className="bi bi-instagram"></i>INSTASHOP</span>
            </div>
          </div>
        </a>
      </section>

    </>
  );
};