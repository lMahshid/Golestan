import Svg from "../../assets/Images/Cards/svg.png";
interface CardProps {
  img: string;
  title: string;
  images: string[];
  info: string;
}
const Cards = ({ img, title, images, info }: CardProps) => {
  return (
    <>
      <div className="w-full h-[365px] mt-[120px] flex justify-center ">
        <div className="flex h-full w-[680px] gap-7">
          <div className="img-right h-full w-[214px]  pt-[20px]">
            <img src={img} />
          </div>
          <div className="info h-full w-[448px] bg  flex flex-col ">
            <div className="title flex w-full h-[82px] items-end gap-5">
              <img src={Svg} className="w-[69px] h-[62px]" />
              <h2 className="IranS text-red text-[20px] font-medium">
                {title}
              </h2>
            </div>
            <hr className="text-gray mt-[10px] " />
            <div className="weight flex justify-around w-full h-[53px] items-center">
              <h2 className="h-full w-[223px] p-[10px] pt-3 IranS text-[14px] font-bold text-[#52575B] ">
                وزن های موجود
              </h2>
              <div className="flex gap-1 h-full w-[223px] p-[4px] justify-end">
                {images.map((src, i) => (
                  <img key={i} src={src} className="w-[40px] h-[40px]" />
                ))}
              </div>
            </div>
            <hr className="text-gray  " />
            <div className="info-text w-full mb-[20px] h-[170px] IranS text-[#94979A] text-[14px] text-start leading-8 font-extralight pt-[14px]">
              <p>{info}</p>
            </div>
            <div className="btn-red IranS">
              <button className="btn btn-soft w-[130px] h-[43px] bg-white border-1 rounded-[5px] border-[#7C7D7E] text-[#7C7D7E] hover:bg-[#ED1C24] hover:border-[#ED1C24] hover:text-white font-medium text-[14px]">
               <a href="#">خرید محصول</a>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cards;
