// import { useState, useEffect } from "react";
// import "./SidebarMenu.css";
// import { SlArrowDownCircle, SlArrowUpCircle } from "react-icons/sl";

// interface MenuItem {
//   label: string;
//   children?: MenuItem[];
// }

// interface SidebarMenuProps {
//   items: MenuItem[];
//   isOpen: boolean;
//   onClose: () => void;
// }

// const SidebarMenu = ({ items, isOpen, onClose }: SidebarMenuProps) => {
//   const [openIndexes, setOpenIndexes] = useState<number[]>([]);

//   useEffect(() => {
//     if (!isOpen) {
//       setOpenIndexes([]);
//     }
//   }, [isOpen]);

//   const toggleSubmenu = (index: number) => {
//     setOpenIndexes([index]);
//   };
  
//   if (!isOpen) return null;

//   return (
//     <>
//       <div className="backdrop" onClick={onClose} />

//       <nav className={`sidebar ${isOpen ? "sidebarOpen" : ""}`}>
//         <ul className="menuList">
//           {items.map((item, i) => {
//             const hasChildren = !!item.children?.length;
//             const isOpenSubmenu = openIndexes.includes(i);

//             return (
//               <li key={item.label} className="menuItem">
//                 <div
//                   onClick={() => hasChildren && toggleSubmenu(i)}
//                   className="menuLabel"
//                 >
//                   <span>{item.label}</span>
//                   {hasChildren && <span>{isOpenSubmenu ? <SlArrowDownCircle className="icon"/> : <SlArrowUpCircle className="icon" />}</span>}
//                 </div>

//                 {hasChildren && isOpenSubmenu && (
//                   <ul className="submenu">
//                     {item.children!.map((child) => (
//                       <li key={child.label} className="submenuItem">
//                         {child.label}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//                 <hr/>
//               </li>
//             );
//           })}
//         </ul>
//       </nav>
//     </>
//   );
// };

// export default SidebarMenu;


import React, { useState } from 'react';
import './SidebarMenu.css'; // Підключаємо CSS з анімаціями
import { SlArrowDownCircle, SlArrowUpCircle } from 'react-icons/sl';

type MenuItem = {
  label: string;
  children?: MenuItem[];
};

type SidebarMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  menuItems: MenuItem[];
};

const SidebarMenu: React.FC<SidebarMenuProps> = ({ isOpen, onClose, menuItems }) => {
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>({});

  const toggleExpand = (index: number) => {
    setExpandedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <>
      {/* BACKDROP */}
      <div
        className={`backdrop ${isOpen ? 'backdropOpen' : ''}`}
        onClick={onClose}
      />

      {/* SIDEBAR */}
      <div className={`sidebar ${isOpen ? 'sidebarOpen' : ''}`}>
        <ul className="menuList">
          {menuItems.map((item, index) => (
            <li key={index} className="menuItem">
              <div className="menuLabel" onClick={() => toggleExpand(index)}>
                {item.label}
                {item.children && <span className="icon">{expandedItems[index] ? <SlArrowDownCircle className="icon"/> : <SlArrowUpCircle className="icon" />}</span>}
              </div>

              {item.children && expandedItems[index] && (
                <ul className="submenu">
                  {item.children.map((child, childIndex) => (
                    <li key={childIndex} className="submenuItem">
                      {child.label}
                    </li>
                  ))}
                </ul>
              )}
              <hr />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default SidebarMenu;
