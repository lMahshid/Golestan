import Image from "../../assets/Images/header/image-1.png"
const Header = () => {
  return (
    <>
      <div className=" header h-[100px] w-full bg-[#262626] absolute flex  flex-row  justify-baseline gap-[110px]  items-center ps-[50px] pt-[20px] ">
        
          <div className="w-[170px] h-[105px] relative top-10 right-12"> <img src={Image} /></div>
        
        <div className=" w-[870px] h-[46px]  flex flex-row gap-[5px]">
          <div
            className=" h-full w-[116px] flex gap-[20px] items-center justify-baseline  "
          >
            <a href="#" className="text-[#AFB2B4] text-[14px] IranS">صفحه اصلی</a>
            <span className="w-[0.5px] h-[28px] bg-[#AFB2B4]"></span>
          </div>
          <div
            className=" h-full w-[128px] flex gap-[20px] items-center justify-baseline  "
          >
            <a href="#" className="text-[#AFB2B4] text-[14px] IranS">شرکت گلستان</a>
            <span className="w-[0.1px] h-[28px] bg-[#AFB2B4]"></span>
          </div>
          <div
            className=" h-full w-[103px] flex gap-[20px] items-center justify-baseline  "
          >
            <a href="#" className="text-[#AFB2B4] text-[14px] IranS">محصولات</a>
            <span className="w-[0.5px] h-[28px] bg-[#AFB2B4]"></span>
          </div>
          <div
            className=" h-full w-[76px] flex gap-[20px] items-center justify-baseline  "
          >
            <a href="#" className="text-[#AFB2B4] text-[14px] IranS">وبلاگ</a>
            <span className="w-[0.1px] h-[28px] bg-[#AFB2B4]"></span>
          </div>
           <div
            className=" h-full w-[102px] flex gap-[20px] items-center justify-baseline  "
          >
            <a href="#" className="text-[#AFB2B4] text-[14px] IranS">قرعه کشی</a>
            <span className="w-[0.5px] h-[28px] bg-[#AFB2B4]"></span>
          </div>
          <div
            className=" h-full w-[92px] flex gap-[20px] items-center justify-baseline  "
          >
            <a href="#" className="text-[#AFB2B4] text-[14px] IranS">استخدام</a>
            <span className="w-[0.1px] h-[28px] bg-[#AFB2B4]"></span>
          </div>
          <div
            className=" h-full w-[105px] flex gap-[20px] items-center justify-baseline  "
          >
            <a href="#" className="text-[#AFB2B4] text-[14px] IranS">تماس با ما</a>
            <span className="w-[0.5px] h-[28px] bg-[#AFB2B4]"></span>
          </div>
          <div
            className=" h-full w-[62px] flex gap-[20px] items-center justify-baseline  "
          >
            <a href="#" className="text-[#AFB2B4] text-[14px] IranS">EN</a>
           
          </div>
        </div>

      </div>
    </>
  );
};

export default Header;
