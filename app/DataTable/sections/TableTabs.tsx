import "../data-table.scss";

export const TableTabs = ({ tabs, activeTab, onTabChange }: any) => {
  if (tabs.length === 0) return null;
  return (
    <div className="table__tabs">
      {tabs.map((tab: any) => (
        <button
          key={tab.value}
          className={`table__tab ${tab.value === activeTab ? "active" : ""}`}
          onClick={() => onTabChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};
