const ConnectSection = () => {
  return (
    <div className="main flex flex-wrap justify-center items-center border border-gray-200 py-5 my-5   ">
      <div className="heading mx-5">
        <h1 className="text-xl font-bold">
          Let's keep in touch ! Get email offers & the latest news from us
        </h1>
      </div>
      <div className="flex my-4 ">
        <input
          className="border border-gray-300  outline-none md:text-xl"
          type="text"
          placeholder="Enter your Email"
        />
        <input
          className="  cursor-pointer py-2 rounded-br-full rounded-tr-full bg-red-700 h-full text-white  font-bold md:text-xl"
          type="submit"
          value="Subscribe"
        />
      </div>
    </div>
  );
};

export default ConnectSection;
