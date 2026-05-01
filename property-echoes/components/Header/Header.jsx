"use client";

import React, { useState } from "react";
import BlogTitle from "../Header Components/BlogTitle/BlogTitle";
import DesktopContent from "../Header Components/DesktopContent/DesktopContent";
import MobileContent from "../Header Components/MobileContent/MobileContent";
import MobileMenu from "../Header Components/MobileMenu/MobileMenu";
import SearchBar from "../SearchBar/SearchBar";
import "./_header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(true);
  return (
    <header className="bg-white border-b border-[#E4E7F0] sticky top-0 z-50 w-full shadow-sm">
      <div className="container-custom py-0">
        <div className="flex items-center justify-between h-[64px]">
          <div className="flex-shrink-0">
            <BlogTitle />
          </div>
          <div className="hidden lg:flex items-center flex-1 justify-end gap-8 min-w-0">
            <DesktopContent />
            <div className="w-44 flex-shrink-0 border-l border-[#E4E7F0] pl-6">
              <SearchBar />
            </div>
          </div>
          <MobileContent menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        </div>
      </div>
      {!menuOpen && (
        <div className="lg:hidden border-t border-[#E4E7F0] bg-[#F4F6FB]">
          <div className="px-5 pt-4 pb-2">
            <SearchBar />
          </div>
          <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        </div>
      )}
    </header>
  );
};

export default Header;
