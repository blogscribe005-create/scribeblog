import React from "react";
import "./_blogtitle.css";
import Link from "next/link";

const BlogTitle = () => {
  return (
    <section className="flex items-center">
      <Link href={"/"} className="group flex items-center gap-2.5 transition-opacity hover:opacity-80">
        <div className="w-8 h-8 rounded-lg bg-[#4F6EF7] flex items-center justify-center flex-shrink-0 shadow-sm">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20.707 5.826l-1.533-1.533a1 1 0 00-1.414 0L5.825 16.727a1 1 0 00-.263.465l-.85 3.399a.5.5 0 00.606.606l3.399-.85a1 1 0 00.464-.263L20.707 7.24a1 1 0 000-1.414z" fill="white" fillOpacity="0.95"/>
            <path d="M17.5 3.5L20.5 6.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.6"/>
          </svg>
        </div>
        <span className="text-[#0D1117] text-[16px] font-bold tracking-tight whitespace-nowrap" style={{fontFamily: "var(--heading-font)"}}>
          Scribe
        </span>
      </Link>
    </section>
  );
};

export default BlogTitle;
