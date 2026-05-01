import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Write for Us – Submit a Guest Post | Property Echoes",
  description:
    "Submit a guest post to Property Echoes. We welcome high-quality contributions on UK real estate, property, mortgages, finance, and more.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.scribeblog.co.uk/write-for-us",
  },
};

const WriteForUs = () => {
  const contactEmail = "propertyechoes@gmail.com";

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6 text-center text-[#002147]">
        Write for Us – Submit a Guest Post
      </h1>

      <p className="text-lg text-gray-700 mb-4 text-center max-w-2xl mx-auto">
        Are you looking to publish a guest post on a growing platform and reach a wider audience? You're in the right place.
      </p>

      <p className="text-gray-700 mb-8 text-center max-w-2xl mx-auto">
        We welcome high-quality guest contributions from writers, businesses, marketers, bloggers, and agencies who want to share valuable insights and improve their online visibility.
      </p>

      <div className="bg-[#f8f9fa] border-l-4 border-[#4F6EF7] p-6 mb-10">
        <p className="text-[#002147] font-semibold mb-3">Publishing with us helps you:</p>
        <ul className="space-y-2 text-gray-700">
          <li>✅ Build high-quality backlinks</li>
          <li>✅ Improve domain authority</li>
          <li>✅ Reach a targeted audience</li>
          <li>✅ Increase brand visibility</li>
          <li>✅ Support your SEO strategy</li>
        </ul>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#002147] mb-4 border-b border-gray-200 pb-2">
          What Topics Do We Accept?
        </h2>
        <p className="text-gray-700 mb-4">
          We accept guest posts across multiple useful and informative niches, including:
        </p>
        <div className="grid sm:grid-cols-2 gap-3 mb-4">
          {[
            "UK Real Estate & Property",
            "Home Buying & Selling Tips",
            "Mortgages & Finance",
            "Estate Agency Marketing",
            "Local SEO & Digital Marketing",
            "Business & Startups",
            "Technology & SaaS",
            "Lifestyle & Productivity",
          ].map((topic) => (
            <div key={topic} className="flex items-center gap-2 bg-white border border-gray-200 rounded px-4 py-3">
              <span className="text-[#4F6EF7] font-bold">→</span>
              <span className="text-gray-700 text-sm font-medium">{topic}</span>
            </div>
          ))}
        </div>
        <p className="text-gray-600 text-sm">If your topic provides value to readers, we're happy to review it.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#002147] mb-4 border-b border-gray-200 pb-2">
          Guest Post Guidelines
        </h2>
        <p className="text-gray-700 mb-6">
          To maintain quality standards, please follow these requirements before submitting your article:
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 rounded p-5">
            <h3 className="font-semibold text-[#002147] mb-3">Content Requirements</h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li className="flex items-start gap-2"><span className="text-[#4F6EF7]">✓</span> Minimum 800+ words</li>
              <li className="flex items-start gap-2"><span className="text-[#4F6EF7]">✓</span> 100% original content</li>
              <li className="flex items-start gap-2"><span className="text-[#4F6EF7]">✓</span> Well-structured headings</li>
              <li className="flex items-start gap-2"><span className="text-[#4F6EF7]">✓</span> Clear readability</li>
              <li className="flex items-start gap-2"><span className="text-[#4F6EF7]">✓</span> No plagiarism</li>
              <li className="flex items-start gap-2"><span className="text-[#4F6EF7]">✓</span> Informational and helpful tone</li>
            </ul>
          </div>
          <div className="bg-white border border-gray-200 rounded p-5">
            <h3 className="font-semibold text-[#002147] mb-3">Links Policy</h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li className="flex items-start gap-2"><span className="text-[#4F6EF7]">✓</span> 1–2 dofollow links allowed</li>
              <li className="flex items-start gap-2"><span className="text-red-500]">✗</span> No spammy anchor text</li>
              <li className="flex items-start gap-2"><span className="text-red-500">✗</span> No casino, adult, or illegal content</li>
              <li className="flex items-start gap-2"><span className="text-red-500">✗</span> Affiliate-heavy articles not accepted</li>
            </ul>
            <p className="text-gray-500 text-xs mt-4">Our editorial team may adjust formatting where necessary.</p>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#002147] mb-4 border-b border-gray-200 pb-2">
          Why Publish With Us?
        </h2>
        <p className="text-gray-700 mb-4">
          We focus on publishing valuable, search-friendly content that benefits both readers and contributors.
        </p>
        <div className="bg-[#002147] text-white p-6 rounded mb-4">
          <h3 className="font-semibold mb-3">When you publish with us, you get:</h3>
          <ul className="space-y-2 text-sm">
            <li>✔ Permanent article placement</li>
            <li>✔ SEO-friendly formatting</li>
            <li>✔ Fast publishing turnaround</li>
            <li>✔ Author credibility exposure</li>
            <li>✔ Long-term backlink value</li>
          </ul>
        </div>
        <p className="text-gray-600 text-sm">We work with bloggers, SEO professionals, agencies, and businesses worldwide.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#002147] mb-4 border-b border-gray-200 pb-2">
          Submission Process
        </h2>
        <p className="text-gray-700 mb-6">Submitting your article is simple:</p>
        <div className="bg-white border border-gray-200 rounded p-6 mb-4">
          <ol className="space-y-4 text-gray-700">
            <li className="flex items-start gap-4">
              <span className="bg-[#4F6EF7] text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold shrink-0">1</span>
              <span><strong>Send your topic idea or finished article</strong> to our editorial team.</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="bg-[#4F6EF7] text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold shrink-0">2</span>
              <span><strong>Our team reviews your submission</strong> and checks it against our guidelines.</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="bg-[#4F6EF7] text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold shrink-0">3</span>
              <span><strong>Article gets approved and published</strong> on our platform.</span>
            </li>
          </ol>
          <p className="text-gray-500 text-sm mt-5">Most submissions are reviewed within 24–48 hours.</p>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#002147] mb-4 border-b border-gray-200 pb-2">
          Sponsored Guest Posts
        </h2>
        <p className="text-gray-700 mb-4">
          We also offer sponsored guest post placements for businesses and agencies looking to secure high-quality backlinks on our platform.
        </p>
        <p className="text-gray-700">
          To enquire about pricing and availability, contact us directly.
        </p>
      </section>

      <section className="border-t border-gray-200 pt-8">
        <h2 className="text-2xl font-semibold text-[#002147] mb-4">
          Contact Us
        </h2>
        <p className="text-gray-700 mb-6">
          To submit your article or request publishing details, email us at:
        </p>
        <div className="bg-[#f8f9fa] p-6 rounded text-center">
          <a
            href={`mailto:${contactEmail}?subject=Guest Post Submission`}
            className="inline-block bg-[#002147] text-white px-8 py-3 rounded font-semibold hover:bg-[#001a38] transition-colors text-lg"
          >
            {contactEmail}
          </a>
          <p className="text-gray-500 text-sm mt-4">We look forward to working with you.</p>
        </div>
      </section>
    </div>
  );
};

export default WriteForUs;
