import React from "react";
import Link from "next/link";
import "./_footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-[#0D1117] text-white mt-auto">
      <div className="container-custom pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-[#4F6EF7] flex items-center justify-center flex-shrink-0">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.707 5.826l-1.533-1.533a1 1 0 00-1.414 0L5.825 16.727a1 1 0 00-.263.465l-.85 3.399a.5.5 0 00.606.606l3.399-.85a1 1 0 00.464-.263L20.707 7.24a1 1 0 000-1.414z" fill="white" fillOpacity="0.95"/>
                  <path d="M17.5 3.5L20.5 6.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.6"/>
                </svg>
              </div>
              <span className="text-white text-[16px] font-bold tracking-tight">Scribe</span>
            </div>
            <p className="text-[#9CA3AF] text-[13px] leading-relaxed max-w-xs">
              A modern publishing platform delivering expert perspectives on technology, business, lifestyle, and education — for curious, informed readers.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] font-semibold tracking-widest uppercase mb-5 text-[#4F6EF7]">Navigate</h4>
            <ul className="space-y-3 list-none p-0 m-0">
              <li><Link href="/" className="text-[13px] text-[#9CA3AF] hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-[13px] text-[#9CA3AF] hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-[13px] text-[#9CA3AF] hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/write-for-us" className="text-[13px] text-[#9CA3AF] hover:text-white transition-colors">Write for Us</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold tracking-widest uppercase mb-5 text-[#4F6EF7]">Topics</h4>
            <ul className="space-y-3 list-none p-0 m-0">
              <li><Link href="/category/technology" className="text-[13px] text-[#9CA3AF] hover:text-white transition-colors">Technology</Link></li>
              <li><Link href="/category/business" className="text-[13px] text-[#9CA3AF] hover:text-white transition-colors">Business</Link></li>
              <li><Link href="/category/lifestyle" className="text-[13px] text-[#9CA3AF] hover:text-white transition-colors">Lifestyle</Link></li>
              <li><Link href="/category/education" className="text-[13px] text-[#9CA3AF] hover:text-white transition-colors">Education</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold tracking-widest uppercase mb-5 text-[#4F6EF7]">Legal</h4>
            <ul className="space-y-3 list-none p-0 m-0">
              <li><Link href="/privacy-policy" className="text-[13px] text-[#9CA3AF] hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-use" className="text-[13px] text-[#9CA3AF] hover:text-white transition-colors">Terms of Use</Link></li>
              <li><Link href="/cookie-policy" className="text-[13px] text-[#9CA3AF] hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link href="/disclaimer" className="text-[13px] text-[#9CA3AF] hover:text-white transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <p className="text-[11px] text-[#4B5563] tracking-wide">
            © {currentYear} Scribe. All rights reserved.
          </p>
          <p className="text-[11px] text-[#374151]">
            Content is for general guidance only and does not constitute professional advice.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
