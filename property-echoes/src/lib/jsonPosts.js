import fs from 'fs';
import path from 'path';
import { marked } from 'marked';

const POSTS_FILE = path.join(process.cwd(), 'content/posts.json');

/**
 * Strips YAML frontmatter and the leading H1 title from markdown content,
 * since the title is already rendered separately in the post template.
 */
function cleanMarkdown(markdown) {
  let content = markdown.trim();

  // Strip YAML frontmatter (--- ... ---)
  if (content.startsWith('---')) {
    const end = content.indexOf('---', 3);
    if (end !== -1) {
      content = content.slice(end + 3).trim();
    }
  }

  // Strip leading H1 heading (# Title or slug: ... style metadata lines)
  content = content.replace(/^#\s+.+(\r?\n|$)/, '').trim();

  // Strip any leading metadata-style lines (e.g. "slug: foo", "date: ...", "title: ...")
  content = content.replace(/^([a-z_]+:\s*.+\n)+/i, '').trim();

  return content;
}

/**
 * Normalizes a post from JSON to the shape expected by the GraphQL-based frontend.
 */
function normalizePost(post) {
  let contentHtml = "";
  
  if (typeof post.content === 'object' && post.content !== null) {
    contentHtml = post.content.html || "";
  } else if (typeof post.content === 'string') {
    const cleaned = cleanMarkdown(post.content);
    contentHtml = marked.parse(cleaned);
  }

  return {
    node: {
      author: {
        bio: "",
        name: "Admin",
        id: "placeholder-id",
        photo: { url: "/placeholder-author.png" }
      },
      createdAt: post.createdAt || new Date().toISOString(),
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt || "",
      featuredImage: post.featuredImage || { url: "/placeholder-image.png" },
      category: post.category || [],
      content: { html: contentHtml }
    }
  };
}

export function getAllPosts() {
  if (!fs.existsSync(POSTS_FILE)) {
    return [];
  }

  try {
    const fileContent = fs.readFileSync(POSTS_FILE, 'utf8');
    const postsData = JSON.parse(fileContent);
    const allPosts = postsData.map(postData => normalizePost(postData));

    // Sort by createdAt (newest first)
    return allPosts.sort((a, b) => {
      return new Date(b.node.createdAt) - new Date(a.node.createdAt);
    });
  } catch (error) {
    console.error("Error reading posts.json:", error);
    return [];
  }
}

export function getPostBySlug(slug) {
  const posts = getAllPosts();
  const post = posts.find(p => p.node.slug === slug);
  return post || null;
}
