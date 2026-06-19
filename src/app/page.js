import { Indie_Flower } from "next/font/google";
const indie = Indie_Flower({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Home() {
  return (
    <div className="relative w-full bg-[#1B2316] overflow-x-hidden font-inter text-white">
      {/* BACKGROUND IMAGE - Moved to absolute to let content flow naturally */}
      <div className="absolute top-0 left-0 w-full h-[150vh] z-0 overflow-hidden">
        <img
          src="/plant.png.jpg"
          alt="plant"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#1B2316]"></div>
      </div>

      {/* NAVBAR */}
      <nav className="relative z-50 w-full px-4 md:px-10 py-6 flex flex-wrap items-center justify-between">
        {/* LEFT LOGO */}
        <div className="flex items-center">
          <img src="/logo.png.png" alt="logo" className="w-10 h-10 md:w-12 md:h-12" />
          <h1 className="text-xl md:text-[28px] font-black leading-none ml-2">
            FloraVision.
          </h1>
        </div>

        {/* CENTER MENU - Hidden on small screens, flex on large */}
        <ul className={`${indie.className} hidden lg:flex items-center gap-10 xl:gap-20 text-[20px] xl:text-[24px] font-normal leading-none`}>
          <li className="cursor-pointer hover:text-yellow-300 transition">Home</li>
          <li className="flex items-center gap-2 cursor-pointer hover:text-yellow-300 transition">
            Plants Type
            <span className="text-xs">▼</span>
          </li>
          <li className="cursor-pointer hover:text-yellow-300 transition">More</li>
          <li className="cursor-pointer hover:text-yellow-300 transition">Contact</li>
        </ul>

        {/* RIGHT ICONS */}
        <div className="flex items-center gap-6 md:gap-10">
          <img src="/search.png.png" alt="search" className="w-[20px] h-[20px] md:w-[26px] md:h-[26px] opacity-75 cursor-pointer hover:opacity-100" />
          <img src="/bag.png.png" alt="bag" className="w-[20px] h-[20px] md:w-[26px] md:h-[26px] opacity-75 cursor-pointer hover:opacity-100" />
          
          {/* Hamburger Menu (Mobile/Tablet) */}
          <div className="flex flex-col gap-[6px] md:gap-[9px] cursor-pointer lg:hidden">
            <div className="w-[24px] md:w-[31px] h-[3px] md:h-[4px] bg-white rounded-full"></div>
            <div className="w-[18px] md:w-[23px] h-[3px] md:h-[4px] bg-white rounded-full self-end"></div>
          </div>
          {/* Desktop Hamburger */}
          <div className="hidden lg:flex flex-col gap-[9px] cursor-pointer">
            <div className="w-[31px] h-[4px] bg-white rounded-full"></div>
            <div className="w-[23px] h-[4px] bg-white rounded-full self-end"></div>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative z-10 w-full px-4 md:px-10 pt-10 md:pt-20 pb-20 flex flex-col xl:flex-row items-center xl:items-start gap-10 xl:gap-0 min-h-screen">
        
        {/* HERO LEFT */}
        <div className="w-full xl:w-3/5 flex flex-col justify-center pt-10 xl:pt-20 xl:pl-10 text-center xl:text-left">
          {/* HEADING */}
          <h1 className="text-6xl md:text-8xl xl:text-[118px] font-semibold leading-tight opacity-75">
            Earth’s Exhale
          </h1>

          {/* PARAGRAPH */}
          <p className="w-full max-w-2xl mx-auto xl:mx-0 text-lg md:text-[23px] font-medium leading-snug opacity-75 text-[#D9D9D9] mt-6">
            "Earth Exhale" symbolizes the purity and vitality of the Earth's natural
            environment and its essential role in sustaining life.
          </p>

          {/* BUTTON SECTION */}
          <div className="flex flex-col sm:flex-row items-center justify-center xl:justify-start gap-6 sm:gap-10 mt-10">
            {/* BUY BUTTON */}
            <button className="w-full sm:w-[217px] h-[64px] border-2 border-white rounded-[12px] text-2xl md:text-[28px] font-normal leading-none hover:bg-white hover:text-black transition">
              Buy Now
            </button>
            
            {/* PLAY BUTTON */}
            <div className="flex items-center gap-4 sm:gap-6 cursor-pointer group">
              <div className="w-[60px] h-[60px] md:w-[70px] md:h-[70px] rounded-full border-2 border-white flex items-center justify-center group-hover:bg-white/20 transition">
                <div className="w-0 h-0 border-t-[10px] md:border-t-[14px] border-t-transparent border-b-[10px] md:border-b-[14px] border-b-transparent border-l-[16px] md:border-l-[22px] border-l-white ml-2"></div>
              </div>
              <p className={`${indie.className} text-2xl md:text-[28px]`}>
                Live Demo...
              </p>
            </div>
          </div>

          {/* LEFT REVIEW CARD (Moved here for better flow on mobile) */}
          <div className="mt-20 self-center xl:self-start w-full max-w-[409px] border border-white/30 bg-white/5 backdrop-blur-md rounded-[50px] p-6 md:p-8">
            <div className="flex items-start gap-4 md:gap-5">
              <img src="/girl.png.png" alt="girl" className="w-[50px] h-[50px] md:w-[64px] md:h-[64px] rounded-full object-cover" />
              <div>
                <h2 className="text-xl md:text-[28px] font-normal leading-none">
                  Ronnie Hamill
                </h2>
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-yellow-300 text-lg md:text-[24px]">★</span>
                  <span className="text-yellow-300 text-lg md:text-[24px]">★</span>
                  <span className="text-yellow-300 text-lg md:text-[24px]">★</span>
                  <span className="text-yellow-300 text-lg md:text-[24px]">★</span>
                  <span className="text-yellow-300/50 text-lg md:text-[24px]">★</span>
                </div>
              </div>
            </div>
            <p className="text-white/75 text-base md:text-[18px] leading-relaxed mt-4 md:mt-5 text-left">
              I can't express how thrilled I am with my
              new natural plants! They bring such a
              fresh and vibrant energy to my home.
            </p>
          </div>
        </div>

        {/* HERO RIGHT (RIGHT CARD) */}
        <div className="w-full xl:w-2/5 flex justify-center mt-20 xl:mt-0 relative">
          <div className="relative w-[90%] max-w-[512px] bg-black/10 backdrop-blur-md border border-white/40 pt-40 md:pt-48 pb-10 px-6 md:px-10 flex flex-col items-start"
               style={{ borderRadius: "60px 60px 50px 50px" }}>
            
            {/* PLANT IMAGE */}
            <img src="/plant-card.png.png" alt="plant" className="absolute -top-16 md:-top-24 left-1/2 -translate-x-1/2 w-[280px] sm:w-[350px] md:w-[420px]" />
            
            {/* CONTENT */}
            <div className="mt-auto w-full text-center xl:text-left text-white z-10 pt-10">
              <p className="text-xl md:text-[23px] font-normal leading-none opacity-75 inline-block xl:block">
                Indoor Plant
              </p>
              <h2 className="text-3xl md:text-[38px] font-normal leading-tight opacity-75 mt-2 md:mt-3">
                Aglaonema plant
              </h2>
              <button className="mt-6 w-full sm:w-[200px] h-[56px] md:h-[64px] border-2 border-white rounded-[18px] text-2xl md:text-[30px] hover:bg-white hover:text-black transition">
                Buy Now
              </button>
            </div>
            
            {/* ARROW */}
            <img src="/right-arrow-png.png" alt="arrow" className="absolute right-6 md:right-[30px] bottom-32 md:bottom-[165px] w-[16px] md:w-[20px] h-[16px] md:h-[20px] opacity-75" />
            
            {/* DOTS */}
            <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 flex items-center gap-3">
              <div className="w-[30px] h-[8px] rounded-full bg-white"></div>
              <div className="w-[10px] h-[10px] rounded-full bg-white/70"></div>
              <div className="w-[10px] h-[10px] rounded-full bg-white/70"></div>
            </div>
          </div>
        </div>

      </section>

      {/* TRENDY PLANTS TITLE */}
      <section className="relative z-10 w-full mt-20 md:mt-32 px-4 flex flex-col items-center">
        <div className="flex items-center justify-center relative mb-10 md:mb-20">
          <div className="hidden md:block absolute left-[-60px] top-[-10px] w-[60px] h-[63px] border-l-[5px] border-b-[5px] border-yellow-400/30 rounded-bl-[20px]"></div>
          <h2 className="text-4xl md:text-5xl lg:text-[55px] font-semibold leading-tight text-center relative z-10 px-4">
            Our Trendy plants
          </h2>
          <div className="hidden md:block absolute right-[-60px] top-[-10px] w-[60px] h-[63px] border-r-[5px] border-t-[5px] border-yellow-400/30 rounded-tr-[20px]"></div>
        </div>

        {/* TRENDY BIG CARD 1 */}
        <div className="relative w-full max-w-[1550px] mx-auto rounded-[50px] md:rounded-[180px] border border-white/10 bg-white/[0.03] backdrop-blur-[12px] flex flex-col lg:flex-row items-center py-10 lg:py-0 px-6 lg:px-20 mb-20 md:mb-32">
          {/* LEFT IMAGE */}
          <div className="w-full lg:w-1/2 relative lg:-translate-y-20 lg:-ml-10 flex justify-center mb-10 lg:mb-0">
            <img src="/whiteplant.png.png" alt="white plant" className="w-[300px] md:w-[500px] lg:w-[720px] object-contain rounded-[30px] lg:rounded-[50px] drop-shadow-2xl" />
          </div>
          {/* CONTENT */}
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left lg:pl-10">
            <h2 className="text-3xl md:text-[38px] font-semibold leading-tight">
              For Your Desks Decorations
            </h2>
            <p className="text-white/90 text-lg md:text-[20px] leading-relaxed mt-6 max-w-[600px]">
              I recently added a beautiful desk decoration plant
              to my workspace, and it has made such a positive
              difference!
            </p>
            <h3 className="text-3xl md:text-[38px] font-semibold mt-8">
              Rs. 599/-
            </h3>
            {/* BUTTONS */}
            <div className="flex items-center gap-4 sm:gap-8 mt-8">
              <button className="w-auto px-8 h-[56px] md:h-[64px] border-2 border-white rounded-[10px] text-xl md:text-[28px] font-normal hover:bg-white hover:text-black transition">
                Explore
              </button>
              <button className="w-[56px] h-[56px] md:w-[64px] md:h-[64px] border-2 border-white rounded-[10px] flex items-center justify-center hover:bg-white/20 transition">
                <img src="/bag.png.png" alt="bag" className="w-[28px] h-[28px] md:w-[34px] md:h-[34px]" />
              </button>
            </div>
          </div>
        </div>

        {/* TRENDY BIG CARD 2 */}
        <div className="relative w-full max-w-[1550px] mx-auto rounded-[50px] md:rounded-[180px] border border-white/10 bg-white/[0.03] backdrop-blur-[12px] flex flex-col-reverse lg:flex-row items-center py-10 lg:py-0 px-6 lg:px-20 mb-20 md:mb-32">
          {/* CONTENT */}
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left lg:pr-10">
            <h2 className="text-3xl md:text-[38px] font-semibold leading-tight">
              For Your Desks Decorations
            </h2>
            <p className="text-white/90 text-lg md:text-[20px] leading-relaxed mt-6 max-w-[600px]">
              The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming
            </p>
            <h3 className="text-3xl md:text-[38px] font-semibold mt-8">
              Rs. 399/-
            </h3>
            {/* BUTTONS */}
            <div className="flex items-center gap-4 sm:gap-8 mt-8">
              <button className="w-auto px-8 h-[56px] md:h-[64px] border-2 border-white rounded-[10px] text-xl md:text-[28px] font-normal hover:bg-white hover:text-black transition">
                Explore
              </button>
              <button className="w-[56px] h-[56px] md:w-[64px] md:h-[64px] border-2 border-white rounded-[10px] flex items-center justify-center hover:bg-white/20 transition">
                <img src="/bag.png.png" alt="bag" className="w-[28px] h-[28px] md:w-[34px] md:h-[34px]" />
              </button>
            </div>
          </div>
          {/* RIGHT IMAGE */}
          <div className="w-full lg:w-1/2 relative lg:-translate-y-20 lg:-mr-10 flex justify-center mb-10 lg:mb-0">
            <img src="/whiteplant2.png.png" alt="white plant" className="w-[300px] md:w-[500px] lg:w-[720px] object-contain rounded-[30px] lg:rounded-[50px] drop-shadow-2xl" />
          </div>
        </div>
      </section>

      {/* TOP SELLING SECTION */}
      <section className="relative z-10 w-full px-4 md:px-10 py-20 flex flex-col items-center">
        {/* TITLE */}
        <div className="relative mb-24 flex justify-center items-center">
          <div className="hidden md:block absolute left-[-40px] top-1/2 -translate-y-1/2 w-[60px] h-[60px] border-l-[4px] border-b-[4px] border-[#EBD300]/20 rounded-bl-[20px]"></div>
          <h2 className="text-4xl md:text-[55px] font-semibold text-center z-10 relative px-4">
            Our Top Selling Plants
          </h2>
          <div className="hidden md:block absolute right-[-40px] top-1/2 -translate-y-1/2 w-[60px] h-[60px] border-r-[4px] border-t-[4px] border-[#EBD300]/20 rounded-tr-[20px]"></div>
        </div>

        {/* CARD GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-y-32 gap-x-10 w-full max-w-[1450px]">
          
          {[
            { img: "plant1.png.png", title: "Sansevieria plant", desc: "It is a popular indoor plant admired for its striking appearance and low-maintenance nature.", price: "Rs. 300/-" },
            { img: "plant2.png.png", title: "Plantain Lilies", desc: "Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes.", price: "Rs. 380/-" },
            { img: "plant3.png.png", title: "Cactus", desc: "It is known for their ability to thrive in arid environments", price: "Rs. 259/-" },
            { img: "plant4.png.png", title: "Swiss cheese Plant", desc: "It is a popular tropical houseplant known for its distinctive, perforated leaves", price: "Rs. 400/-" },
            { img: "plant5.png.png", title: "Sansevieria plant", desc: "Sansevieria plants are known for their sword-like leaves and ability to thrive in low-light conditions.", price: "Rs. 450/-" },
            { img: "plant6.png.png", title: "Agave plant", desc: "The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves and architectural forms.", price: "Rs. 359/-" }
          ].map((plant, index) => (
            <div key={index} className="relative w-full max-w-[450px] h-[550px] mx-auto rounded-[50px] border border-white/10 bg-white/5 backdrop-blur-xl flex flex-col transition hover:scale-105 duration-300">
              {/* Wave */}
              <svg viewBox="0 0 500 80" preserveAspectRatio="none" className="absolute top-0 left-0 w-full h-[70px] z-0 rounded-t-[50px]">
                <path d="M0,45 C120,90 250,0 500,45 L500,0 L0,0 Z" fill="rgba(28, 112, 42, 0.08)" />
                <path d="M0,45 C120,90 250,0 500,45" fill="none" stroke="rgba(255,255,255,0.20)" strokeWidth="2" />
              </svg>
              {/* Image */}
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 z-30 w-[250px] h-[250px] md:w-[300px] md:h-[300px]">
                <img src={`/${plant.img}`} alt={plant.title} className="w-full h-full object-contain drop-shadow-lg" />
              </div>
              {/* Content */}
              <div className="relative z-10 flex flex-col px-6 md:px-8 pt-[200px] md:pt-[240px] pb-8 h-full">
                <div>
                  <h2 className="text-white/80 text-2xl md:text-[32px] font-medium leading-tight">
                    {plant.title}
                  </h2>
                  <p className="text-white/60 text-base md:text-lg mt-3 leading-relaxed">
                    {plant.desc}
                  </p>
                </div>
                {/* Bottom */}
                <div className="mt-auto flex items-center justify-between">
                  <h3 className="text-white/80 text-2xl md:text-[32px] font-medium">
                    {plant.price}
                  </h3>
                  <button className="w-[48px] h-[48px] rounded-[14px] border border-white/40 flex items-center justify-center hover:bg-white/20 transition">
                    <img src="/bag.png.png" alt="bag" className="w-[22px]" />
                  </button>
                </div>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* CUSTOMER REVIEW */}
      <section className="relative z-10 w-full px-4 md:px-10 py-20 flex flex-col items-center">
        {/* TITLE */}
        <div className="relative mb-20 flex justify-center items-center w-full">
          <div className="hidden lg:block absolute left-[10%] top-1/2 -translate-y-1/2 w-[60px] h-[60px] border-l-[4px] border-b-[4px] border-[#EBD300]/20 rounded-bl-[20px]"></div>
          <h2 className="text-4xl md:text-[55px] font-semibold text-center z-10 relative px-4">
            Customer Review
          </h2>
          <div className="hidden lg:block absolute right-[10%] top-1/2 -translate-y-1/2 w-[60px] h-[60px] border-r-[4px] border-t-[4px] border-[#EBD300]/20 rounded-tr-[20px]"></div>
        </div>

        {/* CARD GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 w-full max-w-[1450px]">
          
          {[
            { img: "girlimg1.png.png", name: "Shelly Russel", text: "Just got my hands on some absolutely awesome plants, and I couldn’t be happier!" },
            { img: "girlimg2.png.jpg", name: "Lula Rolfson", text: "Each one has its own unique charm and personality, and they’ve already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home." },
            { img: "girlimg3.png.png", name: "Carol Huels", text: "It's like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!" }
          ].map((review, index) => (
            <div key={index} className="relative w-full max-w-[450px] mx-auto h-auto min-h-[350px] rounded-[50px] border border-white/20 bg-white/5 backdrop-blur-xl overflow-hidden flex flex-col">
              {/* Wave Top */}
              <svg viewBox="0 0 500 80" preserveAspectRatio="none" className="absolute top-0 left-0 w-full h-[60px] z-0">
                <path d="M0,45 C120,90 250,0 500,45" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
              </svg>
              {/* Main Content */}
              <div className="relative z-10 p-8 pt-16 flex flex-col h-full">
                <div className="flex items-center gap-4">
                  <img src={`/${review.img}`} alt={review.name} className="w-16 md:w-20 h-16 md:h-20 rounded-full object-cover border-2 border-white/20" />
                  <div>
                    <h2 className="text-2xl md:text-[32px] font-semibold leading-tight">
                      {review.name}
                    </h2>
                    <div className="flex gap-1 mt-1 text-yellow-400 text-lg">
                      ★ ★ ★ ★ ★
                    </div>
                  </div>
                </div>
                <p className="text-white/70 text-lg md:text-[20px] leading-relaxed mt-8">
                  {review.text}
                </p>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* OUR BEST O2 */}
      <section className="relative z-10 w-full px-4 md:px-10 py-20 flex flex-col items-center">
        {/* TITLE */}
        <div className="relative mb-20 flex justify-center items-center w-full">
          <div className="hidden lg:block absolute left-[5%] top-1/2 -translate-y-1/2 w-[60px] h-[60px] border-l-[4px] border-b-[4px] border-[#55B000]/20 rounded-bl-[20px]"></div>
          <h2 className="text-3xl md:text-5xl lg:text-[55px] font-semibold text-center z-10 relative px-4">
            Our Best o2
          </h2>
          <div className="hidden lg:block absolute right-[5%] top-1/2 -translate-y-1/2 w-[60px] h-[60px] border-r-[4px] border-t-[4px] border-[#55B000]/20 rounded-tr-[20px]"></div>
        </div>

        <div className="relative w-full max-w-[1450px] rounded-[50px] md:rounded-[80px] bg-white/5 backdrop-blur-xl border border-white/10 flex flex-col lg:flex-row items-center p-8 md:p-16 lg:p-20 mt-10 md:mt-24">
          
          {/* Left Plant Image */}
          <div className="w-full lg:w-1/2 flex justify-center lg:absolute lg:-left-20 lg:-top-32 lg:justify-start mb-10 lg:mb-0 z-20">
            <img src="/big-plant.png.png" alt="plant" className="w-[280px] md:w-[400px] lg:w-[700px] object-contain drop-shadow-2xl" />
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-1/2 lg:ml-auto flex flex-col z-10 text-center lg:text-left">
            <h1 className="text-3xl md:text-4xl lg:text-[50px] font-semibold leading-tight">
              We Have Small And Best O2 Plants Collection’s
            </h1>
            <p className="text-white/70 text-lg md:text-[20px] leading-relaxed mt-6 font-medium">
              Oxygen-producing plants, often referred to as "O2 plants,"
              are those that release oxygen into the atmosphere through
              the process of photosynthesis.
            </p>
            <p className="text-white/70 text-lg md:text-[20px] leading-relaxed mt-4 font-medium">
              Many plants can help filter out pollutants and toxins
              from the air, such as formaldehyde, benzene, and
              trichloroethylene. This makes the air cleaner and
              healthier to breathe.
            </p>

            {/* Bottom */}
            <div className="flex flex-col sm:flex-row items-center justify-between mt-10 gap-6 sm:gap-0">
              <button className="rounded-[20px] px-8 py-4 border border-white/40 text-xl text-white/80 hover:bg-white hover:text-black transition">
                Explore
              </button>
              {/* Slider Controls */}
              <div className="flex items-center gap-6 text-white/70 text-3xl md:text-[40px]">
                <span className="cursor-pointer hover:text-white transition">‹</span>
                <span className="text-white text-2xl md:text-[30px] font-medium">01/</span>
                <span className="text-white text-lg md:text-[20px] font-medium">04</span>
                <span className="cursor-pointer hover:text-white transition">›</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 w-full bg-black/30 border-t border-white/10 px-6 md:px-20 py-16 mt-20">
        {/* Top Dots */}
        <div className="flex justify-center gap-3 mb-16">
          <div className="w-5 h-2 rounded-full bg-white/80"></div>
          <div className="w-2 h-2 rounded-full bg-white/50"></div>
          <div className="w-2 h-2 rounded-full bg-white/50"></div>
        </div>

        {/* Footer Content */}
        <div className="flex flex-col lg:flex-row justify-between gap-16 lg:gap-10">
          
          {/* Left */}
          <div className="w-full lg:max-w-[350px]">
            {/* Logo */}
            <div className="flex items-center">
              <img src="/logo.png.png" alt="logo" className="w-10 h-10 md:w-12 md:h-12" />
              <h1 className="text-2xl md:text-[28px] font-black leading-none ml-2">
                FloraVision.
              </h1>
            </div>
            <p className="text-white/80 text-lg md:text-[20px] leading-relaxed mt-6">
              "From lush indoor greens to vibrant outdoor blooms,
              our plants are crafted to thrive and elevate your
              living environment."
            </p>
            {/* Social */}
            <div className="flex gap-8 mt-10 text-xl md:text-2xl font-semibold">
              <span className="cursor-pointer hover:text-yellow-300 transition">FB</span>
              <span className="cursor-pointer hover:text-yellow-300 transition">TW</span>
              <span className="cursor-pointer hover:text-yellow-300 transition">LI</span>
            </div>
          </div>

          {/* Center */}
          <div className="w-full lg:w-auto">
            <h2 className="text-2xl md:text-[28px] font-semibold mb-6">
              Quick Link’s
            </h2>
            <div className="flex flex-col gap-4 text-white/80 text-lg md:text-[20px]">
              <a href="#" className="hover:text-white hover:underline transition">Home</a>
              <a href="#" className="hover:text-white hover:underline transition">Type’s Of plant’s</a>
              <a href="#" className="hover:text-white hover:underline transition">Contact</a>
              <a href="#" className="hover:text-white hover:underline transition">Privacy</a>
            </div>
          </div>

          {/* Right */}
          <div className="w-full lg:w-[450px]">
            <h2 className="text-2xl md:text-[28px] font-semibold mb-6">
              For Every Update.
            </h2>
            {/* Input */}
            <div className="flex flex-col sm:flex-row items-center border border-white/50 rounded-xl overflow-hidden bg-white/5">
              <input
                type="text"
                placeholder="Enter Email"
                className="w-full h-[60px] md:h-[70px] bg-transparent outline-none px-4 text-lg md:text-[20px] text-white placeholder-white/50"
              />
              <button className="w-full sm:w-auto h-[60px] md:h-[70px] px-8 bg-white text-black text-lg md:text-[22px] font-bold hover:bg-gray-200 transition">
                SUBSCRIBE
              </button>
            </div>
            {/* Copyright */}
            <p className="text-white/50 text-base md:text-lg mt-10 sm:mt-16 text-center sm:text-left">
              FloraVision © all right reserve
            </p>
          </div>

        </div>
      </footer>
    </div>
  );
}