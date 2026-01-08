import { NavLink } from "react-router-dom";

const HeroArea = () => {
  return (
    <div className="HeroArea bg-[url('/imgs/Hero.jpg')]  h-screen bg-fixed  md:bg-cover  flex items-end justify-center text-center pb-20  ">
      <div className="main  text-white  ">
        <h1 className="sm:text-xl hw-txt ">NECROSE</h1>
        <h6 className="text-xl md:text-3xl ">
          Where Every Scent Tells Your Story.
        </h6>
        <div className="section flex  justify-around underline text-sm underline-offset-4 my-5 hw-txt ">
          <NavLink to={"/premium-section"}>
            <p>Dicover Premium Collection</p>
          </NavLink>
          <NavLink to={"/sale-section"}>
            <p>Hot Sale</p>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default HeroArea;
