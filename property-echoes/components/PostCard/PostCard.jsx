"use client";
import React from "react";
import "./_postcard.css";
import Link from "next/link";

const truncateText = (text) => {
  if (!text) return "";
  const words = text.split(" ");
  return words.length > 18 ? words.slice(0, 18).join(" ") + "…" : text;
};

const PostCard = ({ post }) => {
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const categorySlug = post.category?.[0]?.slug || "uncategorized";
  const categoryName = post.category?.[0]?.name || categorySlug.replace(/-/g, " ");
  const truncatedExcerpt = truncateText(post.excerpt);

  const formattedDate = isClient && post.createdAt
    ? new Date(post.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : "";

  return (
    <article className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-[#E4E7F0] flex flex-col h-full">
      {post.featuredImage?.url && (
        <Link
          href={`/category/${categorySlug}/${post.slug}`}
          className="block overflow-hidden relative flex-shrink-0"
          style={{ height: "190px" }}
        >
          <img
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            src={post.featuredImage.url}
            alt={post.featuredImage.title || "Post Image"}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          <div className="absolute top-3 left-3">
            <span className="topic-pill">{categoryName}</span>
          </div>
        </Link>
      )}

      <div className="p-5 flex flex-col flex-grow">
        {isClient && (
          <p className="text-[11px] text-[#9CA3AF] mb-2">{formattedDate}</p>
        )}

        <Link href={`/category/${categorySlug}/${post.slug}`}>
          <h3 className="text-[#0D1117] text-[15px] font-semibold mb-2 group-hover:text-[#4F6EF7] transition-colors line-clamp-2 leading-[1.4]">
            {post.title}
          </h3>
        </Link>

        <p className="text-[#6B7280] text-[13px] line-clamp-3 leading-relaxed flex-grow mb-4">
          {truncatedExcerpt}
        </p>

        <Link
          href={`/category/${categorySlug}/${post.slug}`}
          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#4F6EF7] hover:text-[#3A55D4] transition-colors mt-auto"
        >
          Read more
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </div>
    </article>
  );
};

export default PostCard;
