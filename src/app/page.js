import { Indie_Flower } from "next/font/google";
const indie = Indie_Flower({
  subsets: ["latin"],
  weight: ["400"],
});
export default function Home() {
  return (

    <div className="relative w-full bg-[#1B2316] overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <img
        src="/plant.png.jpg"
        alt="plant"
        className="w-full h-auto opacity-80"
      />

      {/* NAVBAR */}
      <div className="absolute top-0 left-0 w-full px-10 py-8 flex items-center justify-between text-white">

        {/* LEFT LOGO */}
        <div className="flex items-center ">

          <img
            src="/logo.png.png"
            alt="logo"
            className="w-12 h-12"
          />

          <h1 className="text-[28px] font-black leading-[100%]">
            FloraVision.
          </h1>

        </div>

        {/* CENTER MENU */}
        <ul className={`${indie.className} flex items-center gap-20 text-[24px] font-normal leading-[100%]`}>

          <li>Home</li>

          <li className="flex items-center gap-2">
            Plants Type
            <span className="text-sm">▼</span>
          </li>

          <li>More</li>

          <li>Contact</li>

        </ul>

        {/* RIGHT ICONS */}
        <div className="flex items-center gap-10">

  <img
    src="/search.png.png"
    alt="search"
    className="w-[26px] h-[26px] opacity-75"
  />

  <img
    src="/bag.png.png"
    alt="bag"
    className="w-[26px] h-[26px] opacity-75"
  />

  <div className="flex flex-col gap-[9px]">

    <div className="w-[31px] h-[4px] bg-white rounded-full"></div>

    <div className="w-[23px] h-[4px] bg-white rounded-full self-end"></div>

  </div>

</div>
      </div>
      {/* HERO SECTION */}

<div className="absolute top-[300px] left-[60px] text-white">

  {/* HEADING */}
  <h1 className="w-[1200px] text-[118px] font-semibold leading-[100%] opacity-75 align-middle">
  Earth’s Exhale
</h1>

  {/* PARAGRAPH */}
  <p className="w-[775px] text-[23px] font-medium leading-[100%] opacity-75 text-[#D9D9D9] mt-3 align-middle">
  "Earth Exhale" symbolizes the purity and vitality of the Earth's natural
  environment and its essential role in sustaining life.
</p>

  {/* BUTTON SECTION */}
  <div className="flex items-center gap-10 mt-3">

    {/* BUY BUTTON */}
    <button className="w-[217px] h-[64px] border-2 border-white rounded-[12px] text-[28px] font-normal leading-[100%] opacity-100">
  Buy Now
</button>
    {/* PLAY BUTTON */}
    <div className="flex items-center gap-6">

      <div className="w-[70px] h-[70px] rounded-full border-2 border-white flex items-center justify-center">

        <div
          className="w-0 h-0
          border-t-[14px]
          border-t-transparent
          border-b-[14px]
          border-b-transparent
          border-l-[22px]
          border-l-white
          ml-2">
        </div>

      </div>

      <p className={`${indie.className} text-[28px]`}>
        Live Demo...
      </p>

    </div>

  </div>

</div>
{/* RIGHT CARD */}

<div
   className="absolute top-[194px] right-[60px]
  w-[512px] h-[644px]
  border border-white/40
  bg-black/10
  backdrop-blur-md
  "

  style={{
  borderTopLeftRadius: "60px",
  borderTopRightRadius: "60px",
  borderBottomLeftRadius: "50px",
  borderBottomRightRadius: "50px",
}}
>

  {/* PLANT IMAGE */}
  <img
    src="/plant-card.png.png"
    alt="plant"
    className="w-[420px] absolute top-[-50px]  left-1/2 -translate-x-1/2"
  />

  {/* CONTENT */}
  <div className="absolute bottom-[70px] left-[60px] text-white">

    <p className="w-[132px] h-[28px] text-[23px] font-normal leading-[100%] opacity-75">
  Indoor Plant
</p>

    <h2 className="w-[312px] h-[46px] text-[38px] font-normal leading-[100%] opacity-75 mt-3">
  Aglaonema plant
</h2>

    {/* BUTTON */}
    <button className="mt-5 w-[200px] h-[64px] border-2 border-white rounded-[18px] text-[30px]">
      Buy Now
    </button>

  </div>

  {/* ARROW */}
  <img
  src="/right-arrow-png.png"
  alt="arrow"
  className="absolute right-[30px] bottom-[165px] w-[20px] h-[20px] opacity-75"
/>

  {/* DOTS */}
  <div className="absolute bottom-[10px] left-1/2 -translate-x-1/2 flex items-center gap-3">

    <div className="w-[30px] h-[8px] rounded-full bg-white "></div>

    <div className="w-[10px] h-[10px] rounded-full bg-white/70"></div>

    <div className="w-[10px] h-[10px] rounded-full bg-white/70"></div>

  </div>

</div>
      {/* LEFT REVIEW CARD */}

<div
  className="absolute top-[700px] left-[50px]
  w-[409px] h-[237px]
  border border-white/30
  bg-white/5
  backdrop-blur-md
  rounded-[50px]
  mt-10
  p-8"
>

  {/* PROFILE + NAME */}

  <div className="flex items-start gap-5 mt-[-10px] ">

    <img
      src="/girl.png.png"
      alt="girl"
      className="w-[64px] h-[64px] rounded-full object-cover"
    />

    <div>

      <h2 className="text-white text-[28px] font-normal leading-[100%]">
        Ronnie Hamill
      </h2>

      <div className="flex items-center gap-2 mt-[-3px]">

  <span className="text-yellow-300 text-[24px]">★</span>
  <span className="text-yellow-300 text-[24px]">★</span>
  <span className="text-yellow-300 text-[24px]">★</span>
  <span className="text-yellow-300 text-[24px]">★</span>

  <span className="text-yellow-300/50 text-[24px]">★</span>

</div>

    </div>

  </div>

  {/* REVIEW TEXT */}

  <p
    className="text-white/75
    font-inter
    text-[18px]
    leading-[130%]
    mt-5
    max-w-[400px]"
  >
    I can't express how thrilled I am with my
    new natural plants! They bring such a
    fresh and vibrant energy to my home.
  </p>

</div>
{/* TRENDY PLANTS TITLE */}

<div className="absolute top-[980px] left-1/2 -translate-x-1/2 flex items-center gap-4">

  {/* LEFT CURVE */}
  <div className="w-[60px] h-[63px] mr-[-60px]
  border-l-[5px]
  mt-[-15px]
  border-b-[5px]
  border-yellow-400/30
  rounded-l-[20px]">
  </div>

  {/* TITLE */}
  <h2 className="text-white text-[55px] mt-[-15px] font-semibold leading-[100%]">
    Our Trendy plants
  </h2>

  {/* RIGHT CURVE */}
  <div className="w-[60px] h-[63px] ml-[-60px]
  border-r-[5px]
  border-t-[5px]
  mt-[-15px]
  border-yellow-400/30
  rounded-r-[20px]">
  </div>

</div>


{/* TRENDY BIG CARD 1 */}

<div
  className="
  relative
  mt-[-1200px]
 
  w-[1550px]
  h-[500px]
  rounded-[180px]
  border-2px border-white/10
  bg-white/[0.03]
  backdrop-blur-[12px]
  overflow-visible
  flex items-center"
  
>

  {/* LEFT IMAGE */}

  <img
  src="/whiteplant.png.png"
  alt="white plant"
  className="absolute left-[40px] top-[-180px]
  w-[720px]
  object-contain
  rounded-[50px]
  z-100"
/>

  {/* CONTENT */}

  <div className="absolute right-[120px] top-[110px]">

    <h2
      className="text-white
      text-[38px]
      font-semibold
      font- inter
      weight-600
      leading-[100%]"
    >
      For Your Desks Decorations
    </h2>

    <p
      className="text-white/90
      text-[20px]
      leading-[140%]
      font-inter
      mt-10
      max-w-[600px]"
    >
      I recently added a beautiful desk decoration plant
      to my workspace, and it has made such a positive
      difference!
    </p>

    <h3
      className="text-white
      text-[38px]
      font-semibold
      font- inter
      mt-10"
    >
      Rs. 599/-
    </h3>

    {/* BUTTONS */}

    <div className="flex items-center gap-8 mt-10">

      <button
        className="w-[217x] h-[64px]
        border-2 border-white
        px-6
        py-3
        radius- 12px
        
        rounded-[10px]
        text-white
        weight-600
        font- inter
        text-[28px]
        font-normal"
      >
        Explore
      </button>

      <button
        className="w-[64px] h-[64px]
        border-2 border-white
        rounded-[10px]
        flex items-center justify-center"
      >
        <img
          src="/bag.png.png"
          alt="bag"
          className="w-[34px] h-[34px]"
        />
      </button>

    </div>

  </div>

</div>
{/* TRENDY BIG CARD 2 */}

<div
  className="
  relative
  mt-34
 
  w-[1550px]
  h-[500px]
  rounded-[180px]
  border-2px border-white/10
  bg-white/[0.03]
  backdrop-blur-[12px]
  overflow-visible
  flex items-center"
  
>

  {/* RIGHT IMAGE */}

  <img
  src="/whiteplant2.png.png"
  alt="white plant"
  className="absolute right-[40px] top-[-150px]
  w-[720px]
  object-contain
  rounded-[50px]
  z-100"
/>
{/* CONTENT */}

  <div className="absolute left-[120px] top-[110px]">

    <h2
      className="text-white
      text-[38px]
      font-semibold
      font- inter
      weight-600
      leading-[100%]"
    >
      For Your Desks Decorations
    </h2>

    <p
      className="text-white/90
      text-[20px]
      leading-[140%]
      font-inter
      mt-10
      max-w-[600px]"
    >
      The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming
    </p>

    <h3
      className="text-white
      text-[38px]
      font-semibold
      font- inter
      mt-10"
    >
      Rs. 399/-
    </h3>

    {/* BUTTONS */}

    <div className="flex items-center gap-8 mt-10">

      <button
        className="w-[217x] h-[64px]
        border-2 border-white
        px-6
        py-3
        radius- 12px
        
        rounded-[10px]
        text-white
        weight-600
        font- inter
        text-[28px]
        font-normal"
      >
        Explore
      </button>

      <button
        className="w-[64px] h-[64px]
        border-2 border-white
        rounded-[10px]
        flex items-center justify-center"
      >
        <img
          src="/bag.png.png"
          alt="bag"
          className="w-[34px] h-[34px]"
        />
      </button>

    </div>

  </div>
</div>
{/* TOP SELLING SECTION */}

<div className="w-full mt-[250px] flex flex-col items-center">

  {/* TITLE */}

  <div className="relative mt-[-50] mb-20">

    <h2 className="text-white text-[55px] font-inter  font-semibold z-10 relative">
      Our Top Selling Plants
    </h2>

    {/* LEFT CURVE */}
    <div className="absolute left-[-55px] top-1/2 -translate-y-1/2 w-[60px] h-[60px] border-l-[4px] border-b-[4px] border-[#EBD300]/20 rounded-tl-[20px] ml-[30px]"></div>

    {/* RIGHT CURVE */}
    <div className="absolute right-[-55px] top-1/2 -translate-y-1/2 w-[60px] h-[60px] border-r-[4px] border-t-[4px] border-[#EBD300]/20 rounded-tr-[20px] mr-[30px]"></div>

  </div>

  {/* CARD GRID */}

  <div className="grid grid-cols-3 gap-5">

    <div
  className="relative w-[450px] h-[600px] ml-10 mr-5
  rounded-[50px] 
  strokeWidth=2
  bg-white/5 backdrop-blur-xl"
>

  

  {/* Wave */}
  <svg
    viewBox="0  0 500 80  "
    preserveAspectRatio="none"
    className="absolute top-0 left-0 w-full h-[70px] block z-0"
  >
    {/* Wave Fill */}
    <path
      d="M0,45 C120,90 250,0 500,45 L500,0 L0,0 Z"
      fill="rgba(28, 112, 42, 0.08)"
    />

    {/* Wave Border */}
    <path
      d="M0,45 C120,90 250,0 500,45"
      fill="none"
      stroke="rgba(255,255,255,0.20)"
      strokeWidth="2"
    />
  </svg>

  {/* Image */}
  <div className="absolute -top-20 left-1/2 -translate-x-1/2 z-30 w-[459px] h-[459px]">
  <img
    src="/plant1.png.png"
    alt="plant"
    className="w-full h-full object-contain"
  />
</div>

  {/* Content */}
  <div className="relative z-10 h-full flex  flex-col px-6 pt-[170px] pb-6">

    <div>
      <h2 className="text-white/60 text-[38px] mt-50 font-normal">
        Sansevieria plant
      </h2>

      <p className="text-white/60 text-sm mt-5 text-[20px] leading-6">
        It is a popular indoor plant admired for its striking
        appearance and low-maintenance nature.
      </p>
    </div>

    {/* Bottom */}
    <div className="mt-auto flex items-center justify-between">
      <h3 className="text-white/60 text-[38px]  font-normal">
        Rs. 300/-
      </h3>

      <button className="w-[48px] h-[48px]  rounded-[14px] border border-white/40 flex items-center justify-center">

          <img
            src="/bag.png.png"
            alt="bag"
            
            className="w-[22px]"
          />

        </button>
    </div>
  </div>
</div>
    {/* CARD 2 */}

   <div
  className="relative w-[450px] h-[600px] ml-5
  rounded-[50px] 
  strokeWidth=2
  bg-white/5 backdrop-blur-xl"
>

  

  {/* Wave */}
  <svg
    viewBox="0  0 500 80  "
    preserveAspectRatio="none"
    className="absolute top-0 left-0 w-full h-[70px] block z-0"
  >
    {/* Wave Fill */}
    <path
      d="M0,45 C120,90 250,0 500,45 L500,0 L0,0 Z"
      fill="rgba(28, 112, 42, 0.08)"
    />

    {/* Wave Border */}
    <path
      d="M0,45 C120,90 250,0 500,45"
      fill="none"
      stroke="rgba(255,255,255,0.20)"
      strokeWidth="2"
    />
  </svg>

  {/* Image */}
  <div className="absolute -top-20 left-1/2 -translate-x-1/2 z-30 w-[459px] h-[459px]">
  <img
    src="/plant2.png.png"
    alt="plant"
    className="w-full h-full object-contain"
  />
</div>

  {/* Content */}
  <div className="relative z-10 h-full flex  flex-col px-6 pt-[170px] pb-6">

    <div>
      <h2 className="text-white/60 text-[38px] mt-50 font-normal">
        Plantain Lilies
      </h2>

      <p className="text-white/60 text-sm mt-5 text-[20px] leading-6">
        Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes,
      </p>
    </div>

    {/* Bottom */}
    <div className="mt-auto flex items-center justify-between">
      <h3 className="text-white/60 text-[38px]  font-normal">
        Rs. 380/-
      </h3>

      <button className="w-[48px] h-[48px]  rounded-[14px] border border-white/40 flex items-center justify-center">

          <img
            src="/bag.png.png"
            alt="bag"
            
            className="w-[22px]"
          />

        </button>
    </div>
  </div>
</div>

    {/* CARD 3 */}

    <div
  className="relative w-[450px] h-[600px] mr-10 
  rounded-[50px] 
  strokeWidth=2
  bg-white/5 backdrop-blur-xl"
>

  

  {/* Wave */}
  <svg
    viewBox="0  0 500 80  "
    preserveAspectRatio="none"
    className="absolute top-0 left-0 w-full h-[70px] block z-0"
  >
    {/* Wave Fill */}
    <path
      d="M0,45 C120,90 250,0 500,45 L500,0 L0,0 Z"
      fill="rgba(28, 112, 42, 0.08)"
    />

    {/* Wave Border */}
    <path
      d="M0,45 C120,90 250,0 500,45"
      fill="none"
      stroke="rgba(255,255,255,0.20)"
      strokeWidth="2"
    />
  </svg>

  {/* Image */}
  <div className="absolute -top-20 left-1/2 -translate-x-1/2 z-30 w-[459px] h-[459px]">
  <img
    src="/plant3.png.png"
    alt="plant"
    className="w-full h-full object-contain"
  />
</div>

  {/* Content */}
  <div className="relative z-10 h-full flex  flex-col px-6 pt-[170px] pb-6">

    <div>
      <h2 className="text-white/60 text-[38px] mt-50 font-normal">
        Cactus
      </h2>

      <p className="text-white/60 text-sm mt-5 text-[20px] leading-6">
        It is known for their ability to thrive in arid environments
      </p>
    </div>

    {/* Bottom */}
    <div className="mt-auto flex items-center justify-between">
      <h3 className="text-white/60 text-[38px]  font-normal">
        Rs. 259/-
      </h3>

      <button className="w-[48px] h-[48px]  rounded-[14px] border border-white/40 flex items-center justify-center">

          <img
            src="/bag.png.png"
            alt="bag"
            
            className="w-[22px]"
          />

        </button>
    </div>
  </div>
</div>

{/* CARD 4 */}
<div
  className="relative w-[450px] h-[600px] ml-10 mr-5 mt-20
  rounded-[50px] 
  strokeWidth=2
  bg-white/5 backdrop-blur-xl"
>

  

  {/* Wave */}
  <svg
    viewBox="0  0 500 80  "
    preserveAspectRatio="none"
    className="absolute top-0 left-0 w-full h-[70px] block z-0"
  >
    {/* Wave Fill */}
    <path
      d="M0,45 C120,90 250,0 500,45 L500,0 L0,0 Z"
      fill="rgba(28, 112, 42, 0.08)"
    />

    {/* Wave Border */}
    <path
      d="M0,45 C120,90 250,0 500,45"
      fill="none"
      stroke="rgba(255,255,255,0.20)"
      strokeWidth="2"
    />
  </svg>

  {/* Image */}
  <div className="absolute -top-20 left-1/2 -translate-x-1/2 z-30 w-[459px] h-[459px]">
  <img
    src="/plant4.png.png"
    alt="plant"
    className="w-full h-full object-contain"
  />
</div>

  {/* Content */}
  <div className="relative z-10 h-full flex  flex-col px-6 pt-[170px] pb-6">

    <div>
      <h2 className="text-white/60 text-[38px] mt-50 font-normal">
        Swiss cheese Plant
      </h2>

      <p className="text-white/60 text-sm mt-5 text-[20px] leading-6">
        It is a popular tropical houseplant known for its distinctive, perforated leaves
      </p>
    </div>

    {/* Bottom */}
    <div className="mt-auto flex items-center justify-between">
      <h3 className="text-white/60 text-[38px]  font-normal">
        Rs. 400/-
      </h3>

      <button className="w-[48px] h-[48px]  rounded-[14px] border border-white/40 flex items-center justify-center">

          <img
            src="/bag.png.png"
            alt="bag"
            
            className="w-[22px]"
          />

        </button>
    </div>
  </div>
</div>
{/* CARD 5 */}

   <div
  className="relative w-[450px] h-[600px] ml-5 mt-20
  rounded-[50px] 
  strokeWidth=2
  bg-white/5 backdrop-blur-xl"
>

  

  {/* Wave */}
  <svg
    viewBox="0  0 500 80  "
    preserveAspectRatio="none"
    className="absolute top-0 left-0 w-full h-[70px] block z-0"
  >
    {/* Wave Fill */}
    <path
      d="M0,45 C120,90 250,0 500,45 L500,0 L0,0 Z"
      fill="rgba(28, 112, 42, 0.08)"
    />

    {/* Wave Border */}
    <path
      d="M0,45 C120,90 250,0 500,45"
      fill="none"
      stroke="rgba(255,255,255,0.20)"
      strokeWidth="2"
    />
  </svg>

  {/* Image */}
  <div className="absolute -top-20 left-1/2 -translate-x-1/2 z-30 w-[459px] h-[459px]">
  <img
    src="/plant5.png.png"
    alt="plant"
    className="w-full h-full object-contain"
  />
</div>

  {/* Content */}
  <div className="relative z-10 h-full flex  flex-col px-6 pt-[170px] pb-6">

    <div>
      <h2 className="text-white/60 text-[38px] mt-50 font-normal">
        Sansevieria plant
      </h2>

      <p className="text-white/60 text-sm mt-5 text-[20px] leading-6">
        Sansevieria plants are known for their sword-like leaves and ability to thrive in low-light conditions.
      </p>
    </div>

    {/* Bottom */}
    <div className="mt-auto flex items-center justify-between">
      <h3 className="text-white/60 text-[38px]  font-normal">
        Rs. 450/-
      </h3>

      <button className="w-[48px] h-[48px]  rounded-[14px] border border-white/40 flex items-center justify-center">

          <img
            src="/bag.png.png"
            alt="bag"
            
            className="w-[22px]"
          />

        </button>
    </div>
  </div>
</div>
{/* CARD 6 */}

    <div
  className="relative w-[450px] h-[600px] mr-10  mt-20
  rounded-[50px] 
  strokeWidth=2
  bg-white/5 backdrop-blur-xl"
>

  

  {/* Wave */}
  <svg
    viewBox="0  0 500 80  "
    preserveAspectRatio="none"
    className="absolute top-0 left-0 w-full h-[70px] block z-0"
  >
    {/* Wave Fill */}
    <path
      d="M0,45 C120,90 250,0 500,45 L500,0 L0,0 Z"
      fill="rgba(28, 112, 42, 0.08)"
    />

    {/* Wave Border */}
    <path
      d="M0,45 C120,90 250,0 500,45"
      fill="none"
      stroke="rgba(255,255,255,0.20)"
      strokeWidth="2"
    />
  </svg>

  {/* Image */}
  <div className="absolute -top-20 left-1/2 -translate-x-1/2 z-30 w-[459px] h-[459px]">
  <img
    src="/plant6.png.png"
    alt="plant"
    className="w-full h-full object-contain"
  />
</div>

  {/* Content */}
  <div className="relative z-10 h-full flex  flex-col px-6 pt-[170px] pb-6">

    <div>
      <h2 className="text-white/60 text-[38px] mt-50 font-normal">
        Agave plant
      </h2>

      <p className="text-white/60 text-sm mt-5 text-[20px] leading-6">
        The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves and architectural forms.
      </p>
    </div>

    {/* Bottom */}
    <div className="mt-auto flex items-center justify-between">
      <h3 className="text-white/60 text-[38px]  font-normal">
        Rs. 359/-
      </h3>

      <button className="w-[48px] h-[48px]  rounded-[14px] border border-white/40 flex items-center justify-center">

          <img
            src="/bag.png.png"
            alt="bag"
            
            className="w-[22px]"
          />

        </button>
    </div>
  </div>
  
</div>


  </div>
  

</div>
{/* TITLE */}

  <div className="relative mt-[200px] mb-20">

    <h2 className="text-white text-[55px] font-inter text-center font-semibold z-10 relative">
      Customer Review
    </h2>

    {/* LEFT CURVE */}
    <div className="absolute left-[55px] top-1/2 -translate-y-1/2 w-[60px] h-[60px] border-l-[4px] border-b-[4px] border-[#EBD300]/20 rounded-tl-[20px] ml-[470px]"></div>

    {/* RIGHT CURVE */}
    <div className="absolute right-[55px] top-1/2 -translate-y-1/2 w-[60px] h-[60px] border-r-[4px] border-t-[4px] border-[#EBD300]/20 rounded-tr-[20px] mr-[470px]"></div>

  </div>

  {/* CARD GRID */}

  <div className="grid grid-cols-3 gap-5">


{/*small card 1 */}
  <div
  className="relative w-[450px] h-[400px] ml-10 mt-[100px]
  rounded-[50px] overflow-hidden
  bg-white/5 backdrop-blur-xl"
>

  {/* Card Border */}
  <div className="absolute inset-0 rounded-[50px] border border-white/20 z-20 pointer-events-none" />

  {/* Wave Top */}
  <svg
    viewBox="0 0 500 80"
    preserveAspectRatio="none"
    className="absolute top-0 left-0 w-full h-[60px] z-0"
  >
    <path
      d="M0,45 C120,90 250,0 500,45"
      fill="none"
      stroke="rgba(255,255,255,0.18)"
      strokeWidth="2"
    />
  </svg>

 
  {/* Main Content */}
  <div className="relative z-10 p-10 pt-20">

    {/* Profile */}
    <div className="flex items-center gap-4">
      <img
        src="/girlimg1.png.png"
        alt="user"
        className="w-20 h-20 rounded-full object-cover"
      />

      <div>
        <h2 className="text-white text-[38px] font-semibold leading-none">
          Shelly Russel
        </h2>

        <div className="flex gap-1 mt-2 text-yellow-400 text-xl">
          ★ ★ ★ ★ ★
        </div>
      </div>
    </div>

    {/* Review Text */}
    <p className="text-white/70 text-[20px] leading-10 mt-10">
      Just got my hands on some absolutely awesome plants, and I couldn’t be happier!
    </p>
  </div>
  
</div>


{/*small card 2 */}
  <div
  className="relative w-[450px] h-[400px] ml-5  mt-[100px]
  rounded-[50px] overflow-hidden 
  bg-white/5 backdrop-blur-xl"
>

  {/* Card Border */}
  <div className="absolute inset-0 rounded-[50px] border border-white/20 z-20 pointer-events-none" />

  {/* Wave Top */}
  <svg
    viewBox="0 0 500 80"
    preserveAspectRatio="none"
    className="absolute top-0 left-0 w-full h-[60px] z-0"
  >
    <path
      d="M0,45 C120,90 250,0 500,45"
      fill="none"
      stroke="rgba(255,255,255,0.18)"
      strokeWidth="2"
    />
  </svg>

 
  {/* Main Content */}
  <div className="relative z-10 p-10 pt-20">

    {/* Profile */}
    <div className="flex items-center gap-4">
      <img
        src="/girlimg2.png.jpg"
        alt="user"
        className="w-20 h-20 rounded-full object-cover"
      />

      <div>
        <h2 className="text-white text-[38px] font-semibold leading-none">
          Lula Rolfson
        </h2>

        <div className="flex gap-1 mt-2 text-yellow-400 text-xl">
          ★ ★ ★ ★ ★
        </div>
      </div>
    </div>

    {/* Review Text */}
    <p className="text-white/70 text-[20px] leading-10 mt-10">
      Each one has its own unique charm and personality, and they’ve already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.
    </p>
  </div>
  
</div>

{/*small card 3 */}
  <div
  className="relative w-[450px] h-[400px] mr-10  mt-[100px]
  rounded-[50px] overflow-hidden 
  bg-white/5 backdrop-blur-xl"
>

  {/* Card Border */}
  <div className="absolute inset-0 rounded-[50px] border border-white/20 z-20 pointer-events-none" />

  {/* Wave Top */}
  <svg
    viewBox="0 0 500 80"
    preserveAspectRatio="none"
    className="absolute top-0 left-0 w-full h-[60px] z-0"
  >
    <path
      d="M0,45 C120,90 250,0 500,45"
      fill="none"
      stroke="rgba(255,255,255,0.18)"
      strokeWidth="2"
    />
  </svg>

 
  {/* Main Content */}
  <div className="relative z-10 p-10 pt-20">

    {/* Profile */}
    <div className="flex items-center gap-4">
      <img
        src="/girlimg3.png.png"
        alt="user"
        className="w-20 h-20 rounded-full object-cover"
      />

      <div>
        <h2 className="text-white text-[38px] font-semibold leading-none">
          Carol Huels
        </h2>

        <div className="flex gap-1 mt-2 text-yellow-400 text-xl">
          ★ ★ ★ ★ ★
        </div>
      </div>
    </div>

    {/* Review Text */}
    <p className="text-white/70 text-[20px] leading-10 mt-10">
      It's like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!
    </p>
  </div>

 
  
</div>
 

 

 
 </div>

  {/* TITLE */}

  <div className="relative mt-[200px] mb-20">

    <h2 className="text-white text-[55px] font-inter text-center font-semibold z-10 relative">
      Our Best o2
    </h2>

    {/* LEFT CURVE */}
    <div className="absolute left-[55px] top-1/2 -translate-y-1/2 w-[60px] h-[60px] border-l-[4px] border-b-[4px] border-[#55B000]/20 rounded-tl-[20px] ml-[530px]"></div>

    {/* RIGHT CURVE */}
    <div className="absolute right-[55px] top-1/2 -translate-y-1/2 w-[60px] h-[60px] border-r-[4px] border-t-[4px] border-[#55B000]/20 rounded-tr-[20px] mr-[530px]"></div>

  </div>

  <div
  className="relative w-[1450px] h-[755px] ml-10 mr-10
  rounded-[80px] 
  bg-white/5 backdrop-blur-xl
  border border-white/10  mt-50
  flex items-center px-20"
>

  
  {/* Left Plant Image */}
  <div className="absolute -left-20 -top-40 z-20">
    <img
      src="/big-plant.png.png"
      alt="plant"
      className="w-[877px]  h-[877px] object-contain drop-shadow-2xl"
    />
  </div>

  {/* Right Content */}
  <div className="relative z-10 w-full pl-[700px] text-left text-white tracking-[-1] leading-tight">

    <h1 className="text-[30px]  leading-[70px] mt-[-30px] font-semibold ">
      We Have Small And Best O2 Plants Collection’s
    </h1>

    <p className="text-white/70 text-[20px] leading-[44px] mt-3 font-semibold max-w-[760px]">
      Oxygen-producing plants, often referred to as "O2 plants,"
      are those that release oxygen into the atmosphere through
      the process of photosynthesis.
    </p>

    <p className="text-white/70 text-[20px] leading-[44px] font-semibold  mt-3 max-w-[760px]">
      Many plants can help filter out pollutants and toxins
      from the air, such as formaldehyde, benzene, and
      trichloroethylene. This makes the air cleaner and
      healthier to breathe.
    </p>

    {/* Bottom */}
    <div className="flex items-center justify-between mt-5 max-w-[760px]">

      {/* Button */}
      <button
        className="
        rounded-[20px] px-5 py-3
        border border-white/40
        text-[20px] text-white/80
        hover:bg-white/10 transition"
      >
        Explore
      </button>

      {/* Slider */}
      <div className="flex items-center gap-10 text-white/70 text-[40px]">
        <span>‹</span>

        <span className="text-white text-[30px] font-medium">
          01/
        </span>
        <span className="text-white text-[20px]  font-medium">
          04
        </span>

        <span>›</span>
      </div>
    </div>
  </div>
</div>

{/* FOOTER */}
<footer className="w-full text-white px-20 py-16 mt-20">

  {/* Top Dots */}
  <div className="flex justify-center gap-3 mb-16">
    <div className="w-5 h-2 rounded-full bg-white/80"></div>
    <div className="w-2 h-2 rounded-full bg-white/50"></div>
    <div className="w-2 h-2 rounded-full bg-white/50"></div>
  </div>

  {/* Footer Content */}
  <div className="flex justify-between">

    {/* Left */}
    <div className="max-w-[350px]">

      {/* Logo */}
      <div className="flex items-center ">

          <img
            src="/logo.png.png"
            alt="logo"
            className="w-12 h-12"
          />

          <h1 className="text-[28px] font-black leading-[100%]">
            FloraVision.
          </h1>

        </div>

      {/* Text */}
      <p className="text-white/80 text-28px  leading-10 mt-8">
        "From lush indoor greens to vibrant outdoor blooms,
        our plants are crafted to thrive and elevate your
        living environment."
      </p>

      {/* Social */}
      <div className="flex gap-10 mt-14 text-2xl font-semibold">
        <span>FB</span>
        <span>TW</span>
        <span>LI</span>
      </div>
    </div>

    {/* Center */}
    <div>
      <h2 className="text-28px font-semibold mb-8">
        Quick Link’s
      </h2>

      <div className="flex flex-col underline gap-5 text-white/80 text-24px">
        <a href="#">Home</a>
        <a href="#">Type’s Of plant’s</a>
        <a href="#">Contact</a>
        <a href="#">Privacy</a>
      </div>
    </div>

    {/* Right */}
    <div className="w-[500px]">

      <h2 className="text-28px font-semibold mb-8">
        For Every Update.
      </h2>

      {/* Input */}
      <div
        className="flex items-center 
        border border-white rounded-xl overflow-hidden"
      >
        <input
          type="text"
          placeholder="Enter Email"
          className="w-full h-[70px]
          bg-transparent outline-none
          px-3 text-24px"
        />

        <button
          className="h-[70px] px-3
          bg-white text-black
          text-27px  font-semibold"
        >
          SUBSCRIBE
        </button>
      </div>

      {/* Copyright */}
      <p className="text-white/70 text-xl mt-28">
        FloraVision © all right reserve
      </p>
    </div>
  </div>
</footer>



  
 </div>
 
    
    

  );
}