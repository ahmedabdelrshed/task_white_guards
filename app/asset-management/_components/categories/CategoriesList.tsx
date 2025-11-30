import Image from "next/image";
import CategoryCard from "./CategoryCard";
import { CategoriesData } from "./data";
import"./categoryCard.css";
const CategoriesList = () => {
  return (
    <div className="card-category-wrapper">
      {CategoriesData.map((category, index) => (
        <CategoryCard key={index} {...category} />
      ))}
      {/*  Add Category + Card */}
      <div className=" h-[280px] p-2 rounded-2xl border-2 border-dashed border-[#A8D9FF] flex items-center justify-center cursor-pointer">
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
