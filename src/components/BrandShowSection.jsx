const BrandShowSection = () => {
  return (
    <div className="relative h-screen overflow-hidden">
      <video
        src="/videos/1767356892656.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover  blur-sm"
      />

      <div className="absolute inset-0 bg-black/20 "></div>

      <div className="relative z-10 flex flex-col items-center justify-around h-full  text-center">
        <div className="bg-white/30 backdrop-blur-md rounded-xl p-10 w-screen">
          <h1 className="text-xl md:text-8xl font-extrabold text-white  zoom-in-out">
            New Year Sale Is Live
          </h1>
        </div>
        <div className="bg-white/30 backdrop-blur-md rounded-xl p-4  md:p-10 w-screen">
          <h6 className="mt-4 text-lg text-white animate-zoomIn delay-200">
            So what are you waiting for? Buy Now
          </h6>
          <button className="text-white mt-6 px-6 py-3  border  rounded-full hover:scale-105 cursor-pointer zoom-in-out">
            Shop Sale
          </button>
        </div>
      </div>
    </div>
  );
};

export default BrandShowSection;
