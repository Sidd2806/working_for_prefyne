import Navbar from "../components/navbar";
const Landing = () => {
  return (
    <div className='relative'>
      <div className="min-h-screen  flex flex-col">
        <Navbar />
        <div className="flex flex-1 flex-col  text-2xl  justify-center items-center">
          <div className="text-4xl font-bold">Welcome to Prefyne</div>
          <button className="border-[2px] mt-7 pt-4 pb-4 rounded-lg pr-9 pl-9 text-lg cursor-pointer">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default Landing;
