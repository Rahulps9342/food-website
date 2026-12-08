
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Menu, Drawer } from "antd";
import { MenuOutlined, CloseOutlined } from "@ant-design/icons";
import "./Header.css";

import Logo from "./assets/logo.png";

function Header() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleClick = (path) => {
    navigate(path);
    setOpen(false);
  };

  const menuItems = [
    {
      key: "/",
      label: "Home",
      onClick: () => handleClick("/"),   
    },
    {
      key: "/about",
      label: "About",
      onClick: () => handleClick("/about"),
    },
    {
      key: "/Reservations",
      label: "Reservations",
      onClick: () => handleClick("/Reservations"),
    },
    {
      key: "/Blogs",
      label: "Blogs",
      onClick: () => handleClick("/Blogs"),
    },
    {
      key: "/contact",
      label: "Contact",
      onClick: () => handleClick("/contact"),
    },
  ];

  return (
    <header className="one">
      <div className="logo-container" onClick={() => handleClick("/")}>
        <img src={Logo} alt="Foodies Logo" />
        <h2>Foodies</h2>
      </div>

      <nav className="two">
        <Menu
          mode="horizontal"
          items={menuItems}
          selectable={false}
          className="header-menu"
        />
      </nav>

      <div className="header-right">
        <Button
          type="primary"
          className="header-button desktop-login"
          onClick={() => handleClick("/login")}
        >
          Login
        </Button>

    
        <Button
          className="mobile-menu-button"
          type="text"
          icon={open ? <CloseOutlined /> : <MenuOutlined />}
          onClick={() => setOpen(!open)}
        />
      </div>

          <Drawer
        title="🍔 Foodies Menu"
        placement="right"
        open={open}
        onClose={() => setOpen(false)}
        className="mobile-drawer"
      >
        <Menu
          mode="vertical"
          items={menuItems}
          selectable={false}
          className="mobile-menu"
        />
      </Drawer>
    </header>
  );
}

export default Header;
