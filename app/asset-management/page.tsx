import AssetManagementPanel from "./_components/AssetManagementPanel";
import AssetsCards from "./_components/AssetsCards/AssetsCards";
import Categories from "./_components/categories/Categories";
import RecentActivity from "./_components/RecentActivity/RecentActivity";

const AssetsManagement = () => {
  return (
    <div>
      <AssetManagementPanel />
      <AssetsCards />
      <div className="flex flex-col 2xl:flex-row mt-2 gap-2 justify-between">
      <Categories />
        {/* Recent Activity Component */}
        <RecentActivity />
      </div>
    </div>
  );
};

export default AssetsManagement;
