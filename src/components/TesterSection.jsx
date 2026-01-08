import { Link } from "react-router-dom";

const TesterSection = () => {
  return (
    <div className="main sectionCss h-screen overflow-hidden my-10 ">
      <div className="Sectionheader">
        <h1>Testers</h1>
        <p>
          <Link to="/PremiumPage">Explore</Link>
        </p>
      </div>
      <div className="main flex flex-col-reverse md:flex-row  md:rounded-4xl overflow-hidden ">
        <div className="img md:w-[70%] relative  overflow-hidden ">
          <img src="/imgs/testerimg.jpg" alt="" className=" object-cover" />
          <div className="absolute inset-0 pointer-events-none bg-linear-to-r  from-black via-transparent to-black"></div>
        </div>
        <div className="text md:w-[30%] bg-black text-white flex flex-col items-center   justify-items-start gap-5 p-6">
          <h1 className="text-4xl md:text-7xl font-extrabold  ">
            Don't <br /> Know <br /> Where to
            <br /> start?
          </h1>
          <button className="text-white w-50 mt-6 px-6 py-3  border  rounded-full hover:scale-105 cursor-pointer zoom-in-out">
            Try Samples
          </button>
        </div>
      </div>
    </div>
  );
};

export default TesterSection;
