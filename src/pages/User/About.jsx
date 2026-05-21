

export const About = ()=>{
    return(
        <section className="bg-[#f3f3f3] py-16 lg:py-24">
  <div className="max-w-[1400px] mx-auto px-4">
    <div className="max-w-[1100px] mx-auto text-center">
      <h2 className="text-xl sm:text-3xl lg:text-5xl leading-tight font-normal text-black">
        Jaroti was established in 1990. We are <br/>artisans who design, make and
        sell jewelry <br/> and gifts for love.
      </h2>
    </div>

    <div className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
      <div>
        <img
          src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2022/11/about-1.jpg"
          alt="About our store"
          className="w-full h-[350px] sm:h-[450px] lg:h-[600px] object-cover"
        />
      </div>

      <div className="max-w-[520px]">
        <h3 className="text-2xl sm:text-3xl font-semibold uppercase text-black">
          About Our Store
        </h3>

        <p className="mt-8 text-lg sm:text-l leading-[2] text-gray-500">
          Since 1990 dolor sit amet, consectetur adipiscing elit. Quisque
          pretium mollis ex, vel interdum augue faucibus sit amet. Proin tempor
          purus ac suscipit sagittis. Nunc finibus euismod enim, eu finibus
          nuncullamcorper et. Fusce finibus non odio vel viverra. Aliquam
          condimentum dictum gravida.
        </p>
      </div>
    </div>
  </div>

  <div className="bg-[#f3f3f3] py-16 lg:py-24">
  <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase text-black mb-12 lg:mb-16">
      How We Works
    </h2>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
      <div className="space-y-12 lg:space-y-16">
        
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="shrink-0">
            <img
              src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2021/04/team-4.jpg"
              alt="Production Design"
              className="w-20 h-20 object-contain opacity-50"
            />
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-black mb-4">
              Production Design
            </h3>
            <p className="text-gray-500 text-lg leading-[1.9] max-w-[520px]">
              Integer dignissim sagittis quam. Maecenas sem eros, rutrum vitae
              risus eget, vulputate aliquam nisi.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="shrink-0">
            <img
              src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2021/04/team-1.jpg"
              alt="Manufacturing"
              className="w-20 h-20 object-contain opacity-50"
            />
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-black mb-4">
              Manufacturing
            </h3>
            <p className="text-gray-500 text-lg leading-[1.9] max-w-[520px]">
              Maecenas sem eros, rutrum vitae risus eget, vulputate aliquam
              nisi ex gravida neque tempus.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="shrink-0">
            <img
              src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2021/04/team-2.jpg"
              alt="Marketing and selling"
              className="w-20 h-20 object-contain opacity-50"
            />
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-black mb-4">
              Marketing and selling
            </h3>
            <p className="text-gray-500 text-lg leading-[1.9] max-w-[520px]">
              Rutrum vitae risus eget, vulputate aliquam nisi ex gravida neque
              tempus.
            </p>
          </div>
        </div>
      </div>

      <div>
        <img
          src="https://demo.theme-sky.com/jaroti/wp-content/uploads/2021/04/team-3.jpg"
          alt="How we work"
          className="w-full h-[350px] sm:h-[500px] lg:h-[700px] object-cover"
        />
      </div>
    </div>
  </div>
</div>
</section>
    )
}