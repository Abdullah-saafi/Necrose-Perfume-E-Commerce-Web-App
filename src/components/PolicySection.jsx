import { MdOutlineLocalPolice } from "react-icons/md";
import { SlLike } from "react-icons/sl";

const PolicySection = () => {
  return (
    <div className="relative  overflow-hidden p-5 min-h-screen my-5  flex items-end justify-center">
      <video
        src="/videos/policyBg.mp4"
        autoPlay
        muted
        loop
        className="absolute inset-0 w-full h-full object-cover scale-110 blur-xs"
      />

      <div className="absolute inset-0 bg-black/20 "></div>

      <div className="relative z-10 flex flex-wrap items-end justify-center gap-6 h-full  ">
        <div className="bg-white/30 backdrop-blur-3xl rounded-xl p-10 dFlex flex-col  ">
          <p className="text-8xl">
            <MdOutlineLocalPolice />
          </p>
          <h1 className="text-2xl font-bold   ">
            Awarded by Consumer Association of Pakistan
          </h1>
          <h6 className="font-black">
            Consumer Association of Pakistan recognized Scents N Stories in the
            17th Consumer Choice Awards
          </h6>
        </div>
        <div className="bg-white/30 backdrop-blur-md rounded-xl p-10 dFlex flex-col">
          <p className="text-8xl">
            <SlLike />
          </p>
          <h1 className="text-2xl font-bold   ">Super Macerated Perfumes</h1>
          <h6 className="font-black">
            Consumer Association of Pakistan recognized Scents N Stories in the
            17th Consumer Choice Awards
          </h6>
        </div>
      </div>
    </div>
  );
};

export default PolicySection;
