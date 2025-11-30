import Image from "next/image";
import { CategoryTabs } from "./CategoryTabs";

const SearchAndFilterCategories = () => {
  return (
    <>
      <div className="flex flex-col 2xl:flex-row  justify-between 2xl:items-center w-full">
        <div className="flex flex-col 2xl:flex-row 2xl:items-center gap-3 ">
          {/* Search Input */}
          <div className="flex  items-center w-full lg:w-[400px] bg-[#E1E5EB] rounded-lg px-4 py-2 gap-2">
            <Image
              src="/icons/search-icon.svg"
              width={16}
              height={16}
              alt="Search Icon"
            />
            <input
              placeholder={"User, E-mail, Status, Ticket ID...."}
              type="search"
              className="flex-1 bg-transparent outline-none text-[14px] text-[#333] placeholder-[#999]"
            />
          </div>

          {/* Filter Button */}
          <button className="flex w-fit mb-1 2xl:mb-0 cursor-pointer items-center gap-2 px-4 py-2 bg-white border border-[#D9D9D9] rounded-lg hover:bg-[#F5F5F5] transition-colors">
            <Image
              src="/icons/filter-icon.svg"
              width={16}
              height={16}
              alt="Filter Icon"
            />
            <span className="text-[14px] font-medium text-[#333]">Filter</span>
          </button>
        </div>
        <div className="w-fit">
          <button className="  flex items-center w-full p-2 gap-8 rounded-lg border border-[#D9D9D9] justify-between">
            <span className="text-[14px] font-bold text-[#595959]">
              All Fields
            </span>
            <Image
              src="/icons/bottom-arrow-black.svg"
              width={16}
              height={16}
              alt="Search Icon"
            />
          </button>
        </div>
      </div>
      <CategoryTabs />
    </>
  );
};

export default SearchAndFilterCategories;
