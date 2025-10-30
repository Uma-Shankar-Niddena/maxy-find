



import dynamic from "next/dynamic";
import React, { useState } from "react";
import TabBar from '../components/tabbar/tabbar';
import ServiceMenu from '../components/servicemenu'; // adjust path according to your structure.

type ServiceKey = "chat" | "jobs" | "ecommerce" | "matrimony";

const ChatComponent = dynamic(() => import('chat/ChatComponent'), { ssr: false });
const JobsComponent = dynamic(() => import('linkdin/linkdinComponent'), { ssr: false });
const EcommerceComponent = dynamic(() => import('ecom/ecommerceComponent'), { ssr: false });
const MatrimonyComponent = dynamic(() => import('matrimony/matrimonyComponent'), { ssr: false });

const servicesMap: Record<ServiceKey, { title: string; component: React.ReactNode }> = {
  chat: { title: "Chat", component: <ChatComponent /> },
  jobs: { title: "Jobs", component: <JobsComponent /> },
  ecommerce: { title: "E-Commerce", component: <EcommerceComponent /> },
  matrimony: { title: "Matrimony", component: <MatrimonyComponent /> },
};

const tabSpecs: { key: ServiceKey; title: string }[] = [
  { key: "chat", title: "Chat" },
  { key: "ecommerce", title: "E-Commerce" },
  { key: "jobs", title: "Jobs" },
  { key: "matrimony", title: "Matrimony" }
];

export default function LandingShell() {
  const [openTabs, setOpenTabs] = useState<ServiceKey[]>([]);
  const [activeTab, setActiveTab] = useState<ServiceKey | null>(null);

  const handleTabOpen = (key: ServiceKey) => {
    setOpenTabs((tabs) => {
      const filtered = tabs.filter(tab => tab !== key);
      return [...filtered, key].slice(-4);
    });
    setActiveTab(key);
  };

  const handleTabClose = (key: ServiceKey) => {
    setOpenTabs((tabs) => {
      const newTabs = tabs.filter(tab => tab !== key);
      if (activeTab === key) setActiveTab(newTabs[newTabs.length - 1] ?? null);
      return newTabs;
    });
  };

  const handleTabBarClick = (key: ServiceKey) => {
    
    

    setOpenTabs((tabs) => {
    
      const filtered = tabs.filter(tab => tab !== key);
      return [...filtered, key];
    });
    setActiveTab(key);
  };

  const renderTabs = () => {
    if (openTabs.length === 0 || !activeTab) return null;

    if (openTabs.length === 1) {
      return (
        <div style={{ width: "100%" }}>
          {servicesMap[activeTab].component}
        </div>
      );
    }

    let leftTab = openTabs.length > 1 ? openTabs[openTabs.length - 2] : activeTab;
    let  rightTab = openTabs[openTabs.length - 1];
    const leftWidth = leftTab === "chat" ? "30%" : "50%";
   
    const rightWidth = leftTab === "chat" ? "70%" : "50%";

    return (
      <>
        <div style={{ width: leftWidth, borderRight: "1px solid #eee" }}>
          {  
          
        
          
          rightTab==="chat"?servicesMap[rightTab].component:servicesMap[leftTab].component}
        </div>
        <div style={{ width: rightWidth }}>
          {
           rightTab==="chat"?servicesMap[leftTab].component:servicesMap[rightTab].component}
          
          
        </div>
      </>
    );
  };

  // ...handleTabClose, handleTabBarClick, renderTabs remain unchanged

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      
      {/* 9 dots Menu in the top right corner */}
         <header className="flex items-center justify-between px-8 py-3 border-b bg-gray-50">
        <span className="text-xl font-bold tracking-wide text-blue-700">Maxy Finds</span>
        <ServiceMenu onSelect={handleTabOpen} />
      </header>

      {/* Your Tab Bar */}
      <TabBar
        openTabs={openTabs}
        activeTab={activeTab}
        onTabClick={handleTabBarClick}
        onTabClose={handleTabClose}
        servicesMap={servicesMap}
      />

      {/* Content Area */}
      <div style={{ flex: 1, display: "flex" }}>
        {openTabs.length === 0
          ? <div style={{ margin: "auto", fontSize: 20 }}>Click a service tab to begin</div>
          : renderTabs()}
      </div>
    </div>
  );
}
