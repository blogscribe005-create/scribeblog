import PostCard from "../../components/PostCard/PostCard";
import { getAllPosts } from "../lib/jsonPosts";
import Link from "next/link";
import { redirect } from "next/navigation";
import Image from "next/image";

export const metadata = {
  alternates: {
    canonical: "https://scribeblog.com/",
  },
};

export default async function Home({ searchParams }) {
  const posts = getAllPosts();
  const query = (await searchParams)?.query || "";
  const page = parseInt((await searchParams)?.page) || 1;
  const postsPerPage = 9;

  const filteredPosts = query
    ? posts.filter((post) => {
        const titleMatch = post.node.title.toLowerCase().includes(query.toLowerCase());
        const excerptMatch = post.node.excerpt.toLowerCase().includes(query.toLowerCase());
        const contentMatch = post.node.content.html.toLowerCase().includes(query.toLowerCase());
        return titleMatch || excerptMatch || contentMatch;
      })
    : null;

  const postsToDisplay = query ? filteredPosts : posts;
  const totalPosts = postsToDisplay?.length || 0;
  const totalPages = Math.ceil(totalPosts / postsPerPage) || 1;

  if (page > totalPages || page < 1) redirect("/");

  const startIndex = (page - 1) * postsPerPage;
  const visiblePosts = postsToDisplay?.slice(startIndex, startIndex + postsPerPage) || [];

  let startPage = Math.max(1, page - 1);
  let endPage = Math.min(totalPages, page + 1);
  if (page === 1) endPage = Math.min(3, totalPages);
  else if (page === totalPages) startPage = Math.max(1, totalPages - 2);
  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) pageNumbers.push(i);

  return (
    <div className="bg-[#F4F6FB] min-h-screen -mx-4 sm:-mx-6 lg:-mx-8 -mt-6 md:-mt-10 lg:-mt-12">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden" style={{ minHeight: "520px" }}>
        <Image
          src="/hero-banner.png"
          alt="Scribe hero"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1117]/90 via-[#0D1117]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/60 via-transparent to-transparent" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10 flex items-center" style={{ minHeight: "520px" }}>
          <div className="max-w-xl py-20">
            <span className="inline-flex items-center gap-2 mb-6">
              <span className="w-7 h-[2px] bg-[#4F6EF7] block rounded-full"></span>
              <span className="text-[10px] font-bold tracking-[0.28em] uppercase text-[#818CF8]">
                Guest Posting Platform
              </span>
            </span>

            <h1 className="text-[2.6rem] md:text-5xl lg:text-[3.4rem] font-bold leading-[1.06] text-white mb-5">
              Share Your<br />
              <span className="bg-gradient-to-r from-[#818CF8] to-[#4F6EF7] bg-clip-text text-transparent">
                Expertise
              </span>{" "}
              With<br />the World.
            </h1>

            <p className="text-white/65 text-[15px] max-w-md leading-relaxed mb-8">
              Submit your guest post and get published across technology, business, lifestyle, and education — reaching thousands of engaged readers.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              {["Technology", "Business", "Lifestyle", "Education"].map((tag) => (
                <Link
                  key={tag}
                  href={`/category/${tag.toLowerCase()}`}
                  className="text-[11px] font-semibold px-4 py-1.5 rounded-full bg-white/10 text-white/80 hover:bg-[#4F6EF7] hover:text-white transition-all border border-white/15 hover:border-[#4F6EF7] backdrop-blur-sm"
                >
                  {tag}
                </Link>
              ))}
            </div>

            <Link
              href="/write-for-us"
              className="inline-flex items-center gap-2 bg-[#4F6EF7] hover:bg-[#3A55D4] text-white text-[13px] font-semibold px-6 py-3 rounded-xl transition-all shadow-lg shadow-[#4F6EF7]/30 hover:shadow-[#4F6EF7]/50"
            >
              Write for Us
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>

      </section>

      {/* ── Content ── */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-16">

        {query && (
          <div className="mb-8 p-4 bg-[#EEF1FE] rounded-xl border border-[#C7D0FA]">
            <p className="text-[13px] font-medium text-[#4F6EF7]">
              {(filteredPosts || []).length} result{(filteredPosts || []).length !== 1 ? "s" : ""} for{" "}
              <strong>&ldquo;{query}&rdquo;</strong>
            </p>
          </div>
        )}

        {!query && (
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[3px] bg-[#4F6EF7] block rounded-full"></span>
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#4F6EF7]">
                Latest Articles
              </span>
            </div>
            <p className="text-[12px] text-[#9CA3AF]">{totalPosts} articles</p>
          </div>
        )}

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePosts.map((post, index) => (
            <PostCard post={post.node} key={index} />
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex gap-2 mt-12 justify-center items-center pt-10 border-t border-[#E4E7F0]">
            <Link
              href={query ? `/?query=${query}&page=${page - 1}` : `/?page=${page - 1}`}
              className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all text-[14px] font-semibold ${
                page === 1
                  ? "bg-white text-[#D1D5DB] cursor-not-allowed pointer-events-none"
                  : "bg-white text-[#4B5563] hover:bg-[#4F6EF7] hover:text-white shadow-sm"
              }`}
              aria-disabled={page === 1}
            >‹</Link>

            {pageNumbers.map((num) => (
              <Link
                key={num}
                href={query ? `/?query=${query}&page=${num}` : `/?page=${num}`}
                className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all text-[13px] font-semibold ${
                  page === num
                    ? "bg-[#4F6EF7] text-white shadow-sm"
                    : "bg-white text-[#4B5563] hover:bg-[#EEF1FE] hover:text-[#4F6EF7] shadow-sm"
                }`}
              >{num}</Link>
            ))}

            <Link
              href={query ? `/?query=${query}&page=${page + 1}` : `/?page=${page + 1}`}
              className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all text-[14px] font-semibold ${
                page === totalPages
                  ? "bg-white text-[#D1D5DB] cursor-not-allowed pointer-events-none"
                  : "bg-white text-[#4B5563] hover:bg-[#4F6EF7] hover:text-white shadow-sm"
              }`}
              aria-disabled={page === totalPages}
            >›</Link>
          </div>
        )}
      </div>
    </div>
  );
}
