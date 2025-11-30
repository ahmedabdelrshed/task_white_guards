import Image from "next/image";
import CategoryCard from "./CategoryCard";
import { CategoriesData } from "./data";

const CategoriesList = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
      {CategoriesData.map((category, index) => (
        <CategoryCard key={index} {...category} />
      ))}
      {/*  Add Category + Card */}
      <div className="w-[280px] h-[280px] p-2 rounded-2xl border-2 border-dashed border-[#A8D9FF] flex items-center justify-center cursor-pointer">
        <Image
          src="/icons/categories-icons/add-icon.svg"
          width={100}
          height={100}
          alt="Category Icon"
        />
      </div>
    </div>
  );
};

export default CategoriesList;
