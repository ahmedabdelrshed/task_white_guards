import './AssetsCards.css';
import { AssetCard } from "./AssetCard";

const AssetsCards = () => {
  return (
    <div className="bg-white rounded-2xl mt-4 px-1 py-3 flex flex-wrap gap-3 ">
     
        {/* Card 1: Total Assets */}
        <AssetCard
          icon="/icons/Total_Asset.svg"
          title="Total Assets"
          iconBgColor="bg-[#0A8AE71A]"
          mainValue={400}
          unit="Asset"
          change="+5 This Day↑"
          changeColor="text-[#1BA967]"
          bgGradientClass="bg-total-asset"
        />

        {/* Card 2: Active Assets */}
        <AssetCard
          icon="/icons/active-asset.svg"
          title="Active Assets"
          iconBgColor="bg-[#1BA9671A]"
          mainValue={80}
          unit="Asset"
          change="+5 This Day↑"
          changeColor="text-[#1BA967]"
          bgGradientClass="bg-active-asset"
          progressPercentage={90}
        />

        {/* Card 3: Disabled Assets */}
        <AssetCard
          icon="/icons/disabled-asset.svg"
          title="Disabled Assets"
          iconBgColor="bg-[#EA23401A]"
          mainValue={4}
          unit="Asset"
          change="+1 This Day↑"
          changeColor="text-[#EA2340]"
          bgGradientClass="bg-disabled-asset"
          showLink={true}
          linkText="View Breached"
          linkHref="#"
        />
    
    </div>
  );
}

export default AssetsCards