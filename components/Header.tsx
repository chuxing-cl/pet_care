"use client";

import { useEffect } from "react";
import { PawPrint, Menu } from "lucide-react";

export default function Header() {
  useEffect(() => {
    const header = document.getElementById("header");
    const handleScroll = () => {
      if (header) {
        header.style.boxShadow = window.scrollY > 20 ? "0 2px 12px rgba(0,0,0,0.08)" : "none";
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    document.getElementById("nav")?.classList.toggle("open");
  };

  const closeMenu = () => {
    document.getElementById("nav")?.classList.remove("open");
  };

  return (
    <header className="header" id="header">
      <div className="container">
        <a href="#" className="logo">
          <span className="logo-icon"><PawPrint size={20} /></span>
          毛毛宠物洗护
        </a>
        <nav className="nav" id="nav">
          <a href="#services" onClick={closeMenu}>服务</a>
          <a href="#about" onClick={closeMenu}>关于我们</a>
          <a href="#gallery" onClick={closeMenu}>作品展示</a>
          <a href="#pricing" onClick={closeMenu}>价格</a>
          <a href="#contact" className="btn btn-primary" onClick={closeMenu}>预约洗护</a>
        </nav>
        <button className="menu-toggle" id="menuToggle" onClick={toggleMenu} aria-label="菜单">
          <Menu size={28} />
        </button>
      </div>
    </header>
  );
}
