import { Link } from "react-router"
import { FacebookIcon } from "@/components/icons"
import { PinterestIcon } from "@/components/icons"
import { TwitterIcon } from "@/components/icons"
import { InstagramIcon } from "@/components/icons"

export const Footer = () => {
  return (
    <>

      <section className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* 
    <!-- LEFT --> */}
          <div>
            <h2 className="text-5xl font-light tracking-widest">JAROTI</h2>

            <p className="mt-6 text-gray-400 max-w-md leading-relaxed">
              It was popularised in the 1960s with the release of Letraset sheets
              containing Lorem Ipsum passages, and more recently with desktop
              publishing software.
            </p>

            {/* <!-- SOCIAL ICONS --> */}
            <div className="text-2xl flex gap-5 mt-8 text-white-400">
              <span
                className="cursor-pointer hover:text-white"
                onClick={() => window.open("https://facebook.com", "_blank")}>
                <FacebookIcon /> </span>
              <span

                className="cursor-pointer hover:text-white"
                onClick={() => window.open("https://twitter.com", "_blank")}
              >
                <TwitterIcon /></span>

              <span className="cursor-pointer hover:text-white"
                onClick={() => window.open("https://pinterest.com", "_blank")}
              >
                <PinterestIcon /></span>

              <span className="cursor-pointer hover:text-white"
                onClick={() => window.open("https://instagram.com", "_blank")}
              >
                <InstagramIcon />
              </span>
            </div>
          </div>
          {/* 
    <!-- RIGHT --> */}
          <div>
            <h3 className="text-2xl font-semibold tracking-wide">
              NEWSLETTER SIGN UP
            </h3>

            <p className="mt-4 text-gray-400">
              Enjoy 15% off* your first order when you sign up to our newsletter
            </p>
            {/* 
      <!-- INPUT --> */}
            <div className="mt-8 flex items-center bg-[#1a1a1a] rounded-full overflow-hidden">
              <input
                type="email"
                placeholder="Your e-mail address"
                className="
            bg-transparent
            px-6 py-4
            w-full
            outline-none
            text-gray-300
            placeholder-gray-500
          "
              />

              <button
                className="
            bg-black text-white
            px-8 py-4
            font-semibold
            hover:bg-white hover:text-black
            transition
            rounded-3xl
          "
              >
                SUBSCRIBE
              </button>
            </div>
          </div>

        </div>
      </section>


      <section className="text-sm font-medium bg-black text-white py-16">
        <div className="px-6">
          {/* top line */}
          <div className="border-t border-white/10 pt-12" />

          <div className="grid lg:grid-cols-5 gap-12">
            {/* COL 1 */}
            <div>
              <h4 className="text-l font-bold tracking-wide">DELIVERY & RETURN</h4>
              <ul className="mt-8 space-y-6 text-gray-400">
                <li className="hover:text-white cursor-pointer transition">Check Order</li>
                <li className="hover:text-white cursor-pointer transition">Delivery &amp; Collection</li>
                <li className="hover:text-white cursor-pointer transition">Careers</li>
                <li className="hover:text-white cursor-pointer transition">Delivery Return</li>
              </ul>
            </div>

            {/* COL 2 */}
            <div>
              <h4 className="text-l font-bold tracking-wide">ABOUT</h4>
              <ul className="mt-8 space-y-6 text-gray-400">
                <li className="hover:text-white cursor-pointer transition">Our Brand</li>
                <li className="hover:text-white cursor-pointer transition">Charity</li>
                <li className="hover:text-white cursor-pointer transition">CSR</li>
                <li className="hover:text-white cursor-pointer transition">Careers</li>
              </ul>
            </div>

            {/* COL 3 */}
            <div>
              <h4 className="text-l font-bold tracking-wide">CUSTOMER SERVICES</h4>
              <ul className="mt-8 space-y-6 text-gray-400">
                <li className="hover:text-white cursor-pointer transition">Terms &amp; Policies</li>
                <li className="hover:text-white cursor-pointer transition">Contact Us</li>
                <li className="hover:text-white cursor-pointer transition">Opening Hours</li>
                <li className="hover:text-white cursor-pointer transition">Size Guides</li>
                <li className="hover:text-white cursor-pointer transition">Gift Cards</li>
              </ul>
            </div>

            {/* PROMO CARD */}


            {/* dark overlay */}


            {/* content */}
            <div className="relative w-full lg:w-[420px] aspect-[16/9] overflow-hidden rounded-xl">
              <img
                src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2022/12/footer-banner.jpg"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110 
    "
                alt=""
              />

              <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
                <p className="text-xl font-bold pl-4">10% off For New <br /> Revolve Customers</p>
                <p className="font-bold text-xl pl-4">Free Express Shipping</p>

                <div className="mt-7 flex pl-4">
                  <Link to="/shop"
                    className="
          group relative
          inline-flex items-center
          overflow-hidden
          rounded-full bg-black
          px-8 py-3
          text-sm font-semibold tracking-wide text-white
                         
          transition-transform duration-300
          group-hover:scale-105        
        "
                  >
                    <span className="bg-black  text-white rounded-full font-semibold hover:transition relative">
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


          <div className="pt-12border-t border-white/10 mt-14 " />
        </div>
        <div className="flex justify-between">
          <div className="px-6">© Jaroti. All Rights Reserved.</div>
          <div>
            <img src=
              "https://demo.theme-sky.com/jaroti/wp-content/uploads/2022/12/payments.png"
              className="px-12 " />
          </div>
        </div>
      </section>




    </>
  )
}