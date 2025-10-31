interface FooterCardProps {
  img: string;
  title: string;
  info: string[];
}

const Footer_Cards = ({ img, title, info }: FooterCardProps) => {
  return (
    <div className="h-[350px] w-[170px] p-[10px] flex flex-col ">
      <div className="img w-full h-[90px] flex justify-center items-center mb-[20px]">
        <img src={img} alt={title} className="h-full object-contain" />
      </div>
      <hr className="text-gray " />
      <div className="title w-full h-[40px] IranS flex justify-center items-center my-[5px]">
        <span className="text-[#FFFFFF] font-extralight text-[14px] text-center mx-auto">
          {title}
        </span>
      </div>
      <hr className="text-gray mb-[30px]" />
      <div className="item w-full h-[140px] flex flex-col gap-1">
        {info.map((i, index) => (
          <a
            href="#"
            key={index}
            className="w-[110px] h-[28px] IranS text-[#BCBEC0] font-extralight text-[11px]"
          >
            {i}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Footer_Cards;
