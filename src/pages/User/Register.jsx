
import { Link } from "react-router";

export const Register = () => {
  return(
    <>

    <section className="w-full bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
    
        <div className="text-sm text-gray-400">
          <Link to = "/" 
            className= "hover:text-black transition"> Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700">My Account</span>
        </div>

     
        <div className="mt-10 grid grid-cols-1 gap-16 md:grid-cols-2">
   
          <div>
            <h2 className="text-4xl font-bold tracking-tight text-gray-900">
              Login
            </h2>

            <form className="mt-10 space-y-8">
       
              <div>
                <label className="block text-sm font-medium text-gray-500">
                  Username or email address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder=""
                  className="mt-3 h-14 w-full rounded-full border border-gray-200 bg-white px-6 text-gray-900 outline-none transition focus:border-gray-300"
                />
              </div>

          
              <div>
                <label className="block text-sm font-medium text-gray-500">
                  Password <span className="text-red-500">*</span>
                </label>

                <div className="relative mt-3">
                  <input
                    type="password"
                    placeholder=""
                    className="h-14 w-full rounded-full border border-gray-200 bg-white px-6 pr-14 text-gray-900 outline-none transition focus:border-gray-300"
                  />

               
                  <button
                    type="button"
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400"
                    aria-label="Toggle password visibility"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3 3L21 21"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M10.6 10.7C10.2 11.1 10 11.5 10 12C10 13.1 10.9 14 12 14C12.5 14 12.9 13.8 13.3 13.4"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M7.6 7.6C5.1 9.1 3.4 11.2 2.6 12.3C2.3 12.7 2.3 13.3 2.6 13.7C4.2 15.9 7.6 19 12 19C13.6 19 15 18.6 16.2 18"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M9.2 5.2C10.1 5 11 5 12 5C16.4 5 19.8 8.1 21.4 10.3C21.7 10.7 21.7 11.3 21.4 11.7C20.8 12.6 19.7 14 18.2 15.2"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
                <button
                  type="button"
                  className="h-14 w-full rounded-full bg-black px-10 font-semibold text-white transition hover:bg-gray-900 sm:w-auto"
                >
                  LOG IN
                </button>

                <label className="flex items-center gap-3 text-gray-500">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-black"
                  />
                  <span className="text-sm">Remember me</span>
                </label>
              </div>

              <button
                type="button"
                className="text-left text-sm text-gray-600 hover:text-gray-900"
              >
                Lost your password?
              </button>
            </form>
          </div>
          <div>
            <h2 className="text-4xl font-bold tracking-tight text-gray-900">
              Register
            </h2>

            <form className="mt-10 space-y-8">
           
              <div>
                <label className="block text-sm font-medium text-gray-500">
                  Username <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className="mt-3 h-14 w-full rounded-full border border-gray-200 bg-white px-6 text-gray-900 outline-none transition focus:border-gray-300"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-500">
                  Email address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  className="mt-3 h-14 w-full rounded-full border border-gray-200 bg-white px-6 text-gray-900 outline-none transition focus:border-gray-300"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-500">
                  Password <span className="text-red-500">*</span>
                </label>

                <div className="relative mt-3">
                  <input
                    type="password"
                    className="h-14 w-full rounded-full border border-gray-200 bg-white px-6 pr-14 text-gray-900 outline-none transition focus:border-gray-300"
                  />

                  {/* eye icon (visual only) */}
                  <button
                    type="button"
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400"
                    aria-label="Toggle password visibility"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3 3L21 21"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M10.6 10.7C10.2 11.1 10 11.5 10 12C10 13.1 10.9 14 12 14C12.5 14 12.9 13.8 13.3 13.4"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M7.6 7.6C5.1 9.1 3.4 11.2 2.6 12.3C2.3 12.7 2.3 13.3 2.6 13.7C4.2 15.9 7.6 19 12 19C13.6 19 15 18.6 16.2 18"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M9.2 5.2C10.1 5 11 5 12 5C16.4 5 19.8 8.1 21.4 10.3C21.7 10.7 21.7 11.3 21.4 11.7C20.8 12.6 19.7 14 18.2 15.2"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="h-14 w-full rounded-full bg-black px-10 font-semibold text-white transition hover:bg-gray-900 sm:w-[240px]"
              >
                REGISTER
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  

    </>
  )
}
