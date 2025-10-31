import Footer_Cards from "../Footer_cards/Footer_cards";
import Img_1 from "../../assets/Images/footer/img-1.png";
import Img_2 from "../../assets/Images/footer/img-2.png";
import Img_3 from "../../assets/Images/footer/img-3.png";
import Img_4 from "../../assets/Images/footer/img-4.png";

const Footer = () => {
  const FooterCardData = [
    {
      img: Img_1,
      title: "چای گلستان",
      info: ["چای ممتاز هندوستان", "چای ممتاز ارل‌گری" , "چای سیلان عطری" , "چای ممتاز سیلان" , "چای صبحانه گلستان"],
    },
    {
      img: Img_2,
      title: "تی‌بگ گلستان",
      info: ["تی‌یگ بلک‌لاین", "تی‌بگ ارل‌گری" , "دمنوش نعناع" ,"دمنوش بابونه" ,"دمنوش چای‌سبز"],
    },
    {
      img: Img_3,
      title: "ادویه گلستان",
      info: ["زعفران ممتاز خراسان", "ادویه کاری", "ادویه ماست و خیار" ,"فلفل سیاه خالص" ,"زردچوبه ممتاز"],
    },
    {
      img: Img_4,
      title: "حبوبات گلستان",
      info: ["لوبیا قرمز ممتاز", "لوبیاچیتی گلستان" , "عدس کانادایی" , "نخود زودپز کرمانشاه" , "لوبیا سفید گلستان"],
    },
  ];

  return (
    <div className="w-full h-[490px] bg-[#262626] flex flex-col justify-center gap-10">
        <div className="h-[370px] w-[full] flex pt-[30px]"> 
             <div className="footer_main flex w-full h-[360px] justify-center items-center gap-5">
        {FooterCardData.map((item, index) => (
          <Footer_Cards
            key={index}
            img={item.img}
            title={item.title}
            info={item.info}
          />
        ))}
      </div>
        </div>
     
      <div className="footer-b w-full h-[95px]  flex flex-col IranS font-extralight items-center justify-center">
        <span className="text-[#9F9F9F] text-[14px]">All Right Reserved Golestan Company 2022-2025</span>
        <span className="text-[#7B7B7B] text-[13px]">Design By: Golestan Studio</span>
      </div>
    </div>
  );
};

export default Footer;
