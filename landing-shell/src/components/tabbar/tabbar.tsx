import React from "react";
type ServiceKey = "chat" | "jobs" | "ecommerce" | "matrimony";

interface TabBarProps {
  openTabs: ServiceKey[];
  activeTab: ServiceKey | null;
  onTabClick: (key: ServiceKey) => void;
  onTabClose: (key: ServiceKey) => void;
  servicesMap: Record<ServiceKey, { title: string }>;
}

export default function TabBar({
  openTabs,
  activeTab,
  onTabClick,
  onTabClose,
  servicesMap,
}: TabBarProps) {
  return (
    <div style={{
      display: "flex",
      background: "#eaf3fd",
      padding: "6px 12px",
      borderBottom: "1px solid #ddd",
      minHeight: "36px"
    }}>
      {openTabs.map((key) => (
        <div
          key={key}
          style={{
            display: "flex",
            alignItems: "center",
            marginRight: 12,
            padding: "5px 14px",
            background: activeTab === key ? "#fff" : "#e0eaff",
            borderRadius: 6,
            border: activeTab === key ? "2px solid #339" : "1px solid #ccc",
            cursor: "pointer",
            fontWeight: activeTab === key ? 700 : 500,
          }}
          onClick={() => onTabClick(key)}
        >
          {servicesMap[key].title}
          <span
            style={{
              marginLeft: 8,
              color: "#666",
              fontWeight: 900,
              cursor: "pointer"
            }}
            onClick={e => {
              e.stopPropagation();
              onTabClose(key);
            }}
            title="Close tab"
          >
            ×
          </span>
        </div>
      ))}
    </div>
  );
}
