import Image from "next/image";

export interface CategoryCardProps {
  icon: string;
  color_bg_icon: string;
  name: string;
  number_of_assets: number;
  number_of_this_month_assets: number;
  status: {
    low: number;
    medium: number;
    high: number;
    cretical: number;
  };
  active_rate_asset: number;
}
const CategoryCard = ({
  icon,
  color_bg_icon,
  name,
  number_of_assets,
  number_of_this_month_assets,
  status,
  active_rate_asset,
}: CategoryCardProps) => {
  return (
    <div className="w-[280px] h-[280px] p-2 rounded-2xl border border-[#A8D9FF]">
      <div className="flex justify-between mb-8">
        <div className="flex items-center gap-2">
          <div
            className={`w-[45px] h-[45px] ${color_bg_icon} rounded-full flex items-center justify-center`}
          >
            <Image src={icon} width={20} height={20} alt="Category Icon" />
          </div>
          <span className="font-bold">{name}</span>
        </div>
        <button className="text-3xl cursor-pointer block mt-[-20px] text-[#737373]">
          ...
        </button>
      </div>
      <div className="flex justify-between items-center">
        <div className="flex items-end">
          <h2 className="text-4xl font-semibold">{number_of_assets}</h2>
          <span className="text-[12px] text-[#737373]">Assets</span>
        </div>
        <span className={`text-[12px] text-[#1BA967]`}>
          +{number_of_this_month_assets} This Month↑
        </span>
      </div>
      {/* Assets Status */}
      <div className="flex gap-1 mt-4">
        {/* Low */}
        <div className="py-1 px-2 rounded bg-[#1BA96733] text-[10px] text-[#1BA967]">
          Low {status.low}
        </div>
        {/* Medium */}
        <div className="py-1 px-2 rounded bg-[#F5851533] text-[10px] text-[#F58515]">
          Medium {status.medium}
        </div>
        {/* High */}
        <div className="py-1 px-2 rounded bg-[#E7451E33] text-[10px] text-[#E7451E]">
          High {status.high}
        </div>
        {/* Critical */}
        <div className="py-1 px-2 rounded bg-[#E71E1E33] text-[10px] text-[#E71E1E]">
          Critical {status.cretical}
        </div>
      </div>
      {/* Asset Rate */}
      <div className="mt-6">
        <div className="flex justify-between items-center">
          <span className="text-[12px] text-[#595959] font-semibold">
            Active Asset Rate
          </span>
          <span className="font-semibold text-[12px]">
            {active_rate_asset}%
          </span>
        </div>
        <div className="w-full mt-2  max-w-[260px] h-[10px] bg-[#E0E0E0] rounded-full overflow-hidden">
          <div
            style={{ width: `${active_rate_asset}%` }}
            className="h-full bg-[#1BA967] rounded-full "
          ></div>
        </div>
      </div>
      <div className="h-px bg-[#D0D0D0] mt-6" />
    </div>
  );
};

export default CategoryCard;
