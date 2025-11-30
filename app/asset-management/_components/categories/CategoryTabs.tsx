"use client";
import { useState } from "react";

export const CategoryTabs = () => {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="flex mt-4 items-center gap-4 w-fit border-b border-[#E0E0E0] bg-white">
      {/* All Tab */}
      <button
        onClick={() => setActiveTab("all")}
        className={`px-4 py-1 cursor-pointer text-[12px]  transition-colors border-b-2 ${
          activeTab === "all"
            ? "text-[#333] border-b-[#333]"
            : "text-[#999] border-b-transparent hover:text-[#666]"
        }`}
      >
        All
      </button>

      {/* Default Category Tab */}
      <button
        onClick={() => setActiveTab("default")}
        className={`px-4 py-1 cursor-pointer text-[12px]  transition-colors border-b-2 ${
          activeTab === "default"
            ? "text-[#333] border-b-[#333]"
            : "text-[#999] border-b-transparent hover:text-[#666]"
        }`}
      >
        Default Category
      </button>

      {/* Custom Category Tab */}
      <button
        onClick={() => setActiveTab("custom")}
        className={`px-4 py-1 cursor-pointer text-[12px]  transition-colors border-b-2 ${
          activeTab === "custom"
            ? "text-[#333] border-b-[#333]"
            : "text-[#999] border-b-transparent hover:text-[#666]"
        }`}
      >
        Custom Category
      </button>
    </div>
  );
};