"use client";
import React from "react";
import Link from "next/link";
import "./_mobilemenu.css";
import { useState, useEffect } from "react";

const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  const [closeMenu, setCloseMenu] = useState("mobile-view-menu-div");
  const [categoryDetailsList, setCategoryDetailsList] = useState([]);

  useEffect(() => {
    const categories = [
      { name: "Technology", slug: "technology" },
      { name: "Business", slug: "business" },
      { name: "Lifestyle", slug: "lifestyle" },
      { name: "Education", slug: "education" }
    ];
    setCategoryDetailsList(categories);
  }, []);

  const handleClick = () => {
    setCloseMenu("mobile-view-close-menu-div");
    setMenuOpen(!menuOpen);
  };

  return (
    <div>
      <div className={closeMenu}>
        <div className="flex flex-col items-start justify-start py-2 divide-y divide-white/5">
          {categoryDetailsList.map((category) => (
            <Link
              key={category.slug}
              className="mobile-category-title-element-div w-full text-left text-white/70 hover:text-[#818CF8] transition-colors font-semibold text-[11px] tracking-[0.15em] uppercase"
              href={`/category/${category.slug}`}
              onClick={handleClick}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
