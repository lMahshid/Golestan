import Image from "../../assets/Images/center/image-1.png";
const Center = () => {
  return (
    <>
      <div className="w-[100%] h-[395px] flex items-center justify-center bg-gradient-to-t from-[#D2D2D2] to-[#FBFBFB] mt-[100px]  ">
        <div className="w-[350px] h-[350px]  relative rtl flex flex-col IranS gap-3 items-start justify-center">
          <span className="text-[28px] text-red font-light ">چای گلستان</span>
          <span className="text-[18px] text font-light ">
            سابقه‌ای به قدمت یک عمر
          </span>
        </div>
        <div className="w-[330px] h-[330px] relative ttb">
          <img src={Image} />{" "}
        </div>
      </div>
     
    </>
  );
};

export default Center;
