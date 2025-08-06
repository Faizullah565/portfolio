import React, { useState } from 'react';
import { AiOutlineDoubleLeft, AiOutlineDoubleRight } from "react-icons/ai";
import { Outlet } from 'react-router-dom';

import '../../styles/Layout.css';
import Menus from '../Menus/Menus';

const Layout = () => {
  const [toggle, setToggle] = useState(true);

  const handleToggle = () => {
    setToggle(!toggle);
  };

  return (
    <div className="sidebar-section">
      {/* Sidebar */}
      <aside className={toggle ? "sidebar" : "sidebar-toggle sidebar"}>
        <div className="sidebar-toggle-icons">
          <p onClick={handleToggle}>
            {toggle ? <AiOutlineDoubleLeft size={30} /> : <AiOutlineDoubleRight size={30} />}
          </p>
        </div>
        <Menus toggle={toggle} />
      </aside>

      {/* Content area shifts based on sidebar state */}
      <div className={toggle ? "layout-content-container" : "sidebar-toggle layout-content-container"}>
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
