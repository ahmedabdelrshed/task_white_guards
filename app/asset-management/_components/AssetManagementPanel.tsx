import Image from "next/image";

const AssetManagementPanel = () => {
  return (
    <div className="bg-white rounded-2xl mt-4 p-4">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center">
        <h3 className="text-lg font-semibold">Assets Inventory</h3>
        <button className="bg-[#008fe3] flex  w-fit items-center text-[14px] cursor-pointer font-semibold text-white px-4 py-2 rounded-lg">
          <span className="border-r pr-1 border-white">Add Category</span>
          <Image
            src="/icons/bottom-arrow.svg"
            className="ml-2"
            alt=""
            width={14}
            height={8}
          />
        </button>
      </div>
      <p className="text-[#8A9099] text-sm">
        Manage your organization&apos;s IT assets and infrastructure
      </p>
      <div className="bg-[#E1E5EB] p-1 mt-2 rounded-lg w-fit">
        <button className="rounded-lg text-[14px] py-2 font-semibold pr-[16px] bg-white  pl-4">
          Categories
          <span className="w-7 h-7 rounded-full bg-[#7373731A] ml-2 p-1 text-[12px] text-[#1A1C20]">
            80
          </span>
        </button>
        <button className="rounded-lg text-[14px] py-2 font-semibold pr-[16px]  pl-4 text-[#737373]">
          Vendors
          <span className="w-7 h-7 rounded-full bg-[#7373731A] ml-2 p-1 text-[12px] text-[#1A1C20]">
            12
          </span>
        </button>
      </div>
    </div>
  );
};

export default AssetManagementPanel;
