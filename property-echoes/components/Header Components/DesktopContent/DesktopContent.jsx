"use client";
import React from "react";
import Link from "next/link";
import "./_desktopcontent.css";
import { useState, useEffect } from "react";

const DesktopContent = () => {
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

  return (
    <section className="desktop-content-div">
      <div className="desktop-category-content-div flex items-center gap-x-1">
        {categoryDetailsList.map((category) => (
          <Link
            key={category.slug}
            className="text-[13px] font-medium text-[#4B5563] hover:text-[#4F6EF7] hover:bg-[#EEF1FE] px-3 py-1.5 rounded-lg transition-all whitespace-nowrap"
            href={`/category/${category.slug}`}
          >
            {category.name}
          </Link>
        ))}
        <Link
          href="/write-for-us"
          className="ml-4 text-[13px] font-semibold bg-[#4F6EF7] text-white px-4 py-1.5 rounded-lg hover:bg-[#3A55D4] transition-colors whitespace-nowrap"
        >
          Write for Us
        </Link>
      </div>
    </section>
  );
};

export default DesktopContent;
