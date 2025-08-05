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
      <div
        className={`backdrop ${isOpen ? 'backdropOpen' : ''}`}
        onClick={onClose}
      />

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
