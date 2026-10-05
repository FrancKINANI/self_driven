#!/usr/bin/env node
// Generates out/rss.xml after `next build` (see package.json postbuild).
// Feed metadata is derived from the posts themselves so the build stays
// deterministic — no non-reproducible "now" timestamps.
import fs from 'fs';
import path from 'path';
import { getAllBlogPosts } from '../lib/content-loader';
import { absoluteUrl } from '../lib/site';

/** Wrap text in a CDATA block, splitting any embedded "]]>" so the XML stays valid. */
function cdata(value: string): string {
  return `<![CDATA[${value.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;
}

/** Very small HTML escape for text nodes (titles, links). */
function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function generateRSS() {
  const outDir = path.join(process.cwd(), 'out');
  fs.mkdirSync(outDir, { recursive: true });

  const posts = await getAllBlogPosts();

  const items = posts
    .map((post) => {
      const url = absoluteUrl(`/blog/${post.slug || post.id}/`);
      const description = post.excerpt || post.description || '';
      const image = post.image ? absoluteUrl(post.image) : null;
      const imageType = image?.endsWith('.jpg') || image?.endsWith('.jpeg')
        ? 'image/jpeg'
        : image?.endsWith('.webp')
          ? 'image/webp'
          : 'image/png';

      const tags = (post.tags || [])
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join('\n');

      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${cdata(description)}</description>
      <content:encoded>${cdata(post.content || description)}</content:encoded>${
        image ? `\n      <enclosure url="${escapeXml(image)}" type="${imageType}" />` : ''
      }${tags ? `\n${tags}` : ''}
    </item>`;
    })
    .join('\n');

  const lastBuildDate = posts[0]?.date
    ? new Date(posts[0].date).toUTCString()
    : new Date(0).toUTCString();

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Julius · SelfDriven — Blog</title>
    <link>${escapeXml(absoluteUrl('/blog/'))}</link>
    <description>Building intelligent systems from models to production. Engineering evidence across local AI, edge computer vision, agent systems, and reproducible agent tooling.</description>
    <language>en</language>
    <copyright>Julius · SelfDriven</copyright>
    <generator>self_driven portfolio</generator>
    <ttl>1440</ttl>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(absoluteUrl('/rss.xml'))}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  const rssPath = path.join(outDir, 'rss.xml');
  fs.writeFileSync(rssPath, rss);
  console.log(`✅ RSS feed: ${rssPath} (${posts.length} posts)`);
}

generateRSS().catch((error) => {
  console.error('Failed to generate RSS feed:', error);
  process.exit(1);
});
