"use client";

import React, { useEffect } from "react";
import "./_postdetails.css";
import AuthorAndDate from "../PostCard/AuthorAndDate/AuthorAndDate";
import sanitize from "sanitize-html";
import Link from "next/link";
import parse from "html-react-parser";
import { autoInternalLinks } from "@/lib/autoInternalLinks";

const PostDetails = ({ details, relatedPosts, allBlogs = [] }) => {
  useEffect(() => {
    const container = document.querySelector(".prose");
    if (container) {
      const scripts = container.querySelectorAll("script");
      scripts.forEach((oldScript) => {
        const newScript = document.createElement("script");
        Array.from(oldScript.attributes).forEach((attr) =>
          newScript.setAttribute(attr.name, attr.value)
        );
        newScript.innerHTML = oldScript.innerHTML;
        oldScript.parentNode.replaceChild(newScript, oldScript);
      });
    }
    if (window.calculateEstateAgentFees) {
      window.calculateEstateAgentFees();
    }

    if (!document.querySelector('script[src="/script.js"]')) {
      const script = document.createElement('script');
      script.src = '/script.js';
      script.async = true;
      document.body.appendChild(script);
    } else {
      if (typeof window.initLoftCalculator === 'function') {
        window.initLoftCalculator();
      }
    }
  }, [details]);

  const linkedHTML = allBlogs.length > 0
    ? autoInternalLinks(details.content.html, details.slug, allBlogs)
    : details.content.html;

  const cleanHTML = sanitize(linkedHTML, {
    allowedTags: sanitize.defaults.allowedTags.concat([
      "img",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "div",
      "span",
      "label",
      "input",
      "script",
      "iframe",
    ]),
    allowedAttributes: {
      ...sanitize.defaults.allowedAttributes,
      "*": ["class", "id", "style"],
      input: ["type", "id", "value", "step", "checked", "placeholder"],
      label: ["for"],
      script: ["type"],
      iframe: ["src", "class", "title", "style", "width", "height", "frameborder"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
  });

  const isLoftCalculator = details.slug === "loft-conversion-cost-calculator";

  return (
    <section className="max-w-2xl mx-auto px-5 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[11px] text-[#8a8279] mb-10 uppercase tracking-widest font-bold">
        <Link href="/" className="hover:text-[#4F6EF7] transition-colors">Home</Link>
        <span className="text-[#c5c0b8]">/</span>
        <Link href={`/category/${details.category[0].slug}`} className="hover:text-[#4F6EF7] transition-colors">
          {details.category[0].name}
        </Link>
        <span className="text-[#c5c0b8]">/</span>
        <span className="text-[#c5c0b8] truncate max-w-[180px]">{details.title}</span>
      </div>

      {/* Article Header */}
      <div className="mb-10">
        <Link href={`/category/${details.category[0].slug}`}>
          <span className="inline-block bg-[#4F6EF7] text-white text-[9px] font-bold tracking-[0.25em] uppercase px-3 py-1.5 mb-6 hover:bg-[#3A55D4] transition-colors">
            {details.category[0].name}
          </span>
        </Link>
        <h1 className="text-[#1a1a1a] text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-[1.1] serif">
          {details.title}
        </h1>
        <div className="flex items-center gap-4 pb-8 border-b border-[#e2ddd5]">
          <AuthorAndDate post={details} />
        </div>
      </div>

      {/* Calculator / Featured Image */}
      {details.slug === "estate-agent-fees-calculator" && (
        <div className="not-prose mb-12">
          <iframe
            src="/estate-agent-fees-calculator.html"
            className="w-full border-0 min-h-[650px] md:min-h-[700px]"
            title="Estate Agent Fees Calculator"
            style={{ overflow: "hidden" }}
            scrolling="no"
          ></iframe>
        </div>
      )}
      {!isLoftCalculator && details.slug !== "estate-agent-fees-calculator" && (
        <img
          src={details.featuredImage.url}
          alt={details.title}
          className="w-full aspect-video object-cover mb-10"
        />
      )}

      {/* Article Body */}
      <div className={`prose prose-lg prose-slate max-w-none text-[#2d2926] leading-relaxed font-serif ${isLoftCalculator ? 'loft-calc-page' : ''}`}>
        {parse(cleanHTML)}
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="mt-20 pt-12 border-t-2 border-[#1a1a1a]">
          <div className="editorial-rule mb-6">
            <span className="text-[9.5px] font-bold tracking-[0.25em] uppercase text-[#4F6EF7]" style={{fontFamily:'Montserrat,sans-serif'}}>
              Related Reading
            </span>
          </div>
          <h2 className="text-[#1a1a1a] text-2xl md:text-3xl font-bold mb-10 serif">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((post, index) => (
              <Link
                href={`/category/${post.node.category[0].slug}/${post.node.slug}`}
                key={index}
                className="group"
              >
                <div className="mb-4 overflow-hidden" style={{ aspectRatio: '3/2' }}>
                  <img
                    src={post.node.featuredImage.url}
                    alt={post.node.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="text-[#1a1a1a] text-[13px] font-bold leading-snug group-hover:text-[#4F6EF7] transition-colors line-clamp-2 serif">
                  {post.node.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default PostDetails;
