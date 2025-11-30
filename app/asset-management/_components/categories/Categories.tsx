import CategoriesList from "./CategoriesList";
import SearchAndFilterCategories from "./SearchAndFilterCategories";

const Categories = () => {
  return (
      <div className="flex-1 bg-white p-3 space-y-4 rounded-2xl border border-[#E1E5EB]">
          <SearchAndFilterCategories />
          <CategoriesList/>
    </div>
  );
}

export default Categories