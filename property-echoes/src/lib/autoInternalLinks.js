const STOP_WORDS = new Set([
  'for','the','and','to','in','a','of','is','are','on','with','at','by','from',
  'how','what','why','when','where','do','does','your','you','uk','its','it',
  'this','that','our','all','as','an','be','been','was','were','has','have',
  'had','will','would','could','should','may','might','can','not','no','but',
  'if','or','so','up','out','about','into','than','then','there','their','they',
  'we','he','she','i','me','my','us','his','her','more','most','other','some',
  'any','each','every','both','few','much','many','which','who','whom','s',
]);

function cleanWord(word) {
  return word.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function isMeaningful(word) {
  const clean = cleanWord(word);
  return clean.length >= 4 && !STOP_WORDS.has(clean);
}

export function autoInternalLinks(content, currentSlug, allBlogs) {
  let updatedContent = content;
  let linkCount = 0;
  const linkedSlugs = new Set();

  allBlogs.forEach((blog) => {
    const blogNode = blog.node || blog;
    const slug = blogNode.slug;
    const title = blogNode.title;
    const category = blogNode.category;

    if (!slug || !title || slug === currentSlug) return;
    if (linkCount >= 8) return;
    if (linkedSlugs.has(slug)) return;

    const categorySlug =
      Array.isArray(category) && category.length > 0
        ? category[0].slug
        : 'uncategorised';

    const titleWords = title
      .split(/[\s\-_:,.'"/]+/)
      .map(cleanWord)
      .filter(Boolean);

    const meaningfulWords = titleWords.filter(w => isMeaningful(w));

    const slugWords = slug
      .split('-')
      .map(cleanWord)
      .filter(w => w.length >= 3);

    const variations = [];

    // 1. Slug-derived keyword (single word or hyphenated phrase as-is)
    if (slugWords.length === 1 && slugWords[0].length >= 4) {
      variations.push(slugWords[0]);
    } else if (slugWords.length >= 2) {
      variations.push(slugWords.slice(0, 2).join(' '));
    }

    // 2. First meaningful word of the title (catches brand names like "Pindhuset", "Merfez")
    if (meaningfulWords.length >= 1 && meaningfulWords[0].length >= 5) {
      variations.push(meaningfulWords[0]);
    }

    // 3. Multi-word phrase combinations from title
    if (meaningfulWords.length >= 2) {
      variations.push(meaningfulWords.slice(0, 2).join(' '));
    }
    if (meaningfulWords.length >= 3) {
      variations.push(meaningfulWords.slice(0, 3).join(' '));
      variations.push(meaningfulWords.slice(1, 3).join(' '));
    }
    if (meaningfulWords.length >= 2) {
      variations.push(meaningfulWords.slice(-2).join(' '));
    }

    // 4. Any long distinctive word (>= 7 chars) from the title
    const longWords = meaningfulWords.filter(w => w.length >= 7);
    for (const w of longWords.slice(0, 2)) {
      variations.push(w);
    }

    // Deduplicate and filter short/empty
    const seen = new Set();
    const uniqueVariations = variations.filter((v) => {
      if (!v || v.length < 4 || seen.has(v)) return false;
      seen.add(v);
      return true;
    });

    for (const keyword of uniqueVariations) {
      if (linkCount >= 8) break;
      if (linkedSlugs.has(slug)) break;

      const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      // Split HTML into segments: [text, tag, text, tag, ...]
      // Only replace inside text segments that are not inside an <a> tag
      const segments = updatedContent.split(/(<[^>]+>)/);
      let insideAnchor = 0;
      let matched = false;
      const result = segments.map((seg) => {
        if (/^<a[\s>]/i.test(seg)) { insideAnchor++; return seg; }
        if (/^<\/a>/i.test(seg)) { insideAnchor = Math.max(0, insideAnchor - 1); return seg; }
        if (seg.startsWith('<')) return seg; // other tag — pass through

        // Plain text segment — safe to link
        if (insideAnchor === 0 && !matched) {
          const kwRegex = new RegExp(`\\b(${escapedKeyword})\\b`, 'i');
          if (kwRegex.test(seg)) {
            matched = true;
            return seg.replace(kwRegex, `<a href="/category/${categorySlug}/${slug}" class="internal-link">$1</a>`);
          }
        }
        return seg;
      });

      if (matched) {
        updatedContent = result.join('');
        linkedSlugs.add(slug);
        linkCount++;
        break;
      }
    }
  });

  return updatedContent;
}
